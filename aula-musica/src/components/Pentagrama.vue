<script setup>
// Un pentagrama en el que se escribe: cada pulsación pone (o quita) una nota
// en esa línea o espacio. Los botones de alteración cambian la última nota
// tocada. También se maneja con el teclado: flechas para mover el cursor,
// Intro para poner la nota y las teclas B, N y S para bemol, becuadro y sostenido.
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import abcjs from 'abcjs'
import { lineaAbc } from '@/music/abc.js'
import { tono as leerTono, alteracionesArmadura } from '@/music/keys.js'
import { midi, nombre, diatonica, igual } from '@/music/pitch.js'
import { tocarNota, contexto } from '@/music/audio.js'

const props = defineProps({
  modelValue: { type: Array, default: () => [] },
  clave: { type: String, default: 'sol' },
  tono: { type: [String, Object], default: 'C' },
  fijas: { type: Array, default: () => [] },
  maximo: { type: Number, default: 4 },
  bloqueado: { type: Boolean, default: false },
  solucion: { type: Array, default: null },
})
const emit = defineEmits(['update:modelValue'])

const lienzo = ref(null)
const caja = ref(null)
const cursor = ref(4) // posición diatónica contada desde la primera línea
const ultima = ref(null)
const fantasma = ref(null)
const aviso = ref('')
let geometria = null

// La primera línea del pentagrama: Mi4 en clave de sol, Sol2 en clave de fa.
const BASE = { sol: 4 * 7 + 2, fa: 2 * 7 + 4 }
const armadura = computed(() => {
  const m = {}
  for (const p of alteracionesArmadura(leerTono(props.tono))) m[p.step] = p.alt
  return m
})

function notaEn(pos, alt = null) {
  const d = BASE[props.clave] + pos
  const step = ((d % 7) + 7) % 7
  return { step, oct: Math.floor(d / 7), alt: alt ?? armadura.value[step] ?? 0 }
}
const posDe = (p) => diatonica(p) - BASE[props.clave]

function pintar() {
  if (!lienzo.value) return
  const propias = [...props.fijas, ...props.modelValue]
  const elementos = [{ n: propias.length ? propias : null, d: 4 }]
  if (props.solucion) elementos.push({ n: [...props.fijas, ...props.solucion], d: 4, sobre: 't:solución' })
  const abc = lineaAbc({ t: props.tono, clave: props.clave, elementos, sinCompas: true })
    .replace(/"\^~t:solución"/, '"^solución"')
    .replace(/\bz4\b/, 'x4')
  abcjs.renderAbc(lienzo.value, abc, { add_classes: true, staffwidth: 292, paddingtop: 26, paddingbottom: 26, paddingleft: 4, paddingright: 4, scale: 1.25, selectTypes: [] })
  const svg = lienzo.value.querySelector('svg')
  if (!svg) return
  svg.setAttribute('aria-hidden', 'true')
  const marco = lienzo.value.getBoundingClientRect()
  const lineas = [...lienzo.value.querySelectorAll('.abcjs-staff')].map((n) => n.getBoundingClientRect()).filter((r) => r.width > 40)
  if (!lineas.length) return
  const arriba = Math.min(...lineas.map((r) => r.top)) - marco.top
  const abajo = Math.max(...lineas.map((r) => r.bottom)) - marco.top
  const nota = lienzo.value.querySelector('.abcjs-note')
  const x = nota ? nota.getBoundingClientRect().left - marco.left + nota.getBoundingClientRect().width / 2 : Math.min(...lineas.map((r) => r.left)) - marco.left + 150
  geometria = { arriba, abajo, medio: (abajo - arriba) / 8, x }
}

const posDesdeY = (y) => Math.max(-7, Math.min(15, Math.round((geometria.abajo - y) / geometria.medio)))

function alternar(pos) {
  if (props.bloqueado) return
  const lista = [...props.modelValue]
  const i = lista.findIndex((p) => posDe(p) === pos)
  if (i >= 0) {
    lista.splice(i, 1)
    ultima.value = null
    aviso.value = 'Nota quitada'
  } else {
    if (lista.length >= props.maximo) lista.shift()
    const p = notaEn(pos)
    lista.push(p)
    ultima.value = pos
    aviso.value = nombre(p, { octava: true })
    try { contexto(); tocarNota(midi(p), 0, 0.7) } catch { /* sin sonido */ }
  }
  emit('update:modelValue', lista)
}

function alterar(alt) {
  if (props.bloqueado || ultima.value === null) return
  const lista = props.modelValue.map((p) => (posDe(p) === ultima.value ? { ...p, alt } : p))
  const p = lista.find((x) => posDe(x) === ultima.value)
  if (p) { aviso.value = nombre(p, { octava: true }); try { tocarNota(midi(p), 0, 0.7) } catch { /* sin sonido */ } }
  emit('update:modelValue', lista)
}

