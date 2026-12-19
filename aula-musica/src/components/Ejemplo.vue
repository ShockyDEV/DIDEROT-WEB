<script setup>
// Un ejemplo de armonía: se escribe el cifrado y el motor lo realiza a cuatro
// voces. Así cada ejemplo de las lecciones está bien conducido y suena.
//   prog: 'i viio65 | i6 iiø65 | V7 i'   (las barras separan compases)
import { ref, shallowRef, onMounted, onBeforeUnmount, computed } from 'vue'
import Partitura from './Partitura.vue'
import { realizar } from '@/music/satb.js'
import { satbAbc } from '@/music/abc.js'
import { notas as leerNotas } from '@/music/pitch.js'
import { TEMPO_VOCES } from '@/music/tempos.js'
import { construirProgresion } from '@/music/progresion.js'
import { alAcercarse } from '@/aparecer.js'

const props = defineProps({
  tono: { type: String, required: true },
  prog: { type: String, required: true },
  compas: { type: String, default: '4/4' },
  pie: { type: String, default: '' },
  inicio: { type: String, default: null },
  final: { type: String, default: null },
  soprano: { type: String, default: null },
  tempo: { type: Number, default: TEMPO_VOCES },
  sinCifrado: { type: Boolean, default: false },
  timbre: { type: String, default: 'piano' },
})

const caja = ref(null)
const abc = shallowRef('')
const fallo = ref('')
let soltar = null

function calcular() {
  try {
    const { acordes, marcas, duraciones } = construirProgresion(props.tono, props.prog, props.compas)
    const r = realizar(props.tono, acordes, { inicio: props.inicio, final: props.final, soprano: props.soprano ? leerNotas(props.soprano) : null })
    abc.value = satbAbc({ t: props.tono, compas: props.compas, voces: r.voces, duraciones, marcas: props.sinCifrado ? null : marcas, tempo: props.tempo })
  } catch (e) { fallo.value = e.message }
}
onMounted(() => { soltar = alAcercarse(caja.value, calcular) })
onBeforeUnmount(() => soltar?.())
</script>

<template>
  <div ref="caja" class="ejemplo">
    <Partitura v-if="abc" :abc="abc" :pie="pie" :timbre="timbre" :ancho-maximo="700" ajustar :compases-por-linea="5" :ancho-compas="125" descripcion="Ejemplo a cuatro voces" />
    <p v-else-if="fallo" class="nota-menor">No se ha podido componer este ejemplo ({{ fallo }}).</p>
    <div v-else class="ejemplo__espera" aria-hidden="true" />
  </div>
</template>

<style>
.ejemplo__espera { height: 15rem; margin: 1.6rem 0; border: 1px solid var(--linea); border-radius: var(--radio); background: var(--hoja); }
</style>
