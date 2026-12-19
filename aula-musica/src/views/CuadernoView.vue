<script setup>
// Cuaderno imprimible: ejercicios generados para trabajar en papel, con las
// soluciones en una hoja aparte. Deja fuera lo que necesita sonido.
import { computed, nextTick, ref } from 'vue'
import Partitura from '@/components/Partitura.vue'
import Cifra from '@/components/Cifra.vue'
import Icono from '@/components/Icono.vue'
import { CATALOGO, GENERADORES } from '@/exercises/index.js'
import { BLOQUES, nivelDe } from '@/content/diagnostico.js'
import { progreso } from '@/store/progreso.js'
import { textoCifrado } from '@/music/chords.js'
import { SITIO } from '@/config.js'

const deOido = (g, n) => g.area === 'oido' || /oir|oido/.test(n)
const opciones = CATALOGO.map((c) => ({
  ...c,
  niveles: c.ejercicios.flatMap((id) => GENERADORES[id].niveles.filter((n) => !deOido(GENERADORES[id], n.id) && !['escribir-intervalo', 'escribir-triada', 'resoluciones'].includes(id)).map((n) => ({ clave: id + ':' + n.id, titulo: GENERADORES[id].titulo, nivel: GENERADORES[id].niveles.length > 1 ? n.nombre : '' }))),
})).filter((c) => c.niveles.length)

// Con el diagnóstico encendido (vite.config.mjs), se proponen los ejercicios de los bloques más flojos.
const sugeridos = () => {
  const d = __DIAGNOSTICO__ ? progreso.diagnostico?.ultimo : null
  const validos = new Set(opciones.flatMap((c) => c.niveles.map((n) => n.clave)))
  const lista = __DIAGNOSTICO__ && d ? BLOQUES.filter((b) => nivelDe(d.porBloque[b.id]).id !== 'consolidado').flatMap((b) => [...b.practica, ...b.preguntas.slice(0, 3)].map((p) => p.join(':'))) : []
  const s = [...new Set(lista)].filter((c) => validos.has(c)).slice(0, 5)
  return s.length ? s : ['leer-notas:sol', 'intervalos:especie', 'triadas:especie', 'cifrar:mayor']
}
const elegidos = ref(sugeridos())
const cuantos = ref(4)
const hojas = ref([])
const titulo = ref('')

async function generar() {
  hojas.value = elegidos.value.map((clave) => {
    const [id, nivel] = clave.split(':')
    const g = GENERADORES[id]
    const vistas = new Set()
    const preguntas = []
    for (let i = 0; i < 60 && preguntas.length < cuantos.value; i++) {
      const q = g.crear(nivel)
      if (vistas.has(q.huella)) continue
      vistas.add(q.huella)
      preguntas.push(q)
    }
    return { clave, titulo: g.titulo, nivel: g.niveles.length > 1 ? g.niveles.find((n) => n.id === nivel).nombre : '', preguntas }
  })
  await nextTick()
  document.getElementById('cuaderno')?.scrollIntoView({ behavior: 'smooth' })
}
const numerar = (h, i) => hojas.value.slice(0, h).reduce((a, x) => a + x.preguntas.length, 0) + i + 1
const letra = (i) => 'abcdefgh'[i]
const respuesta = (q) => { const i = q.opciones.findIndex((o) => o.id === q.correcta); const o = q.opciones[i]; return `${letra(i)}) ${o.cifra ? textoCifrado(o.cifra) : o.texto}` }
const total = computed(() => hojas.value.reduce((a, h) => a + h.preguntas.length, 0))
const imprimir = () => window.print()
</script>

