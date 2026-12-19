<script setup>
import { computed, nextTick, ref } from 'vue'
import { RouterLink } from 'vue-router'
import Pregunta from '@/components/Pregunta.vue'
import Icono from '@/components/Icono.vue'
import { BLOQUES, PESOS, SOBRE_TI, nivelDe } from '@/content/diagnostico.js'
import { generador } from '@/exercises/index.js'
import { leccion } from '@/content/itinerario/index.js'
import { progreso } from '@/store/progreso.js'
import { SITIO } from '@/config.js'

const fase = ref(progreso.diagnostico?.ultimo ? 'resultado' : 'inicio')
const bloque = ref(0)
const n = ref(0)
const intro = ref(true)
const pregunta = ref(null)
const marcas = ref([])
const sobre = ref({})
const repeticion = computed(() => !!progreso.diagnostico?.primero)
const total = BLOQUES.length * PESOS.length
const hechas = computed(() => bloque.value * PESOS.length + n.value)

function empezar() {
  marcas.value = BLOQUES.map(() => [])
  sobre.value = {}
  bloque.value = 0
  n.value = 0
  intro.value = true
  fase.value = 'test'
}
function preparar() {
  const [gen, nivel] = BLOQUES[bloque.value].preguntas[n.value]
  pregunta.value = generador(gen).crear(nivel)
  intro.value = false
}
function responder({ ok }) {
  marcas.value[bloque.value].push(ok)
  avanzar()
}
function avanzar() {
  if (n.value + 1 < PESOS.length) { n.value++; preparar() } else siguienteBloque()
}
function saltarBloque() {
  while (marcas.value[bloque.value].length < PESOS.length) marcas.value[bloque.value].push(false)
  siguienteBloque()
}
function siguienteBloque() {
  if (bloque.value + 1 < BLOQUES.length) { bloque.value++; n.value = 0; intro.value = true; window.scrollTo({ top: 0 }) } else { fase.value = 'sobre'; window.scrollTo({ top: 0 }) }
}
function terminar() {
  const max = PESOS.reduce((a, b) => a + b, 0)
  const porBloque = Object.fromEntries(BLOQUES.map((b, i) => [b.id, Math.round((marcas.value[i].reduce((a, ok, k) => a + (ok ? PESOS[k] : 0), 0) / max) * 100)]))
  const media = Math.round(Object.values(porBloque).reduce((a, b) => a + b, 0) / BLOQUES.length)
  const r = { fecha: new Date().toISOString(), porBloque, media, sobre: { ...sobre.value } }
  progreso.diagnostico = { primero: progreso.diagnostico?.primero ?? r, ultimo: r }
  fase.value = 'resultado'
  nextTick(() => window.scrollTo({ top: 0 }))
}

const ultimo = computed(() => progreso.diagnostico?.ultimo)
const primero = computed(() => (progreso.diagnostico?.primero?.fecha !== ultimo.value?.fecha ? progreso.diagnostico?.primero : null))
const fecha = (iso) => new Date(iso).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
const plan = computed(() => BLOQUES.map((b) => {
  const pct = ultimo.value?.porBloque[b.id] ?? 0
  const nivel = nivelDe(pct)
  return { ...b, pct, antes: primero.value?.porBloque[b.id] ?? null, nivel, recomendadas: (b.lecciones[nivel.id] ?? []).map(leccion).filter(Boolean) }
}))
// Primero lo que está en nivel inicial y, dentro de cada nivel, en el orden en
// que se aprende: la lectura antes que la armonía.
const prioridades = computed(() => ['inicial', 'intermedio'].flatMap((n) => plan.value.filter((b) => b.nivel.id === n)))

// Gráfica radial de los cinco bloques.
const R = 92
const punto = (i, v) => { const a = (Math.PI * 2 * i) / BLOQUES.length - Math.PI / 2; return [130 + Math.cos(a) * R * v, 118 + Math.sin(a) * R * v] }
const poligono = (datos) => BLOQUES.map((b, i) => punto(i, Math.max(0.03, (datos[b.id] ?? 0) / 100)).map((x) => x.toFixed(1)).join(',')).join(' ')
const anillo = (v) => BLOQUES.map((_, i) => punto(i, v).map((x) => x.toFixed(1)).join(',')).join(' ')

