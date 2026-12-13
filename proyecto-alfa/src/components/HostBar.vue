<script setup>
import { mdiArrowLeft } from '@mdi/js'
import AppIcon from './AppIcon.vue'
import { HOST } from '@/utils/host'

// The way back to the site this web belongs to. It sits above the header and
// scrolls away with the page: the header, which stays, is this web's own.
</script>

<template>
  <div class="host">
    <!-- A plain link: it leaves this web, so it is not one for the router -->
    <a :href="HOST.url" class="host__link"><AppIcon :path="mdiArrowLeft" :size="15" />Web del grupo {{ HOST.name }}</a>
  </div>
</template>

<style scoped>
.host { display: flex; padding: 0 var(--gutter); background: var(--soft); border-bottom: 1px solid var(--line); }
.host__link { display: inline-flex; align-items: center; gap: 7px; min-height: 32px; color: var(--muted); font-size: 13.5px; font-weight: 500; text-decoration: none; transition: color 0.2s var(--ease); }
.host__link :deep(svg) { transition: transform 0.25s var(--ease); }
.host__link:hover { color: var(--ink); text-decoration: underline; text-underline-offset: 4px; }
.host__link:hover :deep(svg) { transform: translateX(-3px); }

@media (prefers-reduced-motion: reduce) {
  .host__link :deep(svg) { transition: none; }
}
</style>
