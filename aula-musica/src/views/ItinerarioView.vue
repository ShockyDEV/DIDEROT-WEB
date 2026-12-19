<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import Icono from '@/components/Icono.vue'
import { CURSOS } from '@/content/itinerario/index.js'
import { AREAS } from '@/config.js'
import { progreso, leccionHecha } from '@/store/progreso.js'

const cursos = computed(() => CURSOS.map((c) => {
  const hechas = c.lecciones.filter((l) => leccionHecha(l.id)).length
  return { ...c, hechas, pct: c.lecciones.length ? Math.round((hechas / c.lecciones.length) * 100) : 0, minutos: c.lecciones.reduce((a, l) => a + (l.minutos ?? 0), 0) }
}))
const total = computed(() => CURSOS.reduce((a, c) => a + c.lecciones.length, 0))
const estado = (l) => (leccionHecha(l.id) ? 'hecha' : progreso.lecciones[l.id] ? 'empezada' : '')
</script>

<template>
  <section class="cabeza-pagina">
    <div class="contenedor">
      <p class="antetitulo">itinerario</p>
      <h1 class="titulo-l">De la primera nota a la <em>sexta aumentada</em></h1>
      <p class="entrada">{{ total }} lecciones en cuatro cursos encadenados. Cada una explica una idea, la enseña en partitura, la hace sonar y termina con ejercicios. Puedes seguir el orden o entrar por donde te haga falta.</p>
      <nav class="indice-cursos" aria-label="Cursos">
        <a v-for="c in cursos" :key="c.id" :href="`#/itinerario`" :style="{ '--c': AREAS[c.area].color }" @click.prevent="$refs[c.id][0].scrollIntoView({ behavior: 'smooth' })">
          <strong>{{ c.titulo }}</strong>
          <span>{{ c.nivel }}, {{ c.lecciones.length }} lecciones</span>
        </a>
      </nav>
    </div>
  </section>

  <section v-for="c in cursos" :key="c.id" :ref="c.id" class="curso" :style="{ '--c': AREAS[c.area].color }">
    <div class="contenedor curso__rejilla">
      <header class="curso__cabeza">
        <p class="curso__nivel">{{ c.nivel }}</p>
        <h2 class="titulo-m">{{ c.titulo }}</h2>
        <p>{{ c.resumen }}</p>
        <dl class="datos">
          <dt>Lecciones</dt><dd>{{ c.lecciones.length }}</dd>
          <dt>Duración</dt><dd>unas {{ Math.max(1, Math.round(c.minutos / 60)) }} horas</dd>
          <dt>Hechas</dt><dd>{{ c.hechas }} de {{ c.lecciones.length }}</dd>
        </dl>
        <div class="avance" role="img" :aria-label="`${c.pct} % del curso hecho`"><span :style="{ width: c.pct + '%' }" /></div>
      </header>
      <ol class="lecciones">
        <li v-for="(l, i) in c.lecciones" :key="l.id" v-aparece>
          <RouterLink :to="`/leccion/${l.id}`" class="leccion-fila" :class="estado(l)">
            <span class="leccion-fila__n">{{ i + 1 }}</span>
            <span class="leccion-fila__cuerpo">
              <strong>{{ l.titulo }}</strong>
              <span>{{ l.resumen }}</span>
            </span>
            <span class="leccion-fila__lado">
              <span v-if="estado(l) === 'hecha'" class="estado bien">Hecha</span>
              <span v-else-if="estado(l) === 'empezada'" class="estado regular">Empezada</span>
              <span v-else class="nota-menor">{{ l.minutos }} min</span>
              <Icono n="flecha" />
            </span>
          </RouterLink>
        </li>
      </ol>
    </div>
  </section>
</template>

<style>
.indice-cursos { display: grid; grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr)); gap: 0; margin-top: 2.2rem; border-top: 1px solid var(--linea); }
.indice-cursos a { display: grid; gap: 0.1rem; padding: 0.9rem 1rem 0.9rem 0; border-top: 2px solid transparent; margin-top: -1px; text-decoration: none; color: var(--texto); transition: border-color 0.2s; }
.indice-cursos a:hover { border-top-color: var(--c); }
.indice-cursos strong { color: var(--tinta); font-size: 1.06rem; }
.indice-cursos span { font-size: 0.9rem; color: var(--suave); }

.curso { padding: clamp(2.5rem, 5vw, 4rem) 0; border-bottom: 1px solid var(--linea); scroll-margin-top: 4.5rem; }
.curso__rejilla { display: grid; grid-template-columns: minmax(15rem, 19rem) minmax(0, 1fr); gap: clamp(2rem, 5vw, 4.5rem); align-items: start; }
.curso__cabeza { position: sticky; top: 5.5rem; display: grid; gap: 0.8rem; }
.curso__cabeza p { margin: 0; }
.curso__nivel { font-family: var(--serif); font-style: italic; font-size: 1.15rem; color: var(--c); }
.curso__cabeza .avance > span { background: var(--c); }

.lecciones { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--linea); }
.leccion-fila { display: grid; grid-template-columns: 2.4rem 1fr auto; gap: 0.4rem 1rem; align-items: baseline; padding: 1.05rem 0; border-bottom: 1px solid var(--linea); text-decoration: none; color: var(--texto); transition: background 0.2s; }
.leccion-fila__n { font-family: var(--serif); font-style: italic; font-size: 1.45rem; line-height: 1; color: var(--c); }
.leccion-fila__cuerpo { display: grid; gap: 0.15rem; }
.leccion-fila__cuerpo strong { color: var(--tinta); font-size: 1.1rem; font-weight: 600; }
.leccion-fila__cuerpo span { font-size: 0.96rem; }
.leccion-fila__lado { display: inline-flex; align-items: center; gap: 0.7rem; white-space: nowrap; }
.leccion-fila__lado svg { width: 1.05rem; height: 1.05rem; color: var(--suave); transition: transform 0.2s var(--suavizado), color 0.2s; }
.leccion-fila:hover strong { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 0.2em; }
.leccion-fila:hover svg { transform: translateX(4px); color: var(--c); }
@media (max-width: 820px) {
  .curso__rejilla { grid-template-columns: minmax(0, 1fr); }
  .curso__cabeza { position: static; }
  .leccion-fila { grid-template-columns: 1.9rem 1fr; }
  .leccion-fila__lado { grid-column: 2; }
}
</style>
