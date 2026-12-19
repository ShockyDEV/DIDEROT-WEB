<script setup>
// Una ronda de práctica: varias preguntas de un mismo generador, con
// corrección inmediata, marcador y resumen final.
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue'
import Pregunta from './Pregunta.vue'
import Icono from './Icono.vue'
import { anotarRonda, progreso } from '@/store/progreso.js'
import { callar } from '@/music/audio.js'

const props = defineProps({
  gen: { type: Object, required: true },
  nivel: { type: String, default: '' },
  n: { type: Number, default: 10 },
  leccion: { type: String, default: null },
  compacta: { type: Boolean, default: false },
})
const emit = defineEmits(['fin', 'nivel', 'salir'])

const nivelActual = computed(() => props.nivel || props.gen.niveles?.[0]?.id || '')
const marcas = ref([]) // true / false por pregunta
const actual = ref(null)
const respondida = ref(false)
const terminada = ref(false)
const racha = ref(0)
const mejorRacha = ref(0)
const siguienteBoton = ref(null)
const recientes = []
const numero = ref(0) // identifica cada pregunta: no cambia al responderla
let anterior = 0

function nueva() {
  let q = null
  // Evita repetir las últimas preguntas.
  for (let intento = 0; intento < 8; intento++) {
    q = props.gen.crear(nivelActual.value)
    const huella = q.huella ?? q.enunciado + (q.partitura?.abc ?? '') + (q.correcta ?? '')
    if (!recientes.includes(huella)) { recientes.push(huella); if (recientes.length > 4) recientes.shift(); break }
  }
  actual.value = q
  numero.value++
  respondida.value = false
}

function alResponder({ ok }) {
  respondida.value = true
  marcas.value.push(ok)
  racha.value = ok ? racha.value + 1 : 0
  mejorRacha.value = Math.max(mejorRacha.value, racha.value)
  nextTick(() => siguienteBoton.value?.focus({ preventScroll: true }))
}

function siguiente() {
  if (marcas.value.length >= props.n) { terminar(); return }
  nueva()
}

const aciertos = computed(() => marcas.value.filter(Boolean).length)
const pct = computed(() => Math.round((aciertos.value / props.n) * 100))

function terminar() {
  callar()
  anterior = progreso.ejercicios[props.gen.id]?.mejor ?? 0
  anotarRonda(props.gen.id + (nivelActual.value ? ':' + nivelActual.value : ''), aciertos.value, props.n, props.leccion)
  anotarRonda(props.gen.id, aciertos.value, props.n)
  terminada.value = true
  emit('fin', { aciertos: aciertos.value, n: props.n, pct: pct.value })
}

function repetir() {
  marcas.value = []
  racha.value = 0
  mejorRacha.value = 0
  terminada.value = false
  nueva()
}

const veredicto = computed(() => {
  if (pct.value >= 90) return { titulo: 'Dominado', texto: 'Lo tienes muy seguro. Si hay un nivel más, es el momento de subir.' }
  if (pct.value >= 70) return { titulo: 'Bien encaminado', texto: 'La idea está; una ronda más y se asienta.' }
  if (pct.value >= 40) return { titulo: 'A medio camino', texto: 'Repasa la explicación de los fallos y vuelve a intentarlo.' }
  return { titulo: 'Toca repasar', texto: 'Vuelve a la lección: con la teoría fresca saldrá mucho mejor.' }
})

const indiceNivel = computed(() => (props.gen.niveles ?? []).findIndex((x) => x.id === nivelActual.value))
const nivelSiguiente = computed(() => props.gen.niveles?.[indiceNivel.value + 1] ?? null)

function tecla(e) {
  if (e.key === 'Enter' && respondida.value && !terminada.value && !e.target.closest('button')) { e.preventDefault(); siguiente() }
}
onMounted(() => { nueva(); window.addEventListener('keydown', tecla) })
onBeforeUnmount(() => { window.removeEventListener('keydown', tecla); callar() })
defineExpose({ repetir })
</script>

<template>
  <section class="ronda" :class="{ 'ronda--compacta': compacta }">
    <div class="ronda__cabecera">
      <ol class="ronda__marcas" :aria-label="`Pregunta ${Math.min(marcas.length + 1, n)} de ${n}`">
        <li v-for="i in n" :key="i" :class="{ bien: marcas[i - 1] === true, mal: marcas[i - 1] === false, ahora: i === marcas.length + 1 && !terminada }" />
      </ol>
      <p class="ronda__cuenta">
        <span v-if="!terminada">{{ Math.min(marcas.length + (respondida ? 0 : 1), n) }} de {{ n }}</span>
        <span v-if="racha >= 3 && !terminada" class="ronda__racha">racha de {{ racha }}</span>
      </p>
    </div>

    <template v-if="!terminada && actual">
      <Pregunta :key="numero" :pregunta="actual" @respondida="alResponder" />
      <div v-if="respondida" class="ronda__pie">
        <button ref="siguienteBoton" type="button" class="boton" @click="siguiente">
          <span>{{ marcas.length >= n ? 'Ver el resultado' : 'Siguiente' }}</span><Icono n="flecha" />
        </button>
        <span class="nota-menor">o pulsa Intro</span>
      </div>
    </template>

    <div v-if="terminada" class="resultado" role="status">
      <p class="resultado__cifra"><strong>{{ aciertos }}</strong><span>de {{ n }}</span></p>
      <div>
        <h3 class="titulo-m">{{ veredicto.titulo }}</h3>
        <p>{{ veredicto.texto }}</p>
        <p v-if="mejorRacha >= 3" class="nota-menor">Mejor racha de la ronda: {{ mejorRacha }} seguidas.</p>
        <div class="resultado__acciones">
          <button type="button" class="boton" @click="repetir"><Icono n="repetir" /><span>Otra ronda</span></button>
          <button v-if="nivelSiguiente && pct >= 80" type="button" class="boton claro" @click="emit('nivel', nivelSiguiente.id)">
            <span>Subir a «{{ nivelSiguiente.nombre }}»</span><Icono n="flecha" />
          </button>
          <button type="button" class="enlace-sub" @click="emit('salir')">Terminar</button>
        </div>
      </div>
    </div>
  </section>
</template>

<style>
.ronda__cabecera { display: flex; align-items: center; gap: 1rem; margin-bottom: 1.4rem; }
.ronda__marcas { flex: 1; display: flex; gap: 4px; list-style: none; padding: 0; margin: 0; max-width: 22rem; }
.ronda__marcas li { flex: 1; height: 5px; background: var(--linea); border-radius: 1px; transition: background 0.25s; }
.ronda__marcas li.bien { background: var(--bien); }
.ronda__marcas li.mal { background: var(--mal); }
.ronda__marcas li.ahora { background: var(--oro); }
.ronda__cuenta { display: flex; gap: 0.9rem; margin: 0; font-size: 0.92rem; color: var(--suave); white-space: nowrap; }
.ronda__racha { font-family: var(--serif); font-style: italic; font-size: 1.05rem; color: var(--acento); }
.ronda__pie { display: flex; align-items: center; gap: 1rem; margin-top: 1.2rem; }

</style>
