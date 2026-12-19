<script setup>
import { RouterLink } from 'vue-router'
import Icono from '@/components/Icono.vue'
import { EPOCAS, anio } from '@/content/historia/index.js'
import { progreso } from '@/store/progreso.js'
</script>

<template>
  <section class="cabeza-pagina">
    <div class="contenedor">
      <p class="antetitulo">historia de la música</p>
      <h1 class="titulo-l">Cómo ha cambiado <em>lo que suena</em></h1>
      <p class="entrada">{{ EPOCAS.length }} capítulos: el mundo en que nació cada música, sus rasgos, sus géneros y sus compositores, qué pasaba en España y qué escuchar para reconocerla. Cada uno termina con unas preguntas de repaso.</p>
    </div>
  </section>
  <div class="contenedor">
    <ol class="epocas">
      <li v-for="e in EPOCAS" :key="e.id" v-aparece>
        <RouterLink :to="`/historia/${e.id}`">
          <span class="epocas__fechas">{{ anio(e.desde) }}<br />{{ anio(e.hasta) }}</span>
          <span class="epocas__cuerpo">
            <strong>{{ e.nombre }}</strong>
            <span class="epocas__lema">{{ e.lema }}</span>
            <span class="nota-menor">{{ e.compositores.slice(0, 4).map((c) => c.nombre).join(', ') }}</span>
          </span>
          <span class="epocas__lado">
            <span v-if="progreso.historia[e.id]" class="estado" :class="progreso.historia[e.id].test >= 70 ? 'bien' : 'regular'">repaso, {{ progreso.historia[e.id].test }} %</span>
            <Icono n="flecha" />
          </span>
        </RouterLink>
      </li>
    </ol>
  </div>
</template>

<style>
.epocas { list-style: none; margin: 0; padding: 1.5rem 0 0; }
.epocas li { position: relative; padding-left: 1.6rem; border-left: 1px solid var(--linea-fuerte); margin-left: 5px; }
.epocas li::before { content: ''; position: absolute; left: -6px; top: 2.05rem; width: 11px; height: 11px; background: var(--a-historia); border-radius: 50% 12% 50% 50%; }
.epocas a { display: grid; grid-template-columns: 6.5rem minmax(0, 1fr) auto; gap: 0.4rem 1.6rem; padding: 1.5rem 0; border-bottom: 1px solid var(--linea); text-decoration: none; color: var(--texto); align-items: start; }
.epocas__fechas { font-family: var(--serif); font-style: italic; font-size: 1.25rem; line-height: 1.25; color: var(--a-historia); padding-top: 0.15rem; }
.epocas__cuerpo { display: grid; gap: 0.2rem; }
.epocas__cuerpo strong { font-family: var(--serif); font-weight: 400; font-size: clamp(1.6rem, 2.6vw, 2.05rem); line-height: 1.1; color: var(--tinta); }
.epocas a:hover strong { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }
.epocas__lado { display: inline-flex; align-items: center; gap: 0.8rem; padding-top: 0.6rem; }
.epocas__lado svg { color: var(--suave); transition: transform 0.2s var(--suavizado); }
.epocas a:hover .epocas__lado svg { transform: translateX(4px); color: var(--a-historia); }
@media (max-width: 720px) { .epocas a { grid-template-columns: minmax(0, 1fr); } .epocas__fechas br { display: none; } .epocas__fechas { display: flex; gap: 0.5rem; } .epocas__lado { padding: 0; } .epocas__lado svg { display: none; } }
</style>
