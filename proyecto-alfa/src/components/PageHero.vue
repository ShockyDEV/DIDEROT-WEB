<script setup>
import { computed } from 'vue'
import ContourField from './ContourField.vue'
import WaveRule from './WaveRule.vue'

// The banner that opens each section, in its colour, with a piece of relief
// behind the title. `seed` changes the relief so that no two sections share it.
const props = defineProps({
  title: { type: String, default: '' },
  kicker: { type: String, default: '' },
  lead: { type: String, default: '' },
  seed: { type: Number, default: 7 },
  compact: { type: Boolean, default: false },
})

const hills = computed(() => [
  { cx: 640, cy: 150, rings: 13, r0: 16, step: 22, seed: props.seed, wobble: 0.22 },
  { cx: 300, cy: 330, rings: 7, r0: 20, step: 24, seed: props.seed + 11, wobble: 0.2, squash: 0.8 },
])
</script>

<template>
  <section class="hero" :class="{ 'hero--compact': compact }">
    <div class="hero__relief" aria-hidden="true"><ContourField :hills="hills" :width="900" :height="380" /></div>
    <div class="hero__inner">
      <nav v-if="$slots.breadcrumb" class="cs-label hero__crumbs" aria-label="Ruta de navegación"><slot name="breadcrumb" /></nav>
      <span v-if="kicker" class="cs-label hero__kicker">{{ kicker }}</span>
      <h1 class="cs-display hero__title"><slot name="title">{{ title }}</slot></h1>
      <WaveRule mode="draw" :width="168" :height="18" :seed="seed" :delay="300" />
      <p v-if="lead" class="cs-lead hero__lead">{{ lead }}</p>
      <div v-if="$slots.default" class="hero__extra"><slot /></div>
    </div>
  </section>
</template>

<style scoped>
.hero { position: relative; overflow: hidden; background: var(--section); color: var(--on-section); }
.hero__relief { position: absolute; inset: 0 0 0 38%; opacity: 0.3; animation: relief-in 1.4s var(--ease) both; }
@keyframes relief-in { from { opacity: 0; transform: scale(1.08); } to { opacity: 0.3; transform: none; } }
.hero__inner { position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: 18px; padding: 52px var(--gutter) 48px; }
.hero--compact .hero__inner { padding-block: 34px 34px; gap: 14px; }
.hero__crumbs { display: flex; flex-wrap: wrap; gap: 8px; }
.hero__crumbs :deep(a) { color: inherit; text-underline-offset: 3px; }
.hero__kicker { animation: cs-rise 0.6s var(--ease) 0.1s both; }
.hero__title { max-width: 14em; font-size: clamp(44px, 6.4vw, 96px); animation: cs-rise 0.7s var(--ease) 0.15s both; }
.hero--compact .hero__title { font-size: clamp(36px, 4.8vw, 68px); }
.hero__lead { animation: cs-rise 0.7s var(--ease) 0.3s both; }
.hero__extra { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; animation: cs-rise 0.7s var(--ease) 0.4s both; }
/* on paper backgrounds are not printed: the title would be paper on white */
@media print {
  .hero { background: none; color: var(--ink); }
  .hero__relief { display: none; }
  .hero__inner { padding: 0 var(--gutter) 12px; }
}
@media (max-width: 720px) {
  .hero__relief { inset: 0; opacity: 0.16; }
  @keyframes relief-in { from { opacity: 0; } to { opacity: 0.16; } }
}
</style>
