<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import Partitura from '@/components/Partitura.vue'
import Icono from '@/components/Icono.vue'
import { realizar } from '@/music/satb.js'
import { satbAbc } from '@/music/abc.js'
import { notas } from '@/music/pitch.js'
import { prosa } from '@/music/prosa.js'
import { CURSOS, LECCIONES, leccion } from '@/content/itinerario/index.js'
import { PIEZAS } from '@/content/analisis/index.js'
import { EPOCAS } from '@/content/historia/index.js'
import { GENERADORES } from '@/exercises/index.js'
import { AREAS } from '@/config.js'
import { progreso, leccionHecha } from '@/store/progreso.js'

// La misma melodía (Do, Do, Si, Do) con cuatro armonías, de la más sencilla a
// la más cargada: lo que enseña la web, en un gesto.
const VERSIONES = [
  { id: 'triadas', nombre: 'Con tres acordes', prog: 'I IV V I', texto: 'Tónica, subdominante, dominante y tónica. Es lo primero que se aprende, y con ello ya se acompaña media música popular.', lecciones: 'grados-y-funciones' },
  { id: 'septimas', nombre: 'Con séptimas', prog: 'I ii65 V7 I', texto: 'La subdominante pasa a ser un {ii65}: el Do de la melodía se convierte en disonancia y tiene que bajar.', lecciones: 'septimas-diatonicas' },
  { id: 'secundaria', nombre: 'Con una dominante prestada', prog: 'I V65/V V I', texto: 'Un Fa♯ en el bajo empuja hacia Sol: es {V65/V}, la dominante de la dominante.', lecciones: 'dominantes-secundarias' },
  { id: 'aumentada', nombre: 'Con una sexta aumentada', prog: 'I It+6 V I', texto: 'La♭ abajo y Fa♯ arriba se abren hacia Sol por semitono. Es {It+6}, uno de los acordes más intensos del repertorio clásico.', lecciones: 'sextas-aumentadas' },
]
const version = ref(VERSIONES[0])
const abc = computed(() => {
  const s = version.value.prog.split(' ')
  const r = realizar('C', s, { soprano: notas('C5 C5 B4 C5') })
  return satbAbc({ t: 'C', voces: r.voces, marcas: s, tempo: 66 })
})
const partitura = ref(null)
function elegir(v) {
  version.value = v
  // Suena en cuanto la partitura nueva está dibujada.
  esperando.value = true
}
const esperando = ref(false)
function alListo() { if (esperando.value) { esperando.value = false; partitura.value?.sonar() } }

const empezadas = computed(() => Object.entries(progreso.lecciones).filter(([, v]) => v.vista && !v.hecha).map(([id, v]) => ({ l: leccion(id), v })).filter((x) => x.l))
const continuar = computed(() => {
  if (empezadas.value.length) return empezadas.value.sort((a, b) => (a.v.vista < b.v.vista ? 1 : -1))[0].l
  if (!Object.keys(progreso.lecciones).length) return null
  return LECCIONES.find((l) => !leccionHecha(l.id)) ?? null
})
const hechas = (c) => c.lecciones.filter((l) => leccionHecha(l.id)).length
const siglo = (n) => (n < 0 ? `${-n} a. C.` : n)
</script>

