<script setup>
import { computed } from 'vue'
import { hill } from '@/utils/contours'

// A piece of relief: one or more hills of contour lines (utils/contours.js).
// It takes the colour of the text around it and fills its box, cropping what
// does not fit. Every `indexEvery` lines one is drawn heavier, as the index
// contours of a topographic map.
const props = defineProps({
  hills: { type: Array, required: true },
  width: { type: Number, default: 600 },
  height: { type: Number, default: 400 },
  indexEvery: { type: Number, default: 4 },
})

const lines = computed(() => props.hills.flatMap((h) => hill(h).map((d, i) => ({ d, index: (i + 1) % props.indexEvery === 0 }))))
</script>

<template>
  <svg class="cs-contours" :viewBox="`0 0 ${width} ${height}`" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <path v-for="(line, i) in lines" :key="i" :d="line.d" :class="{ 'is-index': line.index }" />
  </svg>
</template>

<style>
.cs-contours { display: block; width: 100%; height: 100%; }
.cs-contours path { fill: none; stroke: currentColor; stroke-width: 1; opacity: 0.45; vector-effect: non-scaling-stroke; }
.cs-contours path.is-index { stroke-width: 1.7; opacity: 0.85; }
</style>
