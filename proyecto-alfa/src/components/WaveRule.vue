<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { waveform } from '@/utils/contours'

// The rule under the titles: the bars of a recording.
//   mode="static"  always there
//   mode="draw"    the bars rise when it scrolls into view
//   mode="hover"   flat until an ancestor with class "cs-hover" is hovered
//                  or focused, or has the class "is-active"
const props = defineProps({
  width: { type: Number, default: 200 },
  height: { type: Number, default: 16 },
  color: { type: String, default: 'currentColor' },
  seed: { type: Number, default: 3 },
  mode: { type: String, default: 'static' },
  delay: { type: Number, default: 0 },
})

const GAP = 5
const root = ref(null)
const drawn = ref(false)
let observer = null

const bars = computed(() => waveform(Math.max(4, Math.floor(props.width / GAP)), props.seed).map((k, i) => {
  const h = Math.max(2.4, k * props.height)
  return { x: i * GAP + 1, y: (props.height - h) / 2, h }
}))

onMounted(() => {
  if (props.mode !== 'draw') return
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (reduced || typeof IntersectionObserver === 'undefined') {
    drawn.value = true
    return
  }
  observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      drawn.value = true
      observer.disconnect()
    }
  })
  observer.observe(root.value)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <svg ref="root" class="cs-wave" :class="[`cs-wave--${mode}`, { 'is-drawn': drawn }]" :width="width" :height="height" :viewBox="`0 0 ${width} ${height}`" :style="{ color, '--d': `${delay}ms` }" aria-hidden="true" focusable="false">
    <rect v-for="(bar, i) in bars" :key="i" :x="bar.x" :y="bar.y" width="2.4" :height="bar.h" rx="1.2" :style="{ '--i': i }" />
  </svg>
</template>

<style>
.cs-wave { display: block; max-width: 100%; overflow: visible; }
.cs-wave rect { fill: currentColor; transform-box: fill-box; transform-origin: center; }
.cs-wave--draw rect,
.cs-wave--hover rect {
  transform: scaleY(0.1);
  opacity: 0;
  transition: transform 0.5s var(--spring), opacity 0.25s var(--ease);
  transition-delay: calc(var(--i) * 10ms + var(--d, 0ms));
}
.cs-wave--draw.is-drawn rect,
.cs-hover:hover .cs-wave--hover rect,
.cs-hover:focus-visible .cs-wave--hover rect,
.is-active .cs-wave--hover rect { transform: none; opacity: 1; }
</style>
