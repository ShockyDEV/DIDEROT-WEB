<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

// A number that counts up from zero the first time it scrolls into view.
const props = defineProps({
  value: { type: Number, required: true },
  duration: { type: Number, default: 1400 },
})

const el = ref(null)
const shown = ref(props.value)
let observer = null
let state = 'idle' // idle (no animation) | waiting (not seen yet) | running | done
let frame = 0

const format = (n) => Math.round(n).toLocaleString('es-ES')

function run() {
  state = 'running'
  const t0 = performance.now()
  const tick = (now) => {
    const k = Math.min(1, (now - t0) / props.duration)
    shown.value = props.value * (1 - Math.pow(1 - k, 3))
    if (k < 1) frame = requestAnimationFrame(tick)
    else state = 'done'
  }
  frame = requestAnimationFrame(tick)
}

onMounted(() => {
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (reduced || typeof IntersectionObserver === 'undefined') return
  state = 'waiting'
  shown.value = 0
  observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      observer.disconnect()
      run()
    }
  })
  observer.observe(el.value)
})

// the number may arrive after the page opens (it comes from the API)
watch(() => props.value, (v) => {
  if (state === 'idle' || state === 'done') shown.value = v
})

onBeforeUnmount(() => {
  observer?.disconnect()
  cancelAnimationFrame(frame)
})
</script>

<template>
  <span ref="el" class="count-up" :aria-label="format(value)"><span aria-hidden="true">{{ format(shown) }}</span></span>
</template>

<style scoped>
.count-up { font-variant-numeric: tabular-nums; }
</style>
