<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import Icono from '@/components/Icono.vue'
import { CATALOGO, GENERADORES } from '@/exercises/index.js'
import { progreso } from '@/store/progreso.js'

const COLOR = { lenguaje: 'var(--a-lenguaje)', oido: 'var(--a-practica)', armonia: 'var(--a-armonia)' }
const grupos = computed(() => CATALOGO.map((g) => ({
  ...g,
  ejercicios: g.ejercicios.map((id) => {
    const gen = GENERADORES[id]
    return { ...gen, niveles: gen.niveles.map((n) => ({ ...n, mejor: progreso.ejercicios[`${id}:${n.id}`]?.mejor ?? null })), rondas: progreso.ejercicios[id]?.rondas ?? 0 }
  }),
})))
const total = Object.keys(GENERADORES).length
const niveles = Object.values(GENERADORES).reduce((a, g) => a + g.niveles.length, 0)
</script>

<template>
  <section class="cabeza-pagina">
    <div class="contenedor">
      <p class="antetitulo">práctica</p>
      <h1 class="titulo-l">Ejercicios que <em>no se acaban</em></h1>
      <p class="entrada">{{ total }} ejercicios en {{ niveles }} niveles. Las preguntas se generan cada vez, así que ninguna ronda es igual a la anterior; todas suenan, se corrigen al momento y explican el porqué.</p>
    </div>
  </section>

  <section v-for="g in grupos" :key="g.id" class="grupo-practica" :style="{ '--c': COLOR[g.id] }">
    <div class="contenedor grupo-practica__rejilla">
      <header>
        <h2 class="titulo-m">{{ g.titulo }}</h2>
        <p>{{ g.texto }}</p>
      </header>
      <ul class="ejercicios">
        <li v-for="e in g.ejercicios" :key="e.id" v-aparece>
          <div class="ejercicio">
            <div class="ejercicio__cuerpo">
              <h3><RouterLink :to="`/practica/${e.id}`">{{ e.titulo }}</RouterLink></h3>
              <p>{{ e.resumen }}</p>
            </div>
            <ul class="ejercicio__niveles" :aria-label="`Niveles de ${e.titulo}`">
              <li v-for="n in e.niveles" :key="n.id">
                <RouterLink :to="`/practica/${e.id}/${n.id}`" :title="n.detalle">
                  <span>{{ n.nombre }}</span>
                  <span v-if="n.mejor !== null" class="ejercicio__mejor" :class="{ alto: n.mejor >= 80 }">{{ n.mejor }} %</span>
                  <Icono v-else n="flecha" />
                </RouterLink>
              </li>
            </ul>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<style>
.grupo-practica { padding: clamp(2.2rem, 5vw, 3.6rem) 0; border-bottom: 1px solid var(--linea); }
.grupo-practica__rejilla { display: grid; grid-template-columns: minmax(13rem, 17rem) minmax(0, 1fr); gap: clamp(1.5rem, 5vw, 4.5rem); align-items: start; }
.grupo-practica header { position: sticky; top: 5.5rem; }
.grupo-practica header h2 { padding-top: 0.9rem; border-top: 3px solid var(--c); }
.grupo-practica header p { margin: 0.7rem 0 0; }
.ejercicios { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--linea); }
.ejercicio { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 0.8rem 2rem; padding: 1.2rem 0; border-bottom: 1px solid var(--linea); }
.ejercicio h3 { font-size: 1.14rem; margin-bottom: 0.25rem; }
.ejercicio h3 a { color: var(--tinta); text-decoration: none; }
.ejercicio h3 a:hover { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 0.2em; }
.ejercicio p { margin: 0; font-size: 0.96rem; }
.ejercicio__niveles { list-style: none; margin: 0; padding: 0; display: grid; align-content: start; }
.ejercicio__niveles a { display: flex; align-items: center; justify-content: space-between; gap: 0.8rem; padding: 0.34rem 0; border-bottom: 1px dotted var(--linea-fuerte); color: var(--texto); text-decoration: none; font-size: 0.96rem; font-weight: 600; }
.ejercicio__niveles li:last-child a { border-bottom: 0; }
.ejercicio__niveles a:hover { color: var(--c); }
.ejercicio__niveles svg { width: 0.95rem; height: 0.95rem; color: var(--suave); transition: transform 0.2s var(--suavizado); }
.ejercicio__niveles a:hover svg { transform: translateX(3px); color: var(--c); }
.ejercicio__mejor { font-weight: 600; font-size: 0.88rem; color: var(--regular); }
.ejercicio__mejor.alto { color: var(--bien); }
@media (max-width: 860px) {
  .grupo-practica__rejilla { grid-template-columns: minmax(0, 1fr); }
  .grupo-practica header { position: static; }
  .ejercicio { grid-template-columns: minmax(0, 1fr); }
}
</style>
