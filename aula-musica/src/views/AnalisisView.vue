<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import Icono from '@/components/Icono.vue'
import { PIEZAS, NIVELES } from '@/content/analisis/index.js'
import { nombreTono } from '@/music/keys.js'
import { progreso } from '@/store/progreso.js'

const grupos = computed(() => [1, 2, 3].map((n) => ({ n, nombre: NIVELES[n], piezas: PIEZAS.filter((p) => p.nivel === n) })).filter((g) => g.piezas.length))
const QUE = {
  1: 'Pocos acordes, frases claras. Para empezar a cifrar.',
  2: 'Inversiones, secuencias y períodos. Todo diatónico.',
  3: 'Dominantes secundarias, modulación y acordes cromáticos.',
}
</script>

<template>
  <section class="cabeza-pagina">
    <div class="contenedor">
      <p class="antetitulo">análisis</p>
      <h1 class="titulo-l">Piezas con <em>huecos</em> por rellenar</h1>
      <p class="entrada">{{ PIEZAS.length }} partituras para analizar compás a compás: pon el cifrado de cada acorde, nombra las cadencias y reconoce las frases. Puedes oír cada acorde por separado y, al terminar, leer el análisis comentado.</p>
      <p><RouterLink class="enlace-sub" to="/leccion/como-analizar-una-pieza">Cómo se analiza una pieza, paso a paso</RouterLink></p>
    </div>
  </section>

  <section v-for="g in grupos" :key="g.n" class="nivel-piezas">
    <div class="contenedor nivel-piezas__rejilla">
      <header>
        <h2 class="titulo-m">{{ g.nombre }}</h2>
        <p>{{ QUE[g.n] }}</p>
      </header>
      <ul class="piezas">
        <li v-for="p in g.piezas" :key="p.id" v-aparece>
          <RouterLink :to="`/analisis/${p.id}`" class="pieza-fila">
            <span class="pieza-fila__cuerpo">
              <strong>{{ p.titulo }}</strong>
              <span>{{ p.autor }}</span>
            </span>
            <span class="pieza-fila__dato">{{ nombreTono(p.tono) }}, {{ p.compas }}</span>
            <span class="pieza-fila__lado">
              <span v-if="progreso.analisis[p.id]" class="estado" :class="progreso.analisis[p.id].mejor >= 80 ? 'bien' : 'regular'">{{ progreso.analisis[p.id].mejor }} %</span>
              <Icono n="flecha" />
            </span>
          </RouterLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<style>
.nivel-piezas { padding: clamp(2.2rem, 5vw, 3.6rem) 0; border-bottom: 1px solid var(--linea); }
.nivel-piezas__rejilla { display: grid; grid-template-columns: minmax(13rem, 17rem) minmax(0, 1fr); gap: clamp(1.5rem, 5vw, 4.5rem); align-items: start; }
.nivel-piezas header h2 { padding-top: 0.9rem; border-top: 3px solid var(--a-analisis); }
.nivel-piezas header p { margin: 0.7rem 0 0; }
.piezas { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--linea); }
.pieza-fila { display: grid; grid-template-columns: minmax(0, 1fr) 11rem 6.5rem; gap: 0.3rem 1.4rem; align-items: center; padding: 1.1rem 0; border-bottom: 1px solid var(--linea); color: var(--texto); text-decoration: none; }
.pieza-fila__cuerpo { display: grid; }
.pieza-fila__cuerpo strong { font-family: var(--serif); font-weight: 400; font-size: 1.5rem; line-height: 1.15; color: var(--tinta); }
.pieza-fila__cuerpo span, .pieza-fila__dato { font-size: 0.95rem; color: var(--suave); }
.pieza-fila__lado { display: inline-flex; align-items: center; justify-content: flex-end; gap: 0.8rem; }
.pieza-fila__lado svg { width: 1.05rem; height: 1.05rem; color: var(--suave); transition: transform 0.2s var(--suavizado); }
.pieza-fila:hover strong { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 0.18em; }
.pieza-fila:hover svg { transform: translateX(4px); color: var(--a-analisis); }
@media (max-width: 820px) {
  .nivel-piezas__rejilla { grid-template-columns: minmax(0, 1fr); }
  .pieza-fila { grid-template-columns: minmax(0, 1fr) auto; }
  .pieza-fila__dato { grid-row: 2; }
  .pieza-fila__lado { grid-row: 1 / 3; grid-column: 2; }
}
</style>