<template>
  <section class="portada">
    <div class="contenedor portada__rejilla">
      <div class="portada__texto">
        <h1 class="titulo-xl">La música, <em>por dentro</em></h1>
        <p class="entrada">De leer la primera nota a analizar una modulación. Lecciones con partituras que suenan, ejercicios que se generan y se corrigen solos, piezas para analizar e historia de la música.</p>
        <div class="portada__botones">
          <RouterLink v-if="continuar" class="boton" :to="`/leccion/${continuar.id}`"><span>Seguir: {{ continuar.titulo }}</span><Icono n="flecha" /></RouterLink>
          <RouterLink v-else class="boton" :to="`/leccion/${LECCIONES[0].id}`"><span>Empezar desde cero</span><Icono n="flecha" /></RouterLink>
          <RouterLink class="boton claro" to="/itinerario">Ver el itinerario</RouterLink>
        </div>
      </div>

      <div class="demo">
        <p class="antetitulo">una melodía, cuatro armonías</p>
        <div class="demo__opciones" role="tablist" aria-label="Elige una armonía">
          <button v-for="v in VERSIONES" :key="v.id" type="button" role="tab" :aria-selected="version.id === v.id" @click="elegir(v)">{{ v.nombre }}</button>
        </div>
        <Partitura ref="partitura" class="demo__partitura" :abc="abc" :ancho-maximo="640" descripcion="La misma melodía armonizada a cuatro voces" @listo="alListo" />
        <p class="demo__texto"><span v-html="prosa(version.texto)" /> <RouterLink v-if="leccion(version.lecciones)" class="enlace-sub" :to="`/leccion/${version.lecciones}`">Aprende a usarlo</RouterLink></p>
      </div>
    </div>
  </section>

  <section class="seccion">
    <div class="contenedor">
      <div class="cabecera-seccion" v-aparece>
        <h2 class="titulo-l">Cuatro cursos, <em>un camino</em></h2>
        <p>{{ LECCIONES.length }} lecciones que se apoyan unas en otras. Cada una explica una idea, la hace sonar y la pone a prueba.</p>
      </div>
      <ol class="cursos">
        <li v-for="c in CURSOS" :key="c.id" v-aparece :style="{ '--c': AREAS[c.area].color }">
          <p class="cursos__nivel">{{ c.nivel }}</p>
          <h3 class="titulo-m">{{ c.titulo }}</h3>
          <p class="cursos__resumen">{{ c.resumen }}</p>
          <p class="cursos__pie">
            <RouterLink v-if="c.lecciones[0]" class="enlace-sub enlace-flecha" :to="`/leccion/${(c.lecciones.find((l) => !leccionHecha(l.id)) ?? c.lecciones[0]).id}`"><span>{{ hechas(c) ? 'Seguir' : 'Empezar' }}</span><Icono n="flecha" /></RouterLink>
            <span class="nota-menor">{{ hechas(c) ? `${hechas(c)} de ${c.lecciones.length} hechas` : `${c.lecciones.length} lecciones` }}</span>
          </p>
        </li>
      </ol>
    </div>
  </section>

  <section class="seccion tintada">
    <div class="contenedor dos-columnas">
      <div v-aparece>
        <h2 class="titulo-l">Analizar <em>tocando</em> la partitura</h2>
        <p class="entrada">{{ PIEZAS.length }} piezas con los acordes, las cadencias y las frases en blanco. Pulsa un hueco, escucha ese acorde y pon su cifrado. Si te atascas, las pistas te llevan paso a paso.</p>
        <p><RouterLink class="boton" to="/analisis"><span>Abrir el banco de análisis</span><Icono n="flecha" /></RouterLink></p>
      </div>
      <ul class="lista-piezas" v-aparece="120">
        <li v-for="p in PIEZAS.filter((x) => ['oda-a-la-alegria', 'los-peces-en-el-rio', 'sonata-k331', 'preludio-en-do-mayor', 'coral-cromatico'].includes(x.id))" :key="p.id">
          <RouterLink :to="`/analisis/${p.id}`"><strong>{{ p.titulo }}</strong><span>{{ p.autor }}</span></RouterLink>
        </li>
      </ul>
    </div>
  </section>

  <section class="seccion">
    <div class="contenedor dos-columnas dos-columnas--texto-dcha">
      <div class="practica-portada" v-aparece>
        <dl>
          <div><dt>Leer</dt><dd>Notas, figuras, armaduras, intervalos</dd></div>
          <div><dt>Escuchar</dt><dd>Ritmos, melodías, acordes, progresiones</dd></div>
          <div><dt>Escribir</dt><dd>Intervalos y tríadas sobre el pentagrama</dd></div>
          <div><dt>Corregir</dt><dd>Quintas paralelas, sensibles sin resolver, duplicaciones</dd></div>
        </dl>
      </div>
      <div v-aparece="120">
        <h2 class="titulo-l">Práctica <em>sin repetir</em></h2>
        <p class="entrada">{{ Object.keys(GENERADORES).length }} ejercicios que componen sus propias preguntas. Cada acorde, cada cadencia y cada error de conducción se escriben en el momento, y cada fallo viene con su explicación.</p>
        <p><RouterLink class="boton claro" to="/practica"><span>Elegir un ejercicio</span><Icono n="flecha" /></RouterLink></p>
      </div>
    </div>
  </section>

  <section v-if="EPOCAS.length" class="seccion epocas-portada">
    <div class="contenedor">
      <div class="cabecera-seccion" v-aparece>
        <h2 class="titulo-l">De Seikilos <em>al sintetizador</em></h2>
        <p>{{ EPOCAS.length }} capítulos de historia de la música, con qué escuchar en cada época y un capítulo dedicado a la música tradicional española.</p>
      </div>
      <ol class="cinta">
        <li v-for="e in EPOCAS" :key="e.id"><RouterLink :to="`/historia/${e.id}`"><span class="cinta__anio">{{ siglo(e.desde) }}</span><strong>{{ e.nombre }}</strong></RouterLink></li>
      </ol>
    </div>
  </section>
</template>

