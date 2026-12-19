<script setup>
// Una partitura que se dibuja en el navegador, suena y marca lo que suena.
// Las anotaciones de la partitura que empiezan por «~» se convierten en
// etiquetas compuestas (cifrados, cadencias, frases) o, si se pide, en huecos
// que el alumno rellena.
import { ref, shallowRef, computed, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import abcjs from 'abcjs'
import { tocar, callar, haySonido } from '@/music/audio.js'
import { repartir } from '@/music/repartir.js'
import { tieneAnacrusa } from '@/music/compases.js'
import Cifra from './Cifra.vue'
import Icono from './Icono.vue'

const props = defineProps({
  abc: { type: String, required: true },
  pie: { type: String, default: '' },
  descripcion: { type: String, default: 'Ejemplo en partitura' },
  sonido: { type: Boolean, default: true },
  tempo: { type: Number, default: 0 },
  timbre: { type: String, default: 'piano' },
  anchoMinimo: { type: Number, default: 0 },
  anchoMaximo: { type: Number, default: 760 },
  // Piezas largas: reparte los compases en varias líneas según el ancho.
  ajustar: { type: Boolean, default: false },
  compasesPorLinea: { type: Number, default: 4 },
  anchoCompas: { type: Number, default: 150 },
  // { [índice de marca]: { valor, estado } }: esas marcas se muestran como huecos.
  huecos: { type: Object, default: null },
  ocultarMarcas: { type: Boolean, default: false },
  // Índices de evento que se destacan (por ejemplo, el acorde elegido).
  destacados: { type: Array, default: () => [] },
  pulsable: { type: Boolean, default: false },
  huecoActivo: { type: Number, default: -1 },
  compacta: { type: Boolean, default: false },
})
const emit = defineEmits(['hueco', 'evento', 'listo'])

const marco = ref(null)
const lienzo = ref(null)
const marcas = ref([])
const sonando = ref(false)
const holgura = ref({ arriba: 0, abajo: 0 }) // sitio extra para etiquetas escalonadas
const lento = ref(false)
const eventos = shallowRef([])
let tune = null
let anchoPintado = 0
let observador = null
let reproduccion = null
let ultimoSonado = []

const CADENCIAS = { CAP: 'cad. auténtica perfecta', CAI: 'cad. auténtica imperfecta', CA: 'cad. auténtica', SC: 'semicadencia', CP: 'cad. plagal', CR: 'cad. rota' }

function leerMarca(texto) {
  // Un «=» delante significa que la marca se da hecha aunque la pieza tenga huecos.
  const carga = texto.slice(1).replace(/^=/, '')
  // Acorde pivote («p:vi|Sol M|ii») y cambio de tono («m:Sol M|V65»).
  const mod = /^([pm]):(.*)$/.exec(carga)
  if (mod) {
    const partes = mod[2].split('|')
    return mod[1] === 'p'
      ? { tipo: 'pivote', valor: partes[2], antes: partes[0], tono: partes[1] }
      : { tipo: 'pivote', valor: partes[1], antes: null, tono: partes[0] }
  }
  const m = /^([cftkn]):(.*)$/.exec(carga)
  if (!m) return { tipo: 'cifra', valor: carga }
  return { tipo: { c: 'cadencia', f: 'frase', t: 'texto', k: 'tono', n: 'nota' }[m[1]], valor: m[1] === 'c' ? (CADENCIAS[m[2]] ?? m[2]) : m[2], clave: m[2] }
}

function pintar() {
  if (!lienzo.value || !marco.value) return
  callar()
  sonando.value = false
  const disponible = marco.value.clientWidth
  const ancho = Math.max(props.anchoMinimo, Math.min(props.anchoMaximo, disponible))
  anchoPintado = disponible
  // Las anotaciones reservan su sitio con una letra grande e invisible: encima
  // se coloca la etiqueta compuesta.
  // El texto de cada marca se guarda aparte y en la partitura queda solo su
  // número: así todas ocupan lo mismo y no se empujan unas a otras.
  const cargas = []
  let fuente = props.abc
    .replace(/"([_^]?)~([^"]*)"/g, (_, pos, carga) => { cargas.push({ carga, sobre: pos === '^' }); const marca = `"${pos || '_'}~${cargas.length - 1}"`; return /^=?p:/.test(carga) ? marca + marca : marca }) // el pivote ocupa dos líneas: se reserva sitio para las dos
    .replace(/^(X:\s*\d+\s*)$/m, '$1\n%%annotationfont Arial 22')
  // Tantos compases por línea como quepan con holgura, hasta el máximo pedido.
  if (props.ajustar) {
    let n = Math.max(1, Math.min(props.compasesPorLinea, Math.floor((ancho - 50) / props.anchoCompas)))
    // De cuatro en cuatro o de dos en dos, para que las líneas coincidan con las frases.
    if (n === 3 && props.compasesPorLinea === 4) n = 2
    fuente = repartir(fuente, n, tieneAnacrusa(props.abc))
    if (!fuente.includes('%%stretchlast')) fuente = fuente.replace(/^(K:.*)$/m, '%%stretchlast 1\n$1')
  }
  const opciones = {
    add_classes: true,
    staffwidth: ancho - 26,
    paddingtop: 4, paddingbottom: 10, paddingleft: 6, paddingright: 6,
    scale: props.compacta ? 0.85 : 1,
    selectTypes: [],
  }
  const res = abcjs.renderAbc(lienzo.value, fuente, opciones)
  tune = res[0]
  const svg = lienzo.value.querySelector('svg')
  if (svg) { svg.setAttribute('aria-hidden', 'true'); svg.removeAttribute('role') }

  // Marcas: se localizan, se ocultan y se sustituyen por etiquetas propias.
  // Se miden respecto al marco que las coloca, que tiene su propio margen.
  const caja = lienzo.value.parentElement.getBoundingClientRect()
  const lista = []
  lienzo.value.querySelectorAll('.abcjs-annotation').forEach((nodo) => {
    // Dos marcas en la misma nota se dibujan como dos líneas de un mismo texto.
    const lineas = nodo.querySelectorAll('tspan')
    const trozos = lineas.length ? [...lineas] : [nodo]
    let alguna = false
    for (const trozo of trozos) {
      const m = /^~(\d+)$/.exec(trozo.textContent.trim())
      if (!m) continue
      alguna = true
      const k = Number(m[1])
      const r = trozo.getBoundingClientRect()
      // Un pivote aparece dos veces, una por línea: manda la de arriba.
      const ya = lista.find((x) => x.k === k)
      if (ya) { ya.y = Math.min(ya.y, r.top - caja.top); continue }
      lista.push({ k, sobre: cargas[k].sobre, ...leerMarca('~' + cargas[k].carga), x: r.left - caja.left + r.width / 2, y: r.top - caja.top, alto: r.height })
    }
    if (alguna) nodo.style.opacity = '0'
  })
  lista.sort((a, b) => a.k - b.k)
  for (const m of lista) m.alBorde = m.x > caja.width - 150
  marcas.value = lista
  holgura.value = { arriba: 0, abajo: 0 }

  // Línea de tiempo para sonar y para saber qué se pulsa.
  let linea = []
  try {
    tune.setUpAudio()
    const tc = new abcjs.TimingCallbacks(tune, {})
    linea = (tc.noteTimings ?? []).filter((e) => e.type === 'event' && e.midiPitches && e.midiPitches.length).map((e, i) => ({
      i,
      inicio: Math.min(...e.midiPitches.map((p) => p.start)),
      notas: e.midiPitches.map((p) => ({ m: p.pitch, dur: p.duration, inicio: p.start })),
      elementos: (e.elements ?? []).flat().filter(Boolean),
      compas: e.measureNumber,
    }))
  } catch { linea = [] }
  eventos.value = linea
  emparejarMarcas(lista, linea, caja)
  marcas.value = [...lista]
  nextTick(escalonar)
  pintarDestacados()
  emit('listo', { eventos: linea, marcas: lista })
}

