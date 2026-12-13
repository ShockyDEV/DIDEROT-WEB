<script setup>
// While the web holds sample data it says so on every page, above everything
// else: nobody should take a stand-in for a piece of the songbook.
</script>

<template>
  <p class="notice">
    <span class="cs-mono notice__tag">Versión de trabajo</span>
    <span>Las piezas, los textos y la ruta que ves son de ejemplo.</span>
    <router-link :to="{ name: 'project', hash: '#pendiente' }">Qué falta por decidir</router-link>
  </p>
</template>

<style scoped>
.notice { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 4px 12px; padding: 7px var(--gutter); background: var(--stone-tint); border-bottom: 1px solid var(--line); font-size: 14px; line-height: 1.35; text-align: center; }
.notice__tag { padding: 2px 8px; border-radius: 999px; background: var(--ink); color: var(--paper); font-size: 11px; }
.notice a { color: var(--ink); text-underline-offset: 3px; }
</style>
