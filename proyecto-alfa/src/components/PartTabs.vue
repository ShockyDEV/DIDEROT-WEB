<script setup>
import { mdiAccountGroupOutline, mdiHumanMaleBoard } from '@mdi/js'
import AppIcon from './AppIcon.vue'

// The two faces of a learning situation: what the class does, and the whole
// of it for the teacher. It sits on the banner of both pages.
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
.parts { display: inline-flex; flex-wrap: wrap; gap: 4px; padding: 4px; border: 1.5px solid currentColor; border-radius: 999px; }
.parts__link { display: inline-flex; align-items: center; gap: 8px; padding: 9px 18px; border-radius: 999px; color: inherit; font-size: 15.5px; font-weight: 600; text-decoration: none; transition: background-color 0.2s var(--ease), color 0.2s var(--ease); }
.parts__link:hover { background: rgba(255, 255, 255, 0.16); }
.parts__link[aria-current='page'] { background: var(--on-section); color: var(--section); }
@media (max-width: 520px) {
  .parts { border-radius: 22px; }
  .parts__link { padding: 9px 14px; font-size: 14.5px; }
}
</style>
