<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import Icono from '@/components/Icono.vue'
import GLOSARIO from '@/content/glosario.js'
import { leccion } from '@/content/itinerario/index.js'

const AREAS = [['', 'Todo'], ['lenguaje', 'Lenguaje'], ['armonia', 'Armonía'], ['forma', 'Forma'], ['historia', 'Historia']]
const ruta = useRoute()
const busca = ref('')
const area = ref('')
const llano = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const filtrados = computed(() => {
  const q = llano(busca.value.trim())
  return GLOSARIO.filter((x) => (!area.value || x.area === area.value) && (!q || llano(x.t).includes(q) || llano(x.d).includes(q)))
    .sort((a, b) => (q ? Number(llano(b.t).startsWith(q)) - Number(llano(a.t).startsWith(q)) : 0))
})
const letras = computed(() => {
  const g = new Map()
  for (const x of filtrados.value) { const l = llano(x.t)[0].toUpperCase(); if (!g.has(l)) g.set(l, []); g.get(l).push(x) }
  return busca.value.trim() ? [['', filtrados.value]] : [...g]
})
const irA = (l) => document.getElementById('letra-' + l)?.scrollIntoView({ behavior: 'smooth' })
onMounted(() => { if (ruta.query.q) busca.value = String(ruta.query.q) })
</script>

<template>
  <section class="cabeza-pagina">
    <div class="contenedor">
      <p class="antetitulo">glosario</p>
      <h1 class="titulo-l">{{ GLOSARIO.length }} términos, <em>en claro</em></h1>
      <div class="glosario__busca">
        <label class="glosario__campo"><Icono n="lupa" /><span class="solo-lector">Buscar un término</span><input v-model="busca" type="search" placeholder="Buscar un término" /></label>
        <div class="pestanas" role="group" aria-label="Área">
          <button v-for="[id, n] in AREAS" :key="id" type="button" class="pestana" :class="{ activa: area === id }" :aria-pressed="area === id" @click="area = id">{{ n }}</button>
        </div>
      </div>
    </div>
  </section>
  <div class="contenedor glosario">
    <nav v-if="!busca.trim()" class="glosario__letras" aria-label="Ir a una letra"><button v-for="[l] in letras" :key="l" type="button" @click="irA(l)">{{ l }}</button></nav>
    <p v-if="!filtrados.length" class="entrada">No hay ningún término que coincida con «{{ busca }}».</p>
    <section v-for="[l, terminos] in letras" :id="'letra-' + l" :key="l" class="glosario__grupo">
      <h2 v-if="l" aria-hidden="true">{{ l }}</h2><span v-else />
      <dl><div v-for="x in terminos" :key="x.t"><dt>{{ x.t }}</dt><dd><span v-html="x.d" /> <RouterLink v-if="x.ver && leccion(x.ver)" :to="`/leccion/${x.ver}`">Lección: {{ leccion(x.ver).titulo }}</RouterLink></dd></div></dl>
    </section>
  </div>
</template>

<style>
.glosario__busca { display: flex; flex-wrap: wrap; align-items: end; gap: 1.2rem 2.5rem; margin-top: 1.6rem; }
.glosario__campo { display: flex; align-items: center; gap: 0.6rem; flex: 1 1 18rem; max-width: 26rem; padding: 0 0.9rem; background: var(--hoja); border: 1px solid var(--linea-fuerte); border-radius: var(--radio); color: var(--suave); }
.glosario__campo:focus-within { border-color: var(--oro); box-shadow: 0 0 0 3px color-mix(in srgb, var(--oro) 25%, transparent); }
.glosario__campo input { flex: 1; min-width: 0; padding: 0.75rem 0; border: 0; outline: 0; background: none; color: var(--tinta); font: inherit; }
.glosario__letras { display: flex; flex-wrap: wrap; gap: 0.2rem 0.9rem; padding: 1.2rem 0; border-bottom: 1px solid var(--linea); }
.glosario__letras button { padding: 0.1rem 0.15rem; border: 0; background: none; font-family: var(--serif); font-size: 1.35rem; line-height: 1.2; color: var(--enlace); cursor: pointer; }
.glosario__letras button:hover { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 0.2em; }
.glosario__grupo { display: grid; grid-template-columns: 5rem minmax(0, 1fr); gap: 1rem; padding: 2rem 0 0.6rem; border-bottom: 1px solid var(--linea); scroll-margin-top: 4.5rem; }
.glosario__grupo h2 { font-family: var(--serif); font-weight: 400; font-size: 3rem; line-height: 0.9; color: var(--acento); }
.glosario__grupo dl { margin: 0; display: grid; }
.glosario__grupo dl > div { display: grid; grid-template-columns: 14rem minmax(0, 1fr); gap: 0.2rem 2rem; padding: 0 0 1.15rem; }
.glosario__grupo dt { font-weight: 600; color: var(--tinta); }
.glosario__grupo dd { margin: 0; max-width: 42rem; }
.glosario__grupo dd a { font-size: 0.93rem; white-space: nowrap; }
@media (max-width: 760px) { .glosario__grupo { grid-template-columns: minmax(0, 1fr); } .glosario__grupo dl > div { grid-template-columns: minmax(0, 1fr); } .glosario__grupo dd a { white-space: normal; } }
</style>
