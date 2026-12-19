<script setup>
// Un cifrado compuesto como en los tratados: el grado, el signo de calidad en
// voladita y las cifras de la inversión apiladas (6 sobre 4, 6 sobre 5…).
import { computed } from 'vue'
import { partesCifrado, textoCifrado } from '@/music/chords.js'

const props = defineProps({ sym: { type: String, required: true } })
const p = computed(() => {
  try { return partesCifrado(props.sym) } catch { return null }
})
</script>

<template>
  <span v-if="p" class="cifra" :aria-label="textoCifrado(sym)" role="img">
    <span aria-hidden="true" class="cifra__cuerpo">
      <span v-if="p.pre" class="cifra__pre">{{ p.pre }}</span>{{ p.num }}<sup v-if="p.signo" class="cifra__signo">{{ p.signo }}</sup>
      <span v-if="p.cifras.length" class="cifra__pila" :class="{ una: p.cifras.length === 1 }"><span v-for="c in p.cifras" :key="c">{{ c }}</span></span>
      <span v-if="p.destino" class="cifra__destino">/{{ p.destino }}</span>
    </span>
  </span>
  <span v-else class="cifra">{{ sym }}</span>
</template>

<style>
.cifra { display: inline-flex; align-items: center; font-family: var(--serif); font-size: 1.32em; line-height: 1; color: var(--tinta); white-space: nowrap; font-variant-numeric: lining-nums; }
.cifra__cuerpo { display: inline-flex; align-items: center; }
.cifra__pre { font-family: var(--sans); font-size: 0.72em; margin-right: 0.04em; }
.cifra__signo { font-family: var(--sans); font-size: 0.56em; line-height: 1; align-self: flex-start; margin-left: 0.04em; }
.cifra__pila { display: inline-flex; flex-direction: column; margin-left: 0.1em; font-family: var(--sans); font-size: 0.5em; font-weight: 600; line-height: 1.02; text-align: left; }
.cifra__pila.una { align-self: flex-start; font-size: 0.56em; }
.cifra__destino { margin-left: 0.04em; }
</style>