const nombrePersona = ref('')
const copiado = ref(false)
const informe = computed(() => {
  if (!ultimo.value) return ''
  const l = [`${SITIO.nombre}: informe del diagnóstico`, nombrePersona.value ? `Nombre: ${nombrePersona.value}` : '', `Fecha: ${fecha(ultimo.value.fecha)}`, '', `Resultado global: ${ultimo.value.media} %${primero.value ? ` (la primera vez, ${primero.value.media} %)` : ''}`]
  for (const b of plan.value) l.push(`- ${b.nombre}: ${b.pct} %, nivel ${b.nivel.nombre.toLowerCase()}${b.antes !== null ? ` (antes, ${b.antes} %)` : ''}`)
  const s = SOBRE_TI.filter((q) => ultimo.value.sobre?.[q.id])
  if (s.length) { l.push('', 'Sobre ti:'); for (const q of s) l.push(`- ${q.enunciado} ${ultimo.value.sobre[q.id]}`) }
  const lec = [...new Set(prioridades.value.flatMap((b) => b.recomendadas.map((x) => x.titulo)))]
  if (lec.length) l.push('', 'Lecciones recomendadas: ' + lec.join('; ') + '.')
  return l.filter((x, i) => x !== '' || l[i - 1] !== '').join('\n')
})
async function copiar() {
  try { await navigator.clipboard.writeText(informe.value); copiado.value = true; setTimeout(() => { copiado.value = false }, 2500) } catch { /* sin permiso de portapapeles */ }
}
const imprimir = () => window.print()
</script>

