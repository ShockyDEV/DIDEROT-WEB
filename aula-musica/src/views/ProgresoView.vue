<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import Icono from '@/components/Icono.vue'
import { CURSOS, leccion } from '@/content/itinerario/index.js'
import { CATALOGO, GENERADORES } from '@/exercises/index.js'
import { PIEZAS } from '@/content/analisis/index.js'
import { EPOCAS } from '@/content/historia/index.js'
import { AREAS } from '@/config.js'
import { progreso, leccionHecha, borrarTodo } from '@/store/progreso.js'

const cursos = computed(() => CURSOS.map((c) => ({ ...c, hechas: c.lecciones.filter((l) => leccionHecha(l.id)).length })))
const empezadas = computed(() => Object.keys(progreso.lecciones).filter((id) => !progreso.lecciones[id].hecha).map(leccion).filter(Boolean).slice(0, 4))
const ejercicios = computed(() => CATALOGO.flatMap((g) => g.ejercicios).filter((id) => progreso.ejercicios[id]).map((id) => ({ ...GENERADORES[id], ...progreso.ejercicios[id], id })))
const respondidas = computed(() => ejercicios.value.reduce((a, e) => a + e.preguntas, 0))
const piezas = computed(() => PIEZAS.filter((p) => progreso.analisis[p.id]).map((p) => ({ ...p, ...progreso.analisis[p.id] })))
const epocas = computed(() => EPOCAS.filter((e) => progreso.historia[e.id]).map((e) => ({ ...e, ...progreso.historia[e.id] })))
const nada = computed(() => !Object.keys(progreso.lecciones).length && !ejercicios.value.length && !piezas.value.length && !epocas.value.length && !progreso.diagnostico)
const flojos = computed(() => ejercicios.value.filter((e) => e.preguntas >= 5 && e.aciertos / e.preguntas < 0.7).sort((a, b) => a.aciertos / a.preguntas - b.aciertos / b.preguntas).slice(0, 3))
const confirmar = ref(false)
function borrar() { borrarTodo(); confirmar.value = false }
</script>

