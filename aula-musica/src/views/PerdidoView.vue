<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="seccion estrecho">
    <p class="antetitulo">página no encontrada</p>
    <h1 class="titulo-l">Esta página <em>no suena</em></h1>
    <p class="entrada" style="margin-top: 1rem">La dirección no corresponde a ninguna página de la web. Puede que el enlace esté mal escrito.</p>
    <p><RouterLink class="boton" to="/">Volver al inicio</RouterLink></p>
  </section>
</template>