<template>
  <section v-if="fase === 'inicio'" class="cabeza-pagina">
    <div class="contenedor dx-inicio">
      <div>
        <p class="antetitulo">diagnóstico</p>
        <h1 class="titulo-l">¿Por dónde <em>empiezas</em>?</h1>
        <p class="entrada">{{ total }} preguntas en cinco bloques, de lo más fácil a lo más difícil. Al terminar verás tu nivel en cada uno y un plan con las lecciones y los ejercicios que más te convienen.</p>
        <button type="button" class="boton" @click="empezar"><Icono n="play" /><span>Empezar</span></button>
      </div>
      <dl class="dx-bloques">
        <div v-for="b in BLOQUES" :key="b.id"><dt>{{ b.nombre }}</dt><dd>{{ b.que }}</dd></div>
      </dl>
    </div>
    <div class="contenedor dx-avisos">
      <p><strong>Tiempo:</strong> entre 15 y 20 minutos. Dos bloques necesitan sonido: ten a mano unos auriculares.</p>
      <p><strong>Si no lo sabes, dilo.</strong> «No lo sé» afina el resultado más que una respuesta al azar.</p>
      <p><strong>Es privado.</strong> El resultado se guarda solo en este dispositivo; tú decides si lo copias o lo imprimes para entregarlo.</p>
    </div>
  </section>

  <section v-else-if="fase === 'test'" class="sala">
    <div class="estrecho">
      <div class="dx-avance">
        <span>{{ BLOQUES[bloque].nombre }}</span>
        <div class="avance" role="img" :aria-label="`${hechas} de ${total} preguntas`"><span :style="{ width: (hechas / total) * 100 + '%' }" /></div>
        <span class="nota-menor">{{ hechas }} de {{ total }}</span>
      </div>
      <div v-if="intro" class="dx-intro">
        <p class="antetitulo">bloque {{ bloque + 1 }} de {{ BLOQUES.length }}</p>
        <h1 class="titulo-l">{{ BLOQUES[bloque].nombre }}</h1>
        <p class="entrada">{{ BLOQUES[bloque].que }}.<template v-if="BLOQUES[bloque].sonido"> Necesitas sonido; puedes repetir cada audio las veces que quieras.</template></p>
        <div class="resultado__acciones">
          <button type="button" class="boton" @click="preparar"><span>Empezar el bloque</span><Icono n="flecha" /></button>
          <button type="button" class="enlace-sub" @click="saltarBloque">No he estudiado esto: saltar el bloque</button>
        </div>
      </div>
      <Pregunta v-else :key="`${bloque}-${n}`" :pregunta="pregunta" silenciosa no-lo-se @respondida="responder" />
    </div>
  </section>

  <section v-else-if="fase === 'sobre'" class="sala">
    <div class="estrecho">
      <p class="antetitulo">para terminar</p>
      <h1 class="titulo-l">Cuatro preguntas <em>sobre ti</em></h1>
      <p class="entrada">No puntúan. Sirven para entender mejor el resultado, y son opcionales.</p>
      <fieldset v-for="q in SOBRE_TI" :key="q.id" class="dx-sobre">
        <legend>{{ q.enunciado }}</legend>
        <label v-for="o in q.opciones" :key="o"><input v-model="sobre[q.id]" type="radio" :name="q.id" :value="o" /><span>{{ o }}</span></label>
      </fieldset>
      <button type="button" class="boton" @click="terminar"><span>Ver el resultado</span><Icono n="flecha" /></button>
    </div>
  </section>

  <article v-else class="dx-resultado">
    <header class="contenedor dx-resultado__cabeza">
      <div>
        <p class="antetitulo">tu diagnóstico</p>
        <h1 class="titulo-l">{{ prioridades.length === 0 ? 'Base muy sólida' : ultimo.media < 35 ? 'Empezamos por el principio' : prioridades.length <= 2 ? 'Buena base, con algo que reforzar' : 'Un buen punto de partida' }}</h1>
        <p class="entrada">Hecho el {{ fecha(ultimo.fecha) }}. Resultado global: <strong>{{ ultimo.media }} %</strong><template v-if="primero">; la primera vez, el {{ fecha(primero.fecha) }}, fue un {{ primero.media }} %</template>.</p>
        <div class="resultado__acciones no-imprimir">
          <RouterLink v-if="prioridades[0]?.recomendadas[0]" class="boton" :to="`/leccion/${prioridades[0].recomendadas[0].id}`"><span>Empezar por «{{ prioridades[0].recomendadas[0].titulo }}»</span><Icono n="flecha" /></RouterLink>
          <button type="button" class="enlace-sub" @click="empezar">Repetir el diagnóstico</button>
        </div>
      </div>
      <figure class="radar">
        <svg viewBox="-14 -2 288 246" role="img" :aria-label="plan.map((b) => `${b.nombre}, ${b.pct} por ciento`).join('; ')">
          <polygon v-for="v in [0.25, 0.5, 0.75, 1]" :key="v" :points="anillo(v)" class="radar__anillo" />
          <line v-for="(b, i) in BLOQUES" :key="b.id" x1="130" y1="118" :x2="punto(i, 1)[0]" :y2="punto(i, 1)[1]" class="radar__anillo" />
          <polygon v-if="primero" :points="poligono(primero.porBloque)" class="radar__antes" />
          <polygon :points="poligono(ultimo.porBloque)" class="radar__ahora" />
          <text v-for="(b, i) in BLOQUES" :key="b.id" :x="punto(i, 1.17)[0]" :y="punto(i, 1.17)[1] + 4" :text-anchor="Math.abs(punto(i, 1)[0] - 130) < 4 ? 'middle' : punto(i, 1)[0] > 130 ? (i === 1 ? 'middle' : 'start') : i === 4 ? 'middle' : 'end'">{{ b.corto }}</text>
        </svg>
        <figcaption v-if="primero"><span class="radar__clave" /> ahora <span class="radar__clave radar__clave--antes" /> la primera vez</figcaption>
      </figure>
    </header>

    <div class="contenedor">
      <h2 class="titulo-m">Tu plan</h2>
      <ol class="plan">
        <li v-for="b in plan" :key="b.id">
          <div class="plan__cabeza">
            <h3>{{ b.nombre }}</h3>
            <p><span class="estado" :class="b.nivel.clase">{{ b.nivel.nombre }}</span><span class="nota-menor">{{ b.pct }} %<template v-if="b.antes !== null">, antes {{ b.antes }} %</template></span></p>
          </div>
          <div v-if="b.recomendadas.length" class="plan__que">
            <p class="plan__rotulo">Lecciones</p>
            <ul><li v-for="l in b.recomendadas" :key="l.id"><RouterLink :to="`/leccion/${l.id}`">{{ l.titulo }}</RouterLink></li></ul>
          </div>
          <div class="plan__que">
            <p class="plan__rotulo">{{ b.recomendadas.length ? 'Ejercicios' : 'Para mantenerlo' }}</p>
            <ul><li v-for="p in b.practica" :key="p.join()"><RouterLink :to="`/practica/${p[0]}/${p[1]}`">{{ generador(p[0]).titulo }}</RouterLink><span v-if="generador(p[0]).niveles.length > 1" class="nota-menor">, {{ generador(p[0]).niveles.find((x) => x.id === p[1]).nombre.toLowerCase() }}</span></li></ul>
          </div>
        </li>
      </ol>

      <section class="informe no-imprimir">
        <div>
          <h2 class="titulo-m">Llévate el informe</h2>
          <p>Si te lo piden en clase, cópialo y pégalo en la entrega, o guárdalo en PDF desde «Imprimir». El nombre no se guarda ni se envía a ningún sitio.</p>
          <label class="campo"><span>Nombre, si quieres que aparezca</span><input v-model="nombrePersona" type="text" autocomplete="name" /></label>
          <div class="resultado__acciones">
            <button type="button" class="boton" @click="copiar"><span>{{ copiado ? 'Copiado' : 'Copiar el informe' }}</span></button>
            <button type="button" class="boton claro" @click="imprimir"><Icono n="imprimir" /><span>Imprimir</span></button>
            <RouterLink class="enlace-sub" to="/cuaderno">Preparar un cuaderno de ejercicios</RouterLink>
          </div>
        </div>
        <pre class="informe__texto">{{ informe }}</pre>
      </section>
      <p v-if="nombrePersona" class="solo-impresion">Nombre: {{ nombrePersona }}</p>
      <p v-if="repeticion" class="nota-menor no-imprimir">Al repetirlo, el informe compara el resultado nuevo con el primero.</p>
    </div>
  </article>