/** Qué evento suena donde está cada marca: el más cercano en la misma línea. */
function emparejarMarcas(lista, linea, caja) {
  const cajas = linea.map((ev) => {
    // Solo el dibujo de las notas: el texto oculto de las marcas no cuenta.
    const r = ev.elementos.flatMap((el) => (el.tagName === 'path' ? [el] : [...el.querySelectorAll('path')])).map((el) => el.getBoundingClientRect())
    if (!r.length) return null
    return { x: Math.min(...r.map((q) => q.left)) - caja.left, arriba: Math.min(...r.map((q) => q.top)) - caja.top, abajo: Math.max(...r.map((q) => q.bottom)) - caja.top }
  })
  for (const m of lista) {
    let mejor = Infinity
    cajas.forEach((c, i) => {
      if (!c) return
      const dy = m.y < c.arriba ? c.arriba - m.y : m.y > c.abajo ? m.y - c.abajo : 0
      const d = Math.abs(m.x - c.x - 6) + dy * 0.6
      if (d < mejor) { mejor = d; m.evento = i }
    })
  }
  // Las marcas de abajo se bajan lo justo, todas las de un sistema a la vez,
  // para no pisar las notas más graves.
  const sistema = (m) => /abcjs-l(\d+)/.exec(linea[m.evento]?.elementos[0]?.getAttribute('class') ?? '')?.[1] ?? '0'
  const bajar = {}
  for (const m of lista) if (!m.sobre && cajas[m.evento]) bajar[sistema(m)] = Math.max(bajar[sistema(m)] ?? 0, m.tipo === 'cadencia' ? 0 : cajas[m.evento].abajo + 7 - m.y)
  for (const m of lista) if (!m.sobre) m.y += bajar[sistema(m)] ?? 0
}

