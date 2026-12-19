<script setup>
// Banco de análisis: la pieza con su cifrado, sus cadencias y sus frases en
// blanco. Se elige un hueco, se oye su acorde y se pone la respuesta.
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { RouterLink } from 'vue-router'
import Partitura from '@/components/Partitura.vue'
import Pregunta from '@/components/Pregunta.vue'
import Cifra from '@/components/Cifra.vue'
import Icono from '@/components/Icono.vue'
import PerdidoView from './PerdidoView.vue'
import { PIEZAS, pieza, NIVELES } from '@/content/analisis/index.js'
import { abcDePieza, huecosDe, marcasDe, paletasDe, NOMBRE_CADENCIA } from '@/music/analisis.js'
import { acorde, deletrear, describir } from '@/music/chords.js'
import { nombre } from '@/music/pitch.js'
import { nombreTono, tono } from '@/music/keys.js'
import { prosa } from '@/music/prosa.js'
import { anotarAnalisis, progreso } from '@/store/progreso.js'
import { ponerTitulo } from '@/router.js'

const props = defineProps({ id: { type: String, required: true } })
const p = computed(() => pieza(props.id))
const abc = p.value ? abcDePieza(p.value) : ''
const todas = abc ? marcasDe(abc) : []
const paletas = p.value ? paletasDe(p.value, abc) : {}

// Qué se pregunta: se puede trabajar por capas o todo a la vez.
const CAPAS = [
  { id: 'cifra', nombre: 'Acordes', tipos: ['cifra'] },
  { id: 'forma', nombre: 'Cadencias y frases', tipos: ['cadencia', 'frase'] },
  { id: 'todo', nombre: 'Todo', tipos: ['cifra', 'cadencia', 'frase'] },
  { id: 'ver', nombre: 'Solución', tipos: [] },
]
const capas = computed(() => CAPAS.filter((c) => c.id === 'ver' || huecosDe(abc).some((h) => c.tipos.includes(h.tipo))))
const capa = ref('cifra')
const preguntados = computed(() => huecosDe(abc).filter((h) => CAPAS.find((c) => c.id === capa.value).tipos.includes(h.tipo)))

const respuestas = reactive({}) // k → valor
const corregido = ref(false)
const activo = ref(-1)
const pista = ref(0)
const ayudas = ref(0)
const partitura = ref(null)
const eventoDe = ref({})

const etiqueta = (tipo, v) => (tipo === 'cadencia' ? NOMBRE_CADENCIA[v] : v)
const huecos = computed(() => {
  if (capa.value === 'ver') return null
  const m = {}
  for (const h of preguntados.value) {
    const v = respuestas[h.k] ?? ''
    m[h.k] = { valor: v, etiqueta: etiqueta(h.tipo, v), estado: !v ? 'vacio' : corregido.value ? (v === h.valor ? 'bien' : 'mal') : 'puesto' }
  }
  return m
})
const actual = computed(() => preguntados.value.find((h) => h.k === activo.value) ?? null)
const puestos = computed(() => preguntados.value.filter((h) => respuestas[h.k]).length)
const aciertos = computed(() => preguntados.value.filter((h) => respuestas[h.k] === h.valor).length)
const pct = computed(() => (preguntados.value.length ? Math.round((aciertos.value / preguntados.value.length) * 100) : 0))
const numero = computed(() => preguntados.value.findIndex((h) => h.k === activo.value) + 1)

/** Los eventos que suenan mientras dura el acorde de una marca. */
function tramo(k) {
  const desde = eventoDe.value[k]
  if (desde === undefined) return null
  const cifras = todas.filter((m) => (m.tipo === 'cifra' || m.tipo === 'pivote') && eventoDe.value[m.k] > desde).map((m) => eventoDe.value[m.k])
  const total = partitura.value?.eventos?.length ?? 0
  return { desde, hasta: cifras.length ? Math.min(...cifras) - 1 : total - 1 }
}
const destacados = computed(() => {
  if (!actual.value || capa.value === 'ver') return []
  if (actual.value.tipo !== 'cifra') return eventoDe.value[actual.value.k] !== undefined ? [eventoDe.value[actual.value.k]] : []
  const t = tramo(actual.value.k)
  return t ? Array.from({ length: t.hasta - t.desde + 1 }, (_, i) => t.desde + i) : []
})