</template>

<style>
.solo-impresion { display: none; }
@media print { .solo-impresion { display: block; } }
.dx-inicio { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 2.5rem 5rem; align-items: center; }
.dx-inicio .entrada { margin-bottom: 1.6rem; }
.dx-bloques { margin: 0; border-top: 1px solid var(--linea-fuerte); }
.dx-bloques > div { display: grid; grid-template-columns: 10.5rem minmax(0, 1fr); gap: 1rem; align-items: baseline; padding: 0.75rem 0; border-bottom: 1px solid var(--linea); }
.dx-bloques dt { font-family: var(--serif); font-style: italic; font-size: 1.35rem; line-height: 1.15; color: var(--tinta); }
.dx-bloques dd { margin: 0; font-size: 0.97rem; }
.dx-avisos { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem 2.5rem; margin-top: 2.6rem; font-size: 0.97rem; }
.dx-avisos p { margin: 0; } .dx-avisos strong { color: var(--tinta); }
.dx-avance { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 1rem; margin-bottom: 2.2rem; font-weight: 600; color: var(--tinta); }
.dx-avance .nota-menor { font-weight: 400; }
.dx-intro .entrada { margin: 0.8rem 0 1.4rem; }
.dx-sobre { border: 0; border-top: 1px solid var(--linea); margin: 0; padding: 1.1rem 0 1.3rem; display: flex; flex-wrap: wrap; gap: 0.4rem 1.6rem; }
.dx-sobre:first-of-type { margin-top: 1.6rem; }
.dx-sobre legend { float: left; width: 100%; margin-bottom: 0.6rem; font-weight: 600; color: var(--tinta); }
.dx-sobre label { display: inline-flex; align-items: center; gap: 0.5rem; cursor: pointer; }
.dx-sobre input { accent-color: var(--oro); width: 1.1rem; height: 1.1rem; margin: 0; }

.dx-resultado__cabeza { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 2rem 4rem; align-items: center; padding-block: clamp(2rem, 5vw, 3.6rem) 2.5rem; }
.dx-resultado__cabeza .entrada { margin-top: 0.9rem; }
.radar { margin: 0; justify-self: center; width: min(100%, 24rem); text-align: center; font-size: 0.92rem; color: var(--suave); }
.radar svg { display: block; width: 100%; }
.radar text { font-size: 12px; font-weight: 600; fill: var(--tinta); }
.radar__anillo { fill: none; stroke: var(--linea-fuerte); stroke-width: 0.8; }
.radar__ahora { fill: color-mix(in srgb, var(--oro) 28%, transparent); stroke: var(--oro); stroke-width: 2.2; stroke-linejoin: round; }
.radar__antes { fill: none; stroke: var(--suave); stroke-width: 1.4; stroke-dasharray: 4 3; }
.radar__clave { display: inline-block; width: 1.3rem; height: 0; border-top: 3px solid var(--oro); vertical-align: middle; margin: 0 0.25rem 0 0.8rem; }
.radar__clave--antes { border-top: 2px dashed var(--suave); }

.plan { list-style: none; margin: 1.2rem 0 0; padding: 0; border-top: 1px solid var(--linea); }
.plan > li { display: grid; grid-template-columns: 15rem repeat(2, minmax(0, 1fr)); gap: 0.8rem 2.5rem; padding: 1.2rem 0; border-bottom: 1px solid var(--linea); }
.plan h3 { font-size: 1.12rem; margin-bottom: 0.3rem; }
.plan__cabeza p { display: flex; flex-wrap: wrap; gap: 0.2rem 1rem; margin: 0; }
.plan__rotulo { margin: 0 0 0.15rem; font-family: var(--serif); font-style: italic; font-size: 1.08rem; color: var(--suave); }
.plan__que ul { list-style: none; margin: 0; padding: 0; }
.plan__que li { padding: 0.1rem 0; }

.informe { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 2rem 4rem; margin: 3.5rem 0 1rem; padding-top: 2.2rem; border-top: 1px solid var(--linea); }
.informe p { margin: 0.7rem 0 1.1rem; }
.informe__texto { margin: 0; padding: 1.1rem 1.3rem; background: var(--hoja); border: 1px solid var(--linea); border-radius: var(--radio); font-family: var(--sans); font-size: 0.93rem; line-height: 1.55; white-space: pre-wrap; }
@media (max-width: 860px) {
  .dx-inicio, .dx-avisos, .dx-resultado__cabeza, .informe { grid-template-columns: minmax(0, 1fr); }
  .plan > li { grid-template-columns: minmax(0, 1fr); }
}
</style>