/**
 * Cuando una etiqueta choca con otra ya colocada, cambia de fila: hacia abajo
 * las que van bajo el pentagrama, hacia arriba las de encima. Se miran todas
 * contra todas, para que una cadencia no acabe sobre un cifrado escalonado.
 */
const FILA = 21
function escalonar() {
  if (!lienzo.value) return
  const nodos = new Map([...lienzo.value.parentElement.querySelectorAll('[data-marca]')].map((n) => [Number(n.dataset.marca), n]))
  let arriba = 0, abajo = 0, cambio = false
  for (const sobre of [false, true]) {
    const signo = sobre ? -1 : 1
    const puestas = []
    const cola = marcas.value.filter((m) => !!m.sobre === sobre && nodos.has(m.k)).sort((p, q) => signo * (Math.round(p.y / 6) - Math.round(q.y / 6)) || p.x - q.x)
    for (const m of cola) {
      const r = nodos.get(m.k).getBoundingClientRect()
      const caja = { izq: r.left, der: r.right, sup: r.top, inf: r.bottom }
      const choca = () => puestas.some((p) => caja.izq < p.der + 3 && caja.der > p.izq - 3 && Math.min(caja.inf, p.inf) - Math.max(caja.sup, p.sup) > 8)
      let filas = 0
      while (filas < 4 && choca()) { filas++; caja.sup += signo * FILA; caja.inf += signo * FILA }
      puestas.push(caja)
      if (!filas) continue
      cambio = true
      m.y += signo * filas * FILA
      if (sobre) arriba = Math.max(arriba, 6 - m.y)
      else abajo = Math.max(abajo, filas * FILA)
    }
  }
  if (cambio) { marcas.value = [...marcas.value]; holgura.value = { arriba, abajo } }
}

function pintarDestacados() {
  if (!lienzo.value) return
  lienzo.value.querySelectorAll('.destacado').forEach((n) => n.classList.remove('destacado'))
  for (const i of props.destacados) for (const el of eventos.value[i]?.elementos ?? []) el.classList.add('destacado')
}

const negrasPorMinuto = computed(() => {
  if (props.tempo) return props.tempo
  // El tempo va en un comentario («% tempo=72») para que no se imprima sobre el pentagrama.
  const m = /^%\s*tempo=(\d+)/m.exec(props.abc) ?? /^Q:\s*(?:1\/4\s*=\s*)?(\d+)/m.exec(props.abc)
  return m ? Number(m[1]) : 80
})

/** Todo lo que está sonando en el instante de un evento (también las notas tenidas). */
function sonoridad(i) {
  const t = eventos.value[i].inicio
  const out = []
  for (const ev of eventos.value) for (const n of ev.notas) if (n.inicio <= t + 1e-6 && n.inicio + n.dur > t + 1e-6) out.push(n.m)
  return [...new Set(out)].sort((a, b) => a - b)
}

function apagarCursor() {
  for (const el of ultimoSonado) el.classList.remove('suena')
  ultimoSonado = []
}

function sonar({ desde = 0, hasta = null } = {}) {
  if (!eventos.value.length) return
  const porRedonda = 240 / (negrasPorMinuto.value * (lento.value ? 0.6 : 1))
  const sel = eventos.value.filter((ev) => ev.i >= desde && (hasta === null || ev.i <= hasta))
  const t0 = sel[0].inicio
  const linea = sel.map((ev) => ({ t: (ev.inicio - t0) * porRedonda, notas: ev.notas.map((n) => ({ m: n.m, dur: Math.max(0.12, n.dur * porRedonda * 0.97) })), ev }))
  sonando.value = true
  reproduccion = tocar(linea, {
    timbre: props.timbre,
    alSonar: (x) => { apagarCursor(); ultimoSonado = x.ev.elementos; for (const el of ultimoSonado) el.classList.add('suena') },
    alTerminar: () => { sonando.value = false; apagarCursor() },
  })
}

function parar() {
  callar()
  sonando.value = false
  apagarCursor()
}

