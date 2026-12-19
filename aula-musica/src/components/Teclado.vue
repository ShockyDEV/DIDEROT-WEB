<script setup>
// Un teclado de piano que suena. Sirve para ver semitonos, intervalos y
// acordes: las notas marcadas se pintan y pueden llevar etiqueta.
import { computed, ref } from 'vue'
import { tocarNota, contexto } from '@/music/audio.js'
import { nota as leerNota, midi as aMidi, NOMBRES } from '@/music/pitch.js'

const props = defineProps({
  desde: { type: Number, default: 60 },      // MIDI de la primera tecla (un Do)
  octavas: { type: Number, default: 2 },
  marcadas: { type: [Array, String], default: () => [] }, // notas («C4 E4 G4») o MIDI
  etiquetas: { type: Object, default: () => ({}) },       // { midi: 'texto' }
  nombres: { type: Boolean, default: false },
  pie: { type: String, default: '' },
})
const emit = defineEmits(['tecla'])

const BLANCAS = [0, 2, 4, 5, 7, 9, 11]
const NEGRAS = [[1, 0], [3, 1], [6, 3], [8, 4], [10, 5]] // semitono y tecla blanca a su izquierda
const W = 30, H = 118

const teclas = computed(() => {
  const blancas = [], negras = []
  for (let o = 0; o < props.octavas; o++) {
    BLANCAS.forEach((s, i) => blancas.push({ m: props.desde + o * 12 + s, x: (o * 7 + i) * W, nombre: NOMBRES[i] }))
    NEGRAS.forEach(([s, i]) => negras.push({ m: props.desde + o * 12 + s, x: (o * 7 + i) * W + W * 0.68 }))
  }
  blancas.push({ m: props.desde + props.octavas * 12, x: props.octavas * 7 * W, nombre: 'Do' })
  return { blancas, negras, ancho: (props.octavas * 7 + 1) * W }
})
const marcadas = computed(() => new Set((typeof props.marcadas === 'string' ? props.marcadas.trim().split(/\s+/).filter(Boolean).map((s) => aMidi(leerNota(s))) : props.marcadas)))
const pulsada = ref(null)

function tocar(m) {
  try { contexto(); tocarNota(m, 0, 0.8) } catch { /* sin sonido */ }
  pulsada.value = m
  setTimeout(() => { if (pulsada.value === m) pulsada.value = null }, 260)
  emit('tecla', m)
}
</script>

<template>
  <figure class="teclado">
    <div class="teclado__desliza">
      <svg :viewBox="`-2 -2 ${teclas.ancho + 4} ${H + 26}`" :style="{ maxWidth: teclas.ancho * 1.25 + 'px' }" role="group" aria-label="Teclado de piano">
        <g v-for="t in teclas.blancas" :key="t.m">
          <rect class="teclado__blanca" :class="{ marcada: marcadas.has(t.m), pulsada: pulsada === t.m }" :x="t.x" y="0" :width="W" :height="H" rx="2" tabindex="0" role="button" :aria-label="t.nombre" @click="tocar(t.m)" @keydown.enter.prevent="tocar(t.m)" @keydown.space.prevent="tocar(t.m)" />
          <text v-if="nombres" class="teclado__nombre" :x="t.x + W / 2" :y="H - 9" text-anchor="middle">{{ t.nombre }}</text>
          <text v-if="etiquetas[t.m]" class="teclado__etiqueta" :x="t.x + W / 2" :y="H + 17" text-anchor="middle">{{ etiquetas[t.m] }}</text>
        </g>
        <g v-for="t in teclas.negras" :key="t.m">
          <rect class="teclado__negra" :class="{ marcada: marcadas.has(t.m), pulsada: pulsada === t.m }" :x="t.x" y="0" :width="W * 0.64" :height="H * 0.6" rx="1.5" tabindex="0" role="button" aria-label="Tecla negra" @click="tocar(t.m)" @keydown.enter.prevent="tocar(t.m)" @keydown.space.prevent="tocar(t.m)" />
          <text v-if="etiquetas[t.m]" class="teclado__etiqueta" :x="t.x + W * 0.32" :y="H + 17" text-anchor="middle">{{ etiquetas[t.m] }}</text>
        </g>
      </svg>
    </div>
    <figcaption v-if="pie" class="teclado__pie" v-html="pie" />
  </figure>
</template>

<style>
.teclado { margin: 1.6rem 0; }
.teclado__desliza { overflow-x: auto; }
.teclado svg { display: block; width: 100%; min-width: 320px; }
.teclado__blanca { fill: var(--hoja); stroke: var(--linea-fuerte); stroke-width: 1.2; cursor: pointer; transition: fill 0.12s; }
.teclado__negra { fill: var(--tinta); stroke: var(--tinta); cursor: pointer; transition: fill 0.12s; }
:root[data-theme='dark'] .teclado__blanca { fill: #e9e6f8; stroke: #0f0d22; }
:root[data-theme='dark'] .teclado__negra { fill: #14122e; stroke: #14122e; }
.teclado__blanca:hover { fill: var(--tinte); }
.teclado__blanca.marcada, .teclado__negra.marcada { fill: var(--oro); }
.teclado__blanca.pulsada, .teclado__negra.pulsada { fill: var(--a-lenguaje); }
.teclado__blanca:focus-visible, .teclado__negra:focus-visible { outline: none; stroke: var(--oro); stroke-width: 2.5; }
.teclado__nombre { font-size: 9.5px; fill: var(--suave); pointer-events: none; font-family: var(--sans); }
:root[data-theme='dark'] .teclado__nombre { fill: #4d4973; }
.teclado__etiqueta { font-size: 11px; font-weight: 600; fill: var(--acento); font-family: var(--sans); }
.teclado__pie { margin-top: 0.5rem; font-size: 0.95rem; color: var(--suave); }
</style>
