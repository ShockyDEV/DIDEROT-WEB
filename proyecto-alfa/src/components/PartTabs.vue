<script setup>
import { mdiAccountGroupOutline, mdiHumanMaleBoard } from '@mdi/js'
import AppIcon from './AppIcon.vue'

// The two faces of a learning situation: what the class does, and the whole
// of it for the teacher. It sits on the banner of both pages: two tabs of
// text, with a line under the one that is open.
defineProps({
  id: { type: String, required: true },
})
</script>

<template>
  <nav class="parts cs-screen" aria-label="Las dos partes de la situación">
    <router-link :to="{ name: 'situation', params: { id } }" class="parts__link"><AppIcon :path="mdiAccountGroupOutline" :size="18" />Para el alumnado</router-link>
    <router-link :to="{ name: 'situation-teacher', params: { id } }" class="parts__link"><AppIcon :path="mdiHumanMaleBoard" :size="18" />Para el profesorado</router-link>
  </nav>
</template>

<style scoped>
.parts { display: inline-flex; flex-wrap: wrap; gap: 0 28px; border-bottom: 1.5px solid color-mix(in srgb, currentColor 35%, transparent); }
.parts__link { display: inline-flex; align-items: center; gap: 8px; margin-bottom: -1.5px; padding: 8px 0 10px; border-bottom: 3px solid transparent; color: inherit; font-size: 16px; font-weight: 500; text-decoration: none; opacity: 0.82; transition: opacity 0.2s var(--ease), border-color 0.2s var(--ease); }
.parts__link:hover { opacity: 1; }
.parts__link[aria-current='page'] { border-bottom-color: currentColor; font-weight: 700; opacity: 1; }
@media (max-width: 520px) {
  .parts { gap: 0 20px; }
  .parts__link { font-size: 15px; }
}
</style>