<template>
  <section class="cabeza-pagina no-imprimir">
    <div class="contenedor">
      <p class="antetitulo">cuaderno de ejercicios</p>
      <h1 class="titulo-l">Para trabajar <em>en papel</em></h1>
      <p class="entrada">Elige qué quieres practicar y se compone una hoja nueva, con las soluciones al final. Puedes imprimirla o guardarla en PDF, y generar una distinta para cada estudiante.</p>
    </div>
  </section>
  <div class="contenedor no-imprimir cuaderno-opciones">
    <fieldset v-for="c in opciones" :key="c.id">
      <legend>{{ c.titulo }}</legend>
      <label v-for="n in c.niveles" :key="n.clave"><input v-model="elegidos" type="checkbox" :value="n.clave" /><span>{{ n.titulo }}<em v-if="n.nivel">{{ n.nivel }}</em></span></label>
    </fieldset>
    <div class="cuaderno-opciones__pie">
      <label class="campo"><span>Preguntas de cada uno</span><select v-model.number="cuantos"><option v-for="n in [2, 4, 6, 8]" :key="n" :value="n">{{ n }}</option></select></label>
      <label class="campo"><span>Título de la hoja (opcional)</span><input v-model="titulo" type="text" /></label>
      <button type="button" class="boton" :disabled="!elegidos.length" @click="generar"><Icono n="repetir" /><span>{{ hojas.length ? 'Generar otra' : 'Generar el cuaderno' }}</span></button>
      <button v-if="hojas.length" type="button" class="boton claro" @click="imprimir"><Icono n="imprimir" /><span>Imprimir</span></button>
    </div>
  </div>

  <article v-if="hojas.length" id="cuaderno" class="contenedor cuaderno">
    <header>
      <h2 class="titulo-l">{{ titulo || 'Cuaderno de ejercicios' }}</h2>
      <p class="nota-menor">{{ SITIO.nombre }}, {{ SITIO.grupo }}. {{ total }} ejercicios.</p>
      <p class="cuaderno__datos"><span>Nombre</span><span>Fecha</span></p>
    </header>
    <section v-for="(h, k) in hojas" :key="h.clave">
      <h3>{{ h.titulo }}<template v-if="h.nivel"> ({{ h.nivel.charAt(0).toLowerCase() + h.nivel.slice(1) }})</template></h3>
      <ol class="cuaderno__lista">
        <li v-for="(q, i) in h.preguntas" :key="i">
          <p class="cuaderno__enunciado"><strong>{{ numerar(k, i) }}.</strong> <span v-html="q.enunciado" /></p>
          <Partitura v-if="q.partitura" :abc="q.partitura.abc" :compacta="true" :sonido="false" :ocultar-marcas="q.partitura.ocultarMarcas" :ancho-maximo="Math.min(q.partitura.anchoMaximo ?? 420, 420)" ajustar :compases-por-linea="3" :ancho-compas="120" />
          <ol class="cuaderno__opciones"><li v-for="(o, j) in q.opciones" :key="o.id"><span>{{ letra(j) }})</span> <Cifra v-if="o.cifra" :sym="o.cifra" /><span v-else v-html="o.texto" /></li></ol>
        </li>
      </ol>
    </section>
    <section class="cuaderno__soluciones">
      <h2 class="titulo-m">Soluciones</h2>
      <ol><template v-for="(h, k) in hojas" :key="h.clave"><li v-for="(q, i) in h.preguntas" :key="h.clave + i"><strong>{{ numerar(k, i) }}.</strong> <span v-html="respuesta(q)" />. <span class="nota-menor" v-html="q.explicacion" /></li></template></ol>
    </section>
  </article>
</template>

<style>
.cuaderno-opciones { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.5rem 4rem; padding-top: 2rem; }
.cuaderno-opciones fieldset { border: 0; margin: 0; padding: 0; display: grid; gap: 0.25rem; align-content: start; }
.cuaderno-opciones legend { font-family: var(--serif); font-size: 1.5rem; color: var(--tinta); margin-bottom: 0.5rem; padding: 0; }
.cuaderno-opciones fieldset label { display: flex; gap: 0.6rem; align-items: baseline; padding: 0.15rem 0; cursor: pointer; }
.cuaderno-opciones input[type='checkbox'] { accent-color: var(--oro); width: 1.05rem; height: 1.05rem; translate: 0 0.12rem; }
.cuaderno-opciones em { margin-left: 0.6rem; font-family: var(--serif); font-size: 1.08em; color: var(--suave); }
.cuaderno-opciones__pie { grid-column: 1 / -1; display: flex; flex-wrap: wrap; align-items: end; gap: 1rem 1.5rem; padding: 1.4rem 0 0; border-top: 1px solid var(--linea); }
.cuaderno { margin-top: 3.5rem; scroll-margin-top: 5rem; }
.cuaderno__datos { display: flex; gap: 2rem; margin: 1.4rem 0 0; }
.cuaderno__datos span { flex: 1; padding-top: 1.6rem; border-bottom: 1px solid var(--suave); font-size: 0.9rem; color: var(--suave); }
.cuaderno__datos span:first-child { flex: 2.4; }
.cuaderno h3 { margin: 2.2rem 0 0.8rem; font-size: 1.2rem; }
.cuaderno__lista { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.4rem 3rem; }
.cuaderno__lista > li { break-inside: avoid; }
.cuaderno__enunciado { margin: 0 0 0.4rem; }
.cuaderno .partitura { margin: 0 0 0.4rem; }
.cuaderno .partitura__marco { border: 0; background: none; }
.cuaderno__opciones { list-style: none; display: flex; flex-wrap: wrap; gap: 0.2rem 1.4rem; margin: 0; padding: 0; }
.cuaderno__opciones > li { display: inline-flex; align-items: center; gap: 0.35rem; }
.cuaderno__soluciones { margin-top: 3rem; padding-top: 1.6rem; border-top: 1px solid var(--linea-fuerte); }
.cuaderno__soluciones ol { list-style: none; margin: 1rem 0 0; padding: 0; columns: 2; column-gap: 3rem; font-size: 0.95rem; }
.cuaderno__soluciones li { break-inside: avoid; margin-bottom: 0.6rem; }
@media print {
  .cuaderno { margin: 0; width: 100%; font-size: 0.92rem; }
  .cuaderno h3 { break-after: avoid; margin-top: 1.4rem; }
  .cuaderno__lista { gap: 0.8rem 2rem; }
  .cuaderno__soluciones { break-before: page; margin: 0; border: 0; }
}
@media screen and (max-width: 760px) { .cuaderno-opciones, .cuaderno__lista { grid-template-columns: minmax(0, 1fr); } .cuaderno__soluciones ol { columns: 1; } }
</style>
