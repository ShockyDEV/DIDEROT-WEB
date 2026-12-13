<script setup>
// The mark of the web: a point and the sound leaving it, which is also a
// point on a map and the contour lines around it. Provisional, like the name:
// the project has no logo yet.
defineProps({ size: { type: Number, default: 30 } })
</script>

<template>
  <svg class="cs-brandmark" :width="size" :height="size" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true" focusable="false">
    <path d="M5.6 21.4a11.6 11.6 0 1 1 20.9-1.6" opacity="0.42" />
    <path d="M10 19.2a6.8 6.8 0 1 1 12.3-.9" />
    <circle cx="16" cy="16" r="3.2" fill="var(--section)" stroke="none" />
  </svg>
</template>

<style>
.cs-brandmark { display: block; flex-shrink: 0; }
.cs-brandmark circle { transition: fill 0.5s var(--ease); }
</style>
