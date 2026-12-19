<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import Bloques from '@/components/Bloques.vue'
import Icono from '@/components/Icono.vue'
import PerdidoView from './PerdidoView.vue'
import { leccion, cursoDe, vecinasDe } from '@/content/itinerario/index.js'
import { generador } from '@/exercises/index.js'
import { AREAS } from '@/config.js'
import { progreso, marcarLeccionVista, marcarLeccionHecha, leccionHecha } from '@/store/progreso.js'
import { ponerTitulo } from '@/router.js'
import { textoCifrado } from '@/music/chords.js'

const props = defineProps({ id: { type: String, required: true } })
const l = computed(() => leccion(props.id))
const curso = computed(() => cursoDe(props.id))
const vecinas = computed(() => vecinasDe(props.id))
const numero = computed(() => (curso.value ? curso.value.lecciones.findIndex((x) => x.id === props.id) + 1 : 0))
const hecha = computed(() => leccionHecha(props.id))
const secciones = computed(() => (l.value?.bloques ?? []).filter((b) => b.t === 'h2').map((b, i) => ({ texto: b.h.replace(/<[^>]+>/g, '').replace(/\{([^{}\s]+)\}/g, (_, s) => textoCifrado(s)), i })))
const practicas = computed(() => (l.value?.practica ?? []).filter((p) => generador(p.gen)).map((p) => ({
  ...p, g: generador(p.gen),
  nivel: generador(p.gen).niveles.find((n) => n.id === p.nivel) ?? generador(p.gen).niveles[0],
  mejor: progreso.ejercicios[p.gen + ':' + (p.nivel ?? generador(p.gen).niveles[0].id)]?.mejor ?? null,
})))
const cuerpo = ref(null)

function irA(i) {
  const h = cuerpo.value?.querySelectorAll('h2')[i]
  h?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

onMounted(() => {
  if (!l.value) return
  ponerTitulo(l.value.titulo)
  marcarLeccionVista(props.id)
})
</script>

<template>
  <PerdidoView v-if="!l" />
  <article v-else class="leccion" :style="{ '--c': AREAS[curso.area].color }">
    <header class="leccion__cabeza">
      <div class="contenedor">
        <p class="migas">
          <RouterLink to="/itinerario">Itinerario</RouterLink><span aria-hidden="true">/</span>
          <span>{{ curso.titulo }}</span><span aria-hidden="true">/</span>
          <span>lección {{ numero }} de {{ curso.lecciones.length }}</span>
        </p>
        <h1 class="titulo-l">{{ l.titulo }}</h1>
        <p class="entrada">{{ l.resumen }}</p>
        <p class="leccion__datos">
          <span><Icono n="reloj" />{{ l.minutos }} minutos</span>
          <span v-if="hecha" class="estado bien">Hecha</span>
        </p>
      </div>
    </header>

    <div class="contenedor leccion__rejilla">
      <nav v-if="secciones.length > 1" class="leccion__indice no-imprimir" aria-label="En esta lección">
        <p class="leccion__indice-rotulo">En esta lección</p>
        <ol>
          <li v-for="s in secciones" :key="s.i"><button type="button" @click="irA(s.i)">{{ s.texto }}</button></li>
          <li v-if="practicas.length"><button type="button" @click="$refs.practica.scrollIntoView({ behavior: 'smooth' })">Practica</button></li>
        </ol>
      </nav>

      <div ref="cuerpo" class="leccion__cuerpo">
        <Bloques :bloques="l.bloques" :leccion="l.id" />

        <section v-if="practicas.length" ref="practica" class="leccion__practica">
          <h2 class="titulo-m">Practica lo de esta lección</h2>
          <ul class="lista-practicas">
            <li v-for="p in practicas" :key="p.gen + p.nivel.id">
              <RouterLink :to="{ name: 'ejercicio', params: { id: p.gen, nivel: p.nivel.id }, query: { leccion: l.id } }">
                <span class="lista-practicas__cuerpo">
                  <strong>{{ p.titulo ?? p.g.titulo }}</strong>
                  <span>{{ p.nivel.nombre }}: {{ p.nivel.detalle.charAt(0).toLowerCase() + p.nivel.detalle.slice(1) }}</span>
                </span>
                <span v-if="p.mejor !== null" class="estado" :class="p.mejor >= 80 ? 'bien' : 'regular'">mejor ronda, {{ p.mejor }} %</span>
                <Icono n="flecha" />
              </RouterLink>
            </li>
          </ul>
        </section>

        <footer class="leccion__fin no-imprimir">
          <button type="button" class="boton" :class="{ claro: hecha }" @click="marcarLeccionHecha(l.id, !hecha)">
            <Icono n="bien" /><span>{{ hecha ? 'Hecha (pulsa para desmarcar)' : 'Marcar la lección como hecha' }}</span>
          </button>
          <nav class="leccion__vecinas" aria-label="Otras lecciones">
            <RouterLink v-if="vecinas.anterior" :to="`/leccion/${vecinas.anterior.id}`" class="vecina">
              <span class="nota-menor"><Icono n="atras" />Anterior</span><strong>{{ vecinas.anterior.titulo }}</strong>
            </RouterLink>
            <span v-else />
            <RouterLink v-if="vecinas.siguiente" :to="`/leccion/${vecinas.siguiente.id}`" class="vecina vecina--sig">
              <span class="nota-menor">Siguiente<Icono n="flecha" /></span><strong>{{ vecinas.siguiente.titulo }}</strong>
            </RouterLink>
          </nav>
        </footer>
      </div>
    </div>
  </article>
</template>

<style>
.leccion__cabeza { padding: clamp(2rem, 5vw, 3.5rem) 0 clamp(1.6rem, 3vw, 2.4rem); border-bottom: 1px solid var(--linea); border-top: 3px solid var(--c); }
.leccion__cabeza .entrada { margin-top: 0.9rem; }
.leccion__datos { display: flex; flex-wrap: wrap; align-items: center; gap: 1.4rem; margin: 1.1rem 0 0; font-size: 0.95rem; color: var(--suave); }
.leccion__datos span { display: inline-flex; align-items: center; gap: 0.4rem; }
.leccion__datos svg { width: 1rem; height: 1rem; }

.leccion__cuerpo > .bloques > :first-child { margin-top: 0; }

.leccion__practica { margin-top: 3.5rem; padding-top: 2rem; border-top: 1px solid var(--linea); max-width: 48rem; scroll-margin-top: 5rem; }

.leccion__fin { margin-top: 3rem; max-width: 48rem; }
</style>