function alListo({ marcas }) {
  eventoDe.value = Object.fromEntries(marcas.map((m) => [m.k, m.evento]))
}
function irA(k) {
  activo.value = k
  pista.value = 0
}
function mover(d) {
  const i = preguntados.value.findIndex((h) => h.k === activo.value)
  const n = preguntados.value.length
  if (n) irA(preguntados.value[(i + d + n) % n].k)
}
function poner(v) {
  if (!actual.value) return
  corregido.value = false
  const k = actual.value.k
  respuestas[k] = v
  // Salta al siguiente hueco vacío, si queda alguno.
  const i = preguntados.value.findIndex((h) => h.k === k)
  const orden = [...preguntados.value.slice(i + 1), ...preguntados.value.slice(0, i)]
  const vacio = orden.find((h) => !respuestas[h.k])
  if (vacio) irA(vacio.k)
}
function oir() {
  if (!actual.value) return
  const t = actual.value.tipo === 'cifra' ? tramo(actual.value.k) : null
  if (t) partitura.value.sonar(t)
  else {
    // Una cadencia o una frase se oyen con los acordes que llevan a ella.
    const e = eventoDe.value[actual.value.k]
    const previas = todas.filter((m) => m.tipo === 'cifra' && eventoDe.value[m.k] <= e).map((m) => eventoDe.value[m.k])
    if (actual.value.tipo === 'cadencia') partitura.value.sonar({ desde: previas[Math.max(0, previas.length - 4)] ?? 0, hasta: tramo(todas.filter((m) => m.tipo === 'cifra' && eventoDe.value[m.k] === e).at(-1)?.k ?? actual.value.k)?.hasta ?? e })
    else {
      const frases = todas.filter((m) => m.tipo === 'frase' && eventoDe.value[m.k] > e).map((m) => eventoDe.value[m.k])
      partitura.value.sonar({ desde: e, hasta: frases.length ? Math.min(...frases) - 1 : null })
    }
  }
}