<template>
  <section class="cabeza-pagina">
    <div class="contenedor">
      <p class="antetitulo">mi progreso</p>
      <h1 class="titulo-l">{{ nada ? 'Aquí verás' : 'Lo que llevas' }} <em>{{ nada ? 'lo que vayas haciendo' : 'hecho' }}</em></h1>
      <p v-if="nada" class="entrada">Cuando termines una lección, una ronda de ejercicios o el análisis de una pieza, quedará anotado en esta página. Todo se guarda solo en este dispositivo.</p>
      <p v-if="nada"><RouterLink class="boton" to="/diagnostico"><span>Empezar por el diagnóstico</span><Icono n="flecha" /></RouterLink></p>
      <dl v-else class="cifras">
        <div><dt>lecciones hechas</dt><dd>{{ cursos.reduce((a, c) => a + c.hechas, 0) }}</dd></div>
        <div><dt>preguntas respondidas</dt><dd>{{ respondidas }}</dd></div>
        <div><dt>piezas analizadas</dt><dd>{{ piezas.length }}</dd></div>
        <div><dt>{{ progreso.racha.dias === 1 ? 'día seguido' : 'días seguidos' }}</dt><dd>{{ progreso.racha.dias }}</dd></div>
      </dl>
    </div>
  </section>

  <div v-if="!nada" class="contenedor progreso">
    <section v-if="empezadas.length || flojos.length" class="progreso__dos">
      <div v-if="empezadas.length">
        <h2 class="titulo-m">A medias</h2>
        <ul class="lista-simple"><li v-for="l in empezadas" :key="l.id"><RouterLink :to="`/leccion/${l.id}`">{{ l.titulo }}</RouterLink></li></ul>
      </div>
      <div v-if="flojos.length">
        <h2 class="titulo-m">Conviene repasar</h2>
        <ul class="lista-simple"><li v-for="e in flojos" :key="e.id"><RouterLink :to="`/practica/${e.id}`">{{ e.titulo }}</RouterLink><span class="nota-menor">{{ Math.round((e.aciertos / e.preguntas) * 100) }} % de aciertos</span></li></ul>
      </div>
    </section>

    <section>
      <h2 class="titulo-m">Cursos</h2>
      <ul class="barras">
        <li v-for="c in cursos" :key="c.id" :style="{ '--c': AREAS[c.area].color }">
          <span>{{ c.titulo }}</span>
          <div class="avance" role="img" :aria-label="`${c.hechas} de ${c.lecciones.length} lecciones`"><span :style="{ width: (c.hechas / c.lecciones.length) * 100 + '%', background: 'var(--c)' }" /></div>
          <span class="nota-menor">{{ c.hechas }} de {{ c.lecciones.length }}</span>
        </li>
      </ul>
    </section>

    <section v-if="ejercicios.length">
      <h2 class="titulo-m">Ejercicios</h2>
      <div class="tabla-desliza"><table class="tabla">
        <thead><tr><th scope="col">Ejercicio</th><th scope="col">Rondas</th><th scope="col">Mejor ronda</th><th scope="col">Aciertos en total</th></tr></thead>
        <tbody><tr v-for="e in ejercicios" :key="e.id"><td><RouterLink :to="`/practica/${e.id}`">{{ e.titulo }}</RouterLink></td><td>{{ e.rondas }}</td><td><span class="estado" :class="e.mejor >= 80 ? 'bien' : 'regular'">{{ e.mejor }} %</span></td><td>{{ e.aciertos }} de {{ e.preguntas }}</td></tr></tbody>
      </table></div>
    </section>

    <section v-if="piezas.length || epocas.length" class="progreso__dos">
      <div v-if="piezas.length">
        <h2 class="titulo-m">Análisis</h2>
        <ul class="lista-simple"><li v-for="p in piezas" :key="p.id"><RouterLink :to="`/analisis/${p.id}`">{{ p.titulo }}</RouterLink><span class="nota-menor">{{ p.mejor }} %</span></li></ul>
      </div>
      <div v-if="epocas.length">
        <h2 class="titulo-m">Tests de historia</h2>
        <ul class="lista-simple"><li v-for="e in epocas" :key="e.id"><RouterLink :to="`/historia/${e.id}`">{{ e.nombre }}</RouterLink><span class="nota-menor">{{ e.test }} %</span></li></ul>
      </div>
    </section>

    <section class="progreso__final">
      <p v-if="progreso.diagnostico">Tu último diagnóstico dio un {{ progreso.diagnostico.ultimo.media }} %. <RouterLink class="enlace-sub" to="/diagnostico">Ver el plan</RouterLink></p>
      <p v-if="!confirmar" class="nota-menor">Estos datos están solo en este dispositivo. <button type="button" class="enlace-sub" @click="confirmar = true">Borrarlos</button></p>
      <p v-else role="alert">Se borrarán las lecciones, las rondas, los análisis y el diagnóstico, y no se podrán recuperar. <button type="button" class="boton peque" @click="borrar">Borrar todo</button> <button type="button" class="enlace-sub" @click="confirmar = false">Cancelar</button></p>
    </section>
  </div>
</template>

<style>
.cifras { display: flex; flex-wrap: wrap; gap: 1.2rem 3.5rem; margin: 1.8rem 0 0; }
.cifras > div { display: flex; flex-direction: column-reverse; }
.cifras dt { font-size: 0.95rem; color: var(--suave); }
.cifras dd { margin: 0; font-family: var(--serif); font-size: 3.2rem; line-height: 1; color: var(--tinta); }
.progreso > section { margin-top: 3rem; }
.progreso h2 { margin-bottom: 1rem; }
.progreso__dos { display: grid; grid-template-columns: repeat(auto-fit, minmax(17rem, 1fr)); gap: 2rem 4rem; }
.lista-simple { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--linea); }
.lista-simple li { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; padding: 0.6rem 0; border-bottom: 1px solid var(--linea); }
.barras { list-style: none; margin: 0; padding: 0; }
.barras li { display: grid; grid-template-columns: 13rem minmax(0, 1fr) 5rem; gap: 1.2rem; align-items: center; padding: 0.55rem 0; }
.progreso__final { padding-top: 1.4rem; border-top: 1px solid var(--linea); }
@media (max-width: 600px) { .barras li { grid-template-columns: minmax(0, 1fr) auto; } .barras .avance { grid-column: 1 / -1; grid-row: 2; } .cifras { gap: 1.2rem 2.2rem; } }
</style>