<style>
.portada { padding: clamp(2.4rem, 6vw, 4.8rem) 0 clamp(2.5rem, 5vw, 4rem); border-bottom: 1px solid var(--linea); }
.portada__rejilla { display: grid; grid-template-columns: minmax(0, 0.85fr) minmax(0, 1fr); gap: clamp(2rem, 5vw, 4.5rem); align-items: center; }
.portada h1 em { white-space: nowrap; }
.portada__texto .entrada { margin-top: 1.4rem; }
@media (max-width: 560px) { .cinta { grid-auto-columns: 8.4rem; } }
.portada__botones { display: flex; flex-wrap: wrap; gap: 0.8rem; margin-top: 1.8rem; }

.demo .antetitulo { margin-bottom: 0.6rem; }
.demo__opciones { display: flex; flex-wrap: wrap; gap: 0.1rem 1.2rem; }
.demo__opciones button { position: relative; padding: 0.35rem 0; border: 0; background: none; color: var(--suave); font-weight: 600; font-size: 0.98rem; cursor: pointer; }
.demo__opciones button::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: var(--oro); transform: scaleX(0); transform-origin: left; transition: transform 0.25s var(--suavizado); }
.demo__opciones button:hover { color: var(--tinta); }
.demo__opciones button[aria-selected='true'] { color: var(--tinta); }
.demo__opciones button[aria-selected='true']::after { transform: scaleX(1); }
.demo__partitura { margin: 0.8rem 0 0.9rem; }
.demo__partitura .partitura__marco { box-shadow: var(--sombra); }
.demo__texto { margin: 0; font-size: 0.98rem; min-height: 4.9em; }

.cabecera-seccion { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 24rem); gap: 1rem 3rem; align-items: end; margin-bottom: 2.4rem; }
.cabecera-seccion p { margin: 0; }
.cursos { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 2rem clamp(1.2rem, 3vw, 2.4rem); }
.cursos li { display: flex; flex-direction: column; padding-top: 1rem; border-top: 3px solid var(--c); }
.cursos__nivel { margin: 0 0 0.3rem; font-family: var(--serif); font-style: italic; font-size: 1.1rem; color: var(--c); }
.cursos__resumen { margin: 0.7rem 0 1.2rem; font-size: 0.98rem; }
.cursos__pie { margin: auto 0 0; display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 0.3rem 1rem; }

.dos-columnas { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 2.5rem clamp(2rem, 6vw, 6rem); align-items: center; }
.dos-columnas .entrada { margin: 1rem 0 1.6rem; }
.lista-piezas { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--linea-fuerte); }
.lista-piezas a { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 0 1.2rem; padding: 0.75rem 0; border-bottom: 1px solid var(--linea-fuerte); text-decoration: none; }
.lista-piezas strong { font-family: var(--serif); font-weight: 400; font-size: 1.45rem; line-height: 1.2; color: var(--tinta); }
.lista-piezas span { font-size: 0.93rem; color: var(--suave); }
.lista-piezas a:hover strong { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 0.18em; }

.practica-portada dl { margin: 0; }
.practica-portada dl > div { display: grid; grid-template-columns: 8rem minmax(0, 1fr); gap: 1rem; align-items: baseline; padding: 0.85rem 0; border-bottom: 1px solid var(--linea); }
.practica-portada dl > div:first-child { border-top: 1px solid var(--linea); }
.practica-portada dt { font-family: var(--serif); font-style: italic; font-size: 1.5rem; line-height: 1.1; color: var(--a-practica); }
.practica-portada dd { margin: 0; }

.epocas-portada { border-top: 1px solid var(--linea); padding-bottom: 1rem; }
.cinta { list-style: none; margin: 0; padding: 6px 0 0.6rem; display: grid; grid-auto-flow: column; grid-auto-columns: minmax(7rem, 1fr); overflow-x: auto; scrollbar-width: thin; }
.cinta li { border-top: 1px solid var(--linea-fuerte); }
.cinta a { position: relative; display: grid; gap: 0.15rem; padding: 1.1rem 1rem 0.6rem 0; text-decoration: none; height: 100%; align-content: start; }
.cinta a::before { content: ''; position: absolute; top: -6px; left: 0; width: 11px; height: 11px; background: var(--a-historia); border-radius: 50% 12% 50% 50%; transition: transform 0.2s var(--suavizado); }
.cinta a:hover::before { transform: scale(1.5); }
.cinta__anio { font-family: var(--serif); font-style: italic; font-size: 1.1rem; color: var(--a-historia); }
.cinta strong { color: var(--tinta); font-size: 0.98rem; line-height: 1.3; }
.cinta a:hover strong { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 0.2em; }

@media (max-width: 1000px) { .cursos { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 900px) {
  .portada__rejilla, .dos-columnas, .cabecera-seccion { grid-template-columns: minmax(0, 1fr); }
  .dos-columnas--texto-dcha > :last-child { order: -1; }
}
@media (max-width: 560px) { .cursos { grid-template-columns: minmax(0, 1fr); } .practica-portada dl > div { grid-template-columns: 6.5rem minmax(0, 1fr); } .practica-portada dt { font-size: 1.3rem; } }
</style>