function alternar() { sonando.value ? parar() : sonar() }

function alPulsar(e) {
  const nota = e.target.closest?.('.abcjs-note')
  if (!nota) return
  const i = eventos.value.findIndex((ev) => ev.elementos.includes(nota))
  if (i < 0) return
  if (props.sonido) {
    parar()
    const notas = sonoridad(i)
    tocar([{ t: 0, notas, dur: 1.4 }], { timbre: props.timbre })
    ultimoSonado = eventos.value[i].elementos
    for (const el of ultimoSonado) el.classList.add('suena')
    setTimeout(apagarCursor, 700)
  }
  if (props.pulsable) emit('evento', i, eventos.value[i])
}

const esHueco = (m) => props.huecos && props.huecos[m.k] !== undefined

onMounted(async () => {
  await nextTick()
  // Las tipografías cambian la medida de las etiquetas: se espera a tenerlas.
  if (document.fonts?.ready) { try { await document.fonts.ready } catch { /* sin API de fuentes */ } }
  pintar()
  observador = new ResizeObserver(() => {
    if (!marco.value) return
    if (Math.abs(marco.value.clientWidth - anchoPintado) > 12) pintar()
  })
  observador.observe(marco.value)
})
onBeforeUnmount(() => { observador?.disconnect(); if (sonando.value) callar() })
watch(() => [props.abc, props.compacta, props.ajustar], () => nextTick(pintar))
watch(() => props.destacados, pintarDestacados, { deep: true })

defineExpose({ sonar, parar, sonoridad, eventos, marcas })
</script>

<template>
  <figure class="partitura" :class="{ 'partitura--sonando': sonando, 'partitura--pulsable': pulsable }">
    <div ref="marco" class="partitura__marco">
      <div class="partitura__lienzo" :style="{ marginTop: holgura.arriba + 'px', marginBottom: holgura.abajo + 'px' }">
        <div ref="lienzo" class="partitura__svg" role="img" :aria-label="descripcion" @click="alPulsar" />
        <template v-for="m in marcas" :key="m.k">
          <button
            v-if="esHueco(m)" type="button" class="marca marca--hueco" :data-marca="m.k"
            :class="[`marca--${huecos[m.k].estado ?? 'vacio'}`, `marca--de-${m.tipo}`, { 'marca--activo': huecoActivo === m.k, 'marca--al-borde': m.alBorde }]"
            :style="{ left: m.x + 'px', top: m.y + 'px' }"
            :aria-label="huecos[m.k].valor ? `Hueco ${m.k + 1}: ${huecos[m.k].valor}. Cambiar` : `Hueco ${m.k + 1}: sin rellenar`"
            @click="emit('hueco', m.k, m)"
          >
            <template v-if="huecos[m.k].valor">
              <Cifra v-if="m.tipo === 'cifra'" :sym="huecos[m.k].valor" />
              <span v-else>{{ huecos[m.k].etiqueta ?? huecos[m.k].valor }}</span>
            </template>
            <span v-else aria-hidden="true">?</span>
          </button>
          <span v-else-if="!ocultarMarcas" class="marca" :data-marca="m.k" :class="[`marca--${m.tipo}`, { 'marca--al-borde': m.alBorde }]" :style="{ left: m.x + 'px', top: m.y + 'px' }">
            <Cifra v-if="m.tipo === 'cifra'" :sym="m.valor" />
            <template v-else-if="m.tipo === 'pivote'">
              <Cifra v-if="m.antes" :sym="m.antes" />
              <span class="marca__tono"><em>{{ m.tono }}:</em> <Cifra :sym="m.valor" /></span>
            </template>
            <template v-else>{{ m.valor }}</template>
          </span>
        </template>
      </div>
    </div>
    <figcaption v-if="pie || (sonido && haySonido())" class="partitura__pie">
      <span v-if="sonido && haySonido()" class="partitura__mandos no-imprimir">
        <button type="button" class="tecla" :aria-pressed="sonando" @click="alternar">
          <Icono :n="sonando ? 'stop' : 'play'" /><span>{{ sonando ? 'Parar' : 'Escuchar' }}</span>
        </button>
        <button type="button" class="tecla tecla--menor" :aria-pressed="lento" title="Reproducir más despacio" @click="lento = !lento">
          <Icono n="lento" /><span>Despacio</span>
        </button>
      </span>
      <span v-if="pie" class="partitura__texto" v-html="pie" />
    </figcaption>
  </figure>
</template>