// Las pistas dan cada vez un poco más: notas, especie y respuesta.
const tonoActual = computed(() => {
  // En las piezas que modulan, cada cifrado se lee en el tono de su tramo.
  if (!actual.value || !p.value) return null
  const pivotes = todas.filter((x) => x.tipo === 'pivote' && x.k < actual.value.k).length
  const tonos = [...(p.value.coral?.prog ?? '').matchAll(/\[([A-G][#b]?m?)\]/g)].map((m) => m[1])
  return tono(pivotes ? tonos[pivotes - 1] : p.value.tono)
})
const textoPista = computed(() => {
  const h = actual.value
  if (!h || !pista.value) return ''
  if (h.tipo === 'cifra') {
    const ac = acorde(h.valor, tonoActual.value)
    const notas = ac.notas.map((n) => nombre(n)).join(', ')
    const base = `Las notas del acorde, ordenadas por terceras, son ${notas}. En el bajo está ${nombre(ac.notas[ac.bajo])}.`
    if (pista.value === 1) return base
    if (pista.value === 2) return `${base} Es una ${describir(ac)}, en ${nombreTono(tonoActual.value)}.`.replace('una acorde', 'un acorde')
    return `${base} La respuesta es {${h.valor}}.`
  }
  if (h.tipo === 'cadencia') {
    const previas = todas.filter((m) => ['cifra', 'pivote'].includes(m.tipo) && eventoDe.value[m.k] <= eventoDe.value[h.k]).map((m) => (m.tipo === 'pivote' ? m.valor.split('|').at(-1) : m.valor))
    const dos = previas.slice(-2).map((s) => `{${s}}`).join(' y ')
    return pista.value === 1 ? `Mira los dos últimos acordes: ${dos}.` : `Los dos últimos acordes son ${dos}. La respuesta es: ${NOMBRE_CADENCIA[h.valor].toLowerCase()}.`
  }
  return pista.value === 1 ? 'Compara el comienzo de esta frase con el de las anteriores: si empieza igual, comparte letra; si cambia el final, lleva una comilla.' : `La respuesta es ${h.valor}.`
})
const masPistas = computed(() => actual.value && pista.value < (actual.value.tipo === 'cifra' ? 3 : 2))
function pedirPista() { pista.value++; ayudas.value++ }

const resultado = ref(null)
function comprobar() {
  corregido.value = true
  resultado.value = { aciertos: aciertos.value, total: preguntados.value.length, pct: pct.value, ayudas: ayudas.value }
  if (puestos.value === preguntados.value.length) anotarAnalisis(p.value.id, pct.value)
  const malo = preguntados.value.find((h) => respuestas[h.k] !== h.valor)
  if (malo) irA(malo.k)
}
function reiniciar() {
  for (const h of preguntados.value) delete respuestas[h.k]
  corregido.value = false
  resultado.value = null
  ayudas.value = 0
  if (preguntados.value.length) irA(preguntados.value[0].k)
}
function cambiarCapa(id) {
  capa.value = id
  corregido.value = false
  resultado.value = null
  ayudas.value = 0
  partitura.value?.parar()
  nextTick(() => irA(preguntados.value.find((h) => !respuestas[h.k])?.k ?? preguntados.value[0]?.k ?? -1))
}
const completo = computed(() => capa.value === 'ver' || (corregido.value && pct.value === 100))
const siguiente = computed(() => PIEZAS[PIEZAS.findIndex((x) => x.id === props.id) + 1] ?? null)

function tecla(e) {
  if (e.target.closest('input, textarea, select, [role="application"]') || capa.value === 'ver') return
  if (e.key === 'ArrowRight') { e.preventDefault(); mover(1) }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); mover(-1) }
  else if ((e.key === 'r' || e.key === 'R') && actual.value) { e.preventDefault(); oir() }
  else if (/^[1-9]$/.test(e.key) && actual.value) {
    const v = paletas[actual.value.tipo][Number(e.key) - 1]
    if (v) { e.preventDefault(); poner(v) }
  }
}
onMounted(() => {
  if (!p.value) return
  ponerTitulo(p.value.titulo)
  if (preguntados.value.length) irA(preguntados.value[0].k)
  window.addEventListener('keydown', tecla)
})
onBeforeUnmount(() => window.removeEventListener('keydown', tecla))
</script>

<template>
  <PerdidoView v-if="!p" />
  <article v-else class="analisis">
    <header class="contenedor analisis__cabeza">
      <div>
        <p class="migas"><RouterLink to="/analisis">Análisis</RouterLink><span aria-hidden="true">/</span><span>nivel {{ NIVELES[p.nivel].toLowerCase() }}</span></p>
        <h1 class="titulo-l">{{ p.titulo }}</h1>
        <p class="analisis__autor">{{ p.autor }}</p>
      </div>
      <div class="analisis__intro" v-html="prosa(p.intro)" />
    </header>

    <div class="contenedor">
      <div class="pestanas" role="tablist" aria-label="Qué quieres trabajar">
        <button v-for="c in capas" :key="c.id" type="button" role="tab" class="pestana" :aria-selected="capa === c.id" @click="cambiarCapa(c.id)">{{ c.nombre }}</button>
      </div>

      <Partitura
        ref="partitura" class="analisis__partitura" :abc="abc" :huecos="huecos" :hueco-activo="activo" :destacados="destacados"
        ajustar :compases-por-linea="4" :ancho-compas="p.anchoCompas ?? 145" :ancho-maximo="1120" :tempo="p.tempo"
        :pie="`${nombreTono(p.tono)}, ${p.compas}. ${p.detalle}`" :descripcion="`Partitura de ${p.titulo}`"
        @hueco="irA" @listo="alListo"
      />
    </div>

    <!-- Panel de respuesta: pegado abajo mientras se trabaja -->
    <div v-if="capa !== 'ver' && actual" class="panel no-imprimir">
      <div class="contenedor panel__fila">
        <div class="panel__cual">
          <button type="button" class="boton-icono" aria-label="Hueco anterior" @click="mover(-1)"><Icono n="atras" /></button>
          <p><strong>{{ { cifra: 'Acorde', cadencia: 'Cadencia', frase: 'Frase' }[actual.tipo] }}</strong><span>{{ numero }} de {{ preguntados.length }}</span></p>
          <button type="button" class="boton-icono" aria-label="Hueco siguiente" @click="mover(1)"><Icono n="flecha" /></button>
        </div>
        <div class="panel__paleta" role="group" aria-label="Respuestas">
          <button v-for="v in paletas[actual.tipo]" :key="v" type="button" class="ficha" :class="{ puesta: respuestas[actual.k] === v }" @click="poner(v)">
            <Cifra v-if="actual.tipo === 'cifra'" :sym="v" /><span v-else>{{ etiqueta(actual.tipo, v) }}</span>
          </button>
        </div>
        <div class="panel__acciones">
          <button type="button" class="tecla tecla--menor" @click="oir"><Icono n="play" /><span>Oír</span></button>
          <button v-if="masPistas" type="button" class="tecla tecla--menor" @click="pedirPista"><Icono n="pregunta" /><span>{{ pista ? 'Otra pista' : 'Pista' }}</span></button>
          <button type="button" class="tecla" :disabled="!puestos" @click="comprobar"><Icono n="bien" /><span>Comprobar</span></button>
        </div>
        <p v-if="textoPista" class="panel__pista" role="status" v-html="prosa(textoPista)" />
      </div>
    </div>

    <div class="contenedor">
      <div v-if="resultado && capa !== 'ver'" class="resultado analisis__resultado" role="status">
        <p class="resultado__cifra"><strong>{{ aciertos }}</strong><span>de {{ resultado.total }}</span></p>
        <div>
          <h2 class="titulo-m">{{ pct === 100 ? 'Análisis completo' : puestos < resultado.total ? 'Vas por buen camino' : 'Casi lo tienes' }}</h2>
          <p v-if="pct === 100">Todo en su sitio{{ resultado.ayudas ? `, con ${resultado.ayudas} ${resultado.ayudas === 1 ? 'pista' : 'pistas'}` : ' y sin pistas' }}. Más abajo tienes el análisis comentado.</p>
          <p v-else>Los huecos en rojo no coinciden. Vuelve a ellos, escucha el acorde y prueba otra vez; las pistas te ayudan paso a paso.</p>
          <div class="resultado__acciones">
            <button type="button" class="boton claro" @click="reiniciar"><Icono n="repetir" /><span>Empezar de nuevo</span></button>
            <button v-if="pct !== 100" type="button" class="enlace-sub" @click="cambiarCapa('ver')">Ver el análisis resuelto</button>
          </div>
        </div>
      </div>

      <section v-if="completo" class="comentario">
        <div class="comentario__texto prosa">
          <h2>Comentario</h2>
          <div v-html="prosa(p.comentario)" />
        </div>
        <div class="comentario__esquema">
          <h2 class="titulo-s">Esquema</h2>
          <div class="tabla-desliza">
            <table class="tabla">
              <thead><tr><th v-if="p.esquema.some((e) => e.seccion)" scope="col">Sección</th><th scope="col">Frase</th><th scope="col">Compases</th><th scope="col">Armonía</th><th scope="col">Final</th></tr></thead>
              <tbody>
                <tr v-for="(e, i) in p.esquema" :key="i">
                  <td v-if="p.esquema.some((x) => x.seccion)">{{ e.seccion }}</td>
                  <td class="cursiva">{{ e.letra }}</td><td>{{ e.compases }}</td><td>{{ e.armonia }}</td><td>{{ e.cadencia || 'sin cadencia' }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <p v-else class="nota-menor analisis__aviso">El comentario y el esquema de la pieza aparecen cuando completas el análisis, o en «Solución».</p>

      <section v-if="p.preguntas?.length" class="preguntas-pieza">
        <h2 class="titulo-m">Para pensar la pieza</h2>
        <Pregunta
          v-for="(q, i) in p.preguntas" :key="i" class="preguntas-pieza__una"
          :pregunta="{ tipo: 'opciones', ...q, enunciado: prosa(q.enunciado), explicacion: prosa(q.explicacion), opciones: q.opciones.map((o) => ({ id: o, texto: prosa(o) })) }"
        />
      </section>

      <nav class="leccion__vecinas no-imprimir" aria-label="Otras piezas">
        <RouterLink to="/analisis" class="vecina"><span class="nota-menor"><Icono n="atras" />Volver</span><strong>Todas las piezas</strong></RouterLink>
        <RouterLink v-if="siguiente" :to="`/analisis/${siguiente.id}`" class="vecina vecina--sig"><span class="nota-menor">Siguiente<Icono n="flecha" /></span><strong>{{ siguiente.titulo }}</strong></RouterLink>
      </nav>
    </div>
  </article>
</template>

<style>
.analisis__cabeza { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 1.5rem 4rem; align-items: end; padding-block: clamp(2rem, 5vw, 3.2rem) 2rem; }
.analisis__autor { margin: 0.5rem 0 0; font-family: var(--serif); font-style: italic; font-size: 1.3rem; color: var(--suave); }
.analisis__intro p { margin: 0; }
.analisis__partitura { margin-top: 1.2rem; }
.analisis__partitura .partitura__lienzo { padding: 1rem 0.6rem; }
.analisis__aviso { margin-top: 2rem; }
.analisis__resultado { margin-top: 1.5rem; padding-bottom: 1.5rem; border-bottom: 1px solid var(--linea); }

.panel { position: sticky; bottom: 0; z-index: 30; margin-top: 0.5rem; background: color-mix(in srgb, var(--hoja) 94%, transparent); backdrop-filter: blur(10px); border-block: 1px solid var(--linea-fuerte); box-shadow: 0 -10px 30px -18px rgba(27, 24, 64, 0.35); }
.panel__fila { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 0.7rem 1.4rem; padding-block: 0.8rem; }
.panel__cual { display: flex; align-items: center; gap: 0.3rem; }
.panel__cual p { display: grid; margin: 0; min-width: 7rem; text-align: center; line-height: 1.25; }
.panel__cual strong { color: var(--tinta); }
.panel__cual span { font-size: 0.85rem; color: var(--suave); }
.panel__paleta { display: flex; flex-wrap: wrap; gap: 0.4rem; }
.ficha { min-width: 2.9rem; min-height: 2.6rem; padding: 0.2rem 0.65rem; display: inline-grid; place-items: center; background: var(--papel); border: 1px solid var(--linea-fuerte); border-radius: 5px; color: var(--tinta); font-weight: 600; font-size: 0.95rem; cursor: pointer; transition: transform 0.15s var(--suavizado), border-color 0.15s; }
.ficha:hover { border-color: var(--marca); transform: translateY(-1px); }
.ficha.puesta { background: var(--marca); border-color: var(--marca); color: var(--sobre-marca); }
.ficha.puesta .cifra { color: var(--sobre-marca); }
.panel__acciones { display: flex; gap: 0.4rem; }
.tecla:disabled { opacity: 0.45; cursor: not-allowed; }
.panel__pista { grid-column: 1 / -1; margin: 0; padding-top: 0.6rem; border-top: 1px solid var(--linea); font-size: 0.97rem; }

.comentario { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 2rem 4rem; margin-top: 3rem; }
.comentario__texto h2 { margin-top: 0; }
.comentario__esquema h2 { margin: 0.6rem 0 0.8rem; }
.preguntas-pieza { margin-top: 3.5rem; padding-top: 2.2rem; border-top: 1px solid var(--linea); }
.preguntas-pieza__una { margin-top: 2rem; }
.preguntas-pieza__una .pregunta__enunciado { font-size: 1.1rem; }

@media (max-width: 900px) {
  .analisis__cabeza, .comentario { grid-template-columns: minmax(0, 1fr); }
  .panel__fila { grid-template-columns: minmax(0, 1fr) auto; }
  .panel__paleta { grid-column: 1 / -1; grid-row: 2; flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; padding-bottom: 2px; }
  .ficha { flex: none; }
  .panel__acciones .tecla--menor span { display: none; }
}
@media (max-width: 520px) {
  .analisis .pestanas { gap: 1rem; font-size: 0.94rem; }
  .panel__cual { gap: 0; }
  .panel__cual .boton-icono { width: 2rem; flex: none; }
  .panel__cual p { min-width: 4.2rem; }
  .panel__acciones .tecla { padding: 0.5rem 0.6rem; }
  .panel__acciones .tecla:last-child svg { display: none; }
}
</style>