function alPulsar(e) {
  if (!geometria || props.bloqueado) return
  const r = lienzo.value.getBoundingClientRect()
  alternar(posDesdeY(e.clientY - r.top))
}
function alMover(e) {
  if (!geometria || props.bloqueado) { fantasma.value = null; return }
  const r = lienzo.value.getBoundingClientRect()
  const pos = posDesdeY(e.clientY - r.top)
  fantasma.value = { top: geometria.abajo - pos * geometria.medio, left: geometria.x, pos }
}
function alTeclear(e) {
  if (props.bloqueado) return
  if (e.key === 'ArrowUp') { cursor.value = Math.min(15, cursor.value + 1); e.preventDefault() }
  else if (e.key === 'ArrowDown') { cursor.value = Math.max(-7, cursor.value - 1); e.preventDefault() }
  else if (e.key === 'Enter' || e.key === ' ') { alternar(cursor.value); e.preventDefault(); return }
  else if (e.key === 's' || e.key === 'S' || e.key === '+') { alterar(1); return }
  else if (e.key === 'b' || e.key === 'B' || e.key === '-') { alterar(-1); return }
  else if (e.key === 'n' || e.key === 'N') { alterar(0); return }
  else return
  aviso.value = 'Cursor en ' + nombre(notaEn(cursor.value), { octava: true })
  if (geometria) fantasma.value = { top: geometria.abajo - cursor.value * geometria.medio, left: geometria.x, pos: cursor.value }
}

const altUltima = computed(() => props.modelValue.find((p) => posDe(p) === ultima.value)?.alt ?? null)

onMounted(() => nextTick(pintar))
watch(() => [props.modelValue, props.solucion, props.tono, props.clave, props.fijas], () => nextTick(pintar), { deep: true })
</script>

<template>
  <div ref="caja" class="pentagrama" :class="{ 'pentagrama--bloqueado': bloqueado }">
    <div
      class="pentagrama__papel" :tabindex="bloqueado ? -1 : 0" role="application"
      aria-label="Pentagrama para escribir notas. Flechas arriba y abajo para mover el cursor, Intro para poner o quitar la nota."
      @keydown="alTeclear" @mouseleave="fantasma = null" @blur="fantasma = null"
    >
      <div ref="lienzo" class="pentagrama__svg" @click="alPulsar" @mousemove="alMover" />
      <span v-if="fantasma && !bloqueado" class="pentagrama__fantasma" :style="{ top: fantasma.top + 'px', left: fantasma.left + 'px' }" aria-hidden="true" />
    </div>
    <div v-if="!bloqueado" class="pentagrama__mandos">
      <span class="nota-menor">Alteración de la última nota</span>
      <span class="pentagrama__alteraciones" role="group" aria-label="Alteración">
        <button type="button" :aria-pressed="altUltima === -1" :disabled="ultima === null" title="Bemol (tecla B)" @click="alterar(-1)">♭</button>
        <button type="button" :aria-pressed="altUltima === 0" :disabled="ultima === null" title="Becuadro (tecla N)" @click="alterar(0)">♮</button>
        <button type="button" :aria-pressed="altUltima === 1" :disabled="ultima === null" title="Sostenido (tecla S)" @click="alterar(1)">♯</button>
      </span>
    </div>
    <span class="solo-lector" aria-live="polite">{{ aviso }}</span>
  </div>
</template>

<style>
.pentagrama { display: inline-grid; gap: 0.6rem; }
.pentagrama__papel { position: relative; background: var(--hoja); border: 1px solid var(--linea-fuerte); border-radius: var(--radio); color: var(--tinta); cursor: crosshair; overflow: hidden; }
.pentagrama--bloqueado .pentagrama__papel { cursor: default; }
.pentagrama__svg svg { display: block; }
.pentagrama__fantasma { position: absolute; width: 17px; height: 12px; margin: -6px 0 0 -8.5px; border-radius: 50%; background: color-mix(in srgb, var(--oro) 55%, transparent); transform: rotate(-18deg); pointer-events: none; }
.pentagrama__mandos { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem 0.8rem; }
.pentagrama__alteraciones { display: inline-flex; border: 1px solid var(--linea-fuerte); border-radius: var(--radio); overflow: hidden; }
.pentagrama__alteraciones button { width: 2.6rem; height: 2.3rem; border: 0; border-right: 1px solid var(--linea-fuerte); background: var(--hoja); color: var(--tinta); font-size: 1.25rem; line-height: 1; cursor: pointer; }
.pentagrama__alteraciones button:last-child { border-right: 0; }
.pentagrama__alteraciones button[aria-pressed='true'] { background: var(--marca); color: var(--sobre-marca); }
.pentagrama__alteraciones button:disabled { color: var(--linea-fuerte); cursor: not-allowed; }
</style>