<style>
.partitura { margin: 1.6rem 0; }
.partitura__marco { overflow-x: auto; background: var(--hoja); border: 1px solid var(--linea); border-radius: var(--radio); color: var(--tinta); scrollbar-width: thin; }
.partitura__lienzo { position: relative; width: max-content; min-width: 100%; padding: 0.6rem 0.4rem 0.5rem; }
.partitura__svg svg { display: block; }
.partitura__svg .abcjs-note, .partitura__svg .abcjs-rest { transition: color 0.12s, fill 0.12s; }
.partitura__svg .suena, .partitura__svg .suena path { fill: var(--oro); color: var(--oro); }
.partitura__svg .destacado, .partitura__svg .destacado path { fill: var(--a-analisis); color: var(--a-analisis); }
.partitura--pulsable .abcjs-note { cursor: pointer; }
.partitura__svg .abcjs-note { cursor: pointer; }

.marca { position: absolute; transform: translateX(-50%); display: inline-flex; align-items: center; justify-content: center; min-height: 1.7rem; line-height: 1; pointer-events: none; white-space: nowrap; }
.marca--pivote { flex-direction: column; align-items: center; gap: 0.15rem; }
.marca__tono { display: inline-flex; align-items: baseline; gap: 0.3rem; padding: 0.1rem 0.35rem; background: var(--tinte-oro); border-radius: 3px; }
.marca__tono em { font-family: var(--serif); font-style: italic; font-size: 0.98rem; color: var(--acento); }
.marca--cadencia, .marca--texto, .marca--tono { font-family: var(--serif); font-style: italic; font-size: 1.02rem; color: var(--acento); transform: translateX(-12%); }
.marca--cadencia.marca--al-borde, .marca--texto.marca--al-borde { transform: translateX(-72%); }
.marca--tono { font-style: normal; color: var(--tinta); font-size: 1.1rem; transform: translateX(-80%); }
.marca--frase { font-family: var(--serif); font-style: italic; font-size: 1.25rem; color: var(--a-analisis); }
.marca--nota { font-size: 0.82rem; font-weight: 600; color: var(--a-historia); }
.marca--hueco {
  pointer-events: auto; min-width: 2.5rem; min-height: 2rem; padding: 0.12rem 0.4rem; margin-top: -0.15rem;
  background: var(--tinte-oro); border: 1px dashed var(--oro); border-radius: 4px; color: var(--acento); font-weight: 600; cursor: pointer;
  transition: background 0.15s, border-color 0.15s, transform 0.15s var(--suavizado);
}
@media (max-width: 560px) { .marca--hueco { min-width: 2.1rem; padding-inline: 0.2rem; } }
.marca--hueco:hover { transform: translateX(-50%) translateY(-1px); border-style: solid; }
.marca--hueco.marca--puesto { background: var(--tinte); border: 1px solid var(--linea-fuerte); color: var(--tinta); }
.marca--hueco.marca--bien { background: var(--bien-fondo); border: 1px solid var(--bien); color: var(--bien); }
.marca--hueco.marca--bien .cifra { color: var(--bien); }
.marca--hueco.marca--mal { background: var(--mal-fondo); border: 1px solid var(--mal); color: var(--mal); }
.marca--hueco.marca--mal .cifra { color: var(--mal); }
.marca--hueco.marca--de-cadencia { transform: translateX(-20%); font-family: var(--serif); font-style: italic; font-weight: 400; font-size: 1rem; }
.marca--hueco.marca--de-cadencia:hover { transform: translateX(-20%) translateY(-1px); }
.marca--hueco.marca--de-frase { font-family: var(--serif); font-style: italic; font-weight: 400; font-size: 1.15rem; min-width: 2rem; }
.marca--hueco.marca--activo { border-style: solid; box-shadow: 0 0 0 3px color-mix(in srgb, var(--oro) 35%, transparent); }

.partitura__pie { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem 1rem; margin-top: 0.6rem; font-size: 0.95rem; color: var(--suave); }
.partitura__mandos { display: inline-flex; gap: 0.4rem; }
.partitura__texto { flex: 1 1 16rem; }
.partitura__texto strong { color: var(--tinta); font-weight: 600; }

.tecla { display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.38rem 0.75rem; border: 1px solid var(--marca); border-radius: 9px 2px 9px 9px; background: var(--marca); color: var(--sobre-marca); font-weight: 600; font-size: 0.9rem; line-height: 1.2; cursor: pointer; }
.tecla svg { width: 0.95rem; height: 0.95rem; }
.tecla--menor { background: none; color: var(--suave); border-color: var(--linea-fuerte); }
.tecla--menor[aria-pressed='true'] { color: var(--acento); border-color: var(--acento); background: var(--tinte-oro); }
.tecla:hover { box-shadow: var(--sombra); }
</style>
