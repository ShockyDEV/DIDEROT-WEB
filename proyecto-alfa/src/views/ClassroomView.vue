<script setup>
import { computed, ref } from 'vue'
import { mdiAccountGroupOutline, mdiArrowRight, mdiArrowTopRight, mdiHumanMaleBoard, mdiMagnify, mdiPlay } from '@mdi/js'
import AppIcon from '@/components/AppIcon.vue'
import PageHero from '@/components/PageHero.vue'
import { PIECES, SITUATIONS, TARGETS, getSituation, mainPlace, piecesOfSituation, searchPieces } from '@/data'
import { CONDITIONS, DEFINITION, PHASES, SOURCES, STRUCTURE } from '@/data/curriculum'
import { STAGES } from '@/data/vocabulary'

// The classroom door of the web. Two things are done from here:
//   find a song and put it on the screen of the class (it is a resource by
//   itself, with or without a learning situation around it)
//   open one of the six learning situations, in the part for the class or
//   in the part for the teacher
const search = ref('')
const hits = computed(() => searchPieces(search.value).map((piece) => ({ piece, place: mainPlace(piece), situation: getSituation(piece.situation) })))

const stage = ref('')
const list = computed(() => SITUATIONS.filter((s) => !stage.value || s.stage === stage.value).map((s) => ({ ...s, pieces: piecesOfSituation(s.id) })))
const laws = Object.values(SOURCES)
</script>

<template>
  <div>
    <PageHero title="Aula" :kicker="`${TARGETS.situations} situaciones de aprendizaje para Primaria y ESO`" lead="Las canciones del cancionero, listas para la pantalla de clase, y seis situaciones de aprendizaje que las usan como recurso." :seed="52" />

    <section class="cs-page finder" aria-labelledby="finder-title">
      <div class="head">
        <h2 id="finder-title" class="cs-display head__title">Una canción para <em>la clase</em></h2>
        <p>Busca una pieza y ábrela en el ordenador del aula: la grabación, la letra en grande y sus lugares en el mapa, sin nada más alrededor.</p>
      </div>

      <label class="finder__search">
        <AppIcon :path="mdiMagnify" :size="22" />
        <span class="cs-sr">Buscar una canción</span>
        <input v-model="search" type="search" placeholder="Título, pueblo o palabras de la letra">
      </label>
      <p class="cs-label finder__count" aria-live="polite">{{ hits.length === 1 ? '1 pieza' : `${hits.length} piezas` }}<template v-if="!search.trim() && PIECES.length < TARGETS.pieces"> de ejemplo, de las {{ TARGETS.pieces }} previstas</template></p>

      <ul class="hits">
        <li v-for="hit in hits" :key="hit.piece.code">
          <router-link :to="{ name: 'piece-class', params: { code: hit.piece.code } }" class="hit">
            <span class="hit__play"><AppIcon :path="mdiPlay" :size="22" /></span>
            <span class="hit__main">
              <span class="cs-display hit__title">{{ hit.piece.title }}</span>
              <span class="hit__meta">{{ hit.piece.genre }}, {{ hit.place.name }}</span>
            </span>
            <span v-if="hit.situation" class="cs-label hit__sa" :title="`Se usa en la situación «${hit.situation.title}»`">Situación {{ hit.situation.n }}</span>
          </router-link>
        </li>
      </ul>
      <p v-if="!hits.length" class="empty">Ninguna pieza coincide. Prueba con otra palabra.</p>
    </section>

    <section class="cs-page sits" aria-labelledby="sits-title">
      <div class="head">
        <h2 id="sits-title" class="cs-display head__title">Situaciones de <em>aprendizaje</em></h2>
        <p>Cada una parte de un reto y de unas canciones del mapa. Tiene dos partes, y se entra por la que haga falta.</p>
      </div>

      <dl class="faces">
        <div>
          <dt><AppIcon :path="mdiAccountGroupOutline" :size="20" />Para el alumnado</dt>
          <dd>Lo que se hace en clase: el reto, las canciones y las tareas, fase a fase. Pensada para proyectarla.</dd>
        </div>
        <div>
          <dt><AppIcon :path="mdiHumanMaleBoard" :size="20" />Para el profesorado</dt>
          <dd>La situación completa, con los apartados que pide el currículo de Castilla y León: fundamentación, metodología, evaluación.</dd>
        </div>
      </dl>

      <div class="pick" role="group" aria-label="Etapa">
        <button type="button" :aria-pressed="String(!stage)" @click="stage = ''">Todas</button>
        <button v-for="(label, key) in STAGES" :key="key" type="button" :aria-pressed="String(stage === key)" @click="stage = stage === key ? '' : key">{{ label }}</button>
      </div>

      <ol class="grid">
        <li v-for="(s, i) in list" :id="s.id" :key="s.id" v-reveal="Math.min(i, 5) * 70" class="sit">
          <div class="sit__top">
            <span class="cs-label sit__n">Situación {{ s.n }}</span>
            <span class="cs-chip sit__stage">{{ STAGES[s.stage] }}</span>
          </div>
          <h3 class="cs-display sit__title">{{ s.title }}</h3>
          <p class="cs-label sit__area">{{ s.area }}</p>
          <p class="cs-display sit__challenge">{{ s.challenge }}</p>
          <ul class="sit__pieces">
            <li v-for="piece in s.pieces" :key="piece.code"><span>{{ piece.title }}</span><span>{{ mainPlace(piece).name }}</span></li>
          </ul>
          <div class="sit__go">
            <router-link :to="{ name: 'situation', params: { id: s.id } }" class="cs-btn cs-btn--small cs-btn--solid">Para el alumnado<AppIcon :path="mdiArrowRight" :size="16" /></router-link>
            <router-link :to="{ name: 'situation-teacher', params: { id: s.id } }" class="cs-btn cs-btn--small cs-btn--line">Para el profesorado</router-link>
          </div>
        </li>
      </ol>
      <p class="sits__note">Las seis son de ejemplo, como las piezas: enseñan cómo quedará cada parte. Cuántas van a Primaria y cuántas a ESO también está por decidir.</p>
    </section>

    <section class="frame" aria-labelledby="frame-title">
      <div class="head">
        <h2 id="frame-title" class="cs-display head__title">Cómo está hecha una <em>situación</em></h2>
        <p>{{ DEFINITION }} <span class="frame__ref">(Artículo 14 de los decretos 38/2022 y 39/2022 de Castilla y León.)</span></p>
      </div>

      <div class="frame__cols">
        <div v-reveal>
          <h3 class="cs-label">Tiene que ser</h3>
          <ul class="frame__list">
            <li v-for="c in CONDITIONS" :key="c.key"><strong class="cs-display">{{ c.label }}</strong><span>{{ c.text }}</span></li>
          </ul>
        </div>
        <div v-reveal="80">
          <h3 class="cs-label">Se desarrolla en tres fases</h3>
          <ol class="frame__list">
            <li v-for="p in PHASES" :key="p.key"><strong class="cs-display">{{ p.label }}</strong><span><em>{{ p.question }}</em> {{ p.text }}</span></li>
          </ol>
        </div>
        <div v-reveal="160">
          <h3 class="cs-label">Y se escribe en siete apartados</h3>
          <ol class="frame__list frame__list--short">
            <li v-for="(s, i) in STRUCTURE" :key="s.key"><span class="cs-data frame__n">{{ i + 1 }}.</span><span>{{ s.title }}</span></li>
          </ol>
        </div>
      </div>

      <div class="law">
        <h3 class="cs-label">Normativa consultada</h3>
        <ul>
          <li v-for="law in laws" :key="law.name">
            <a :href="law.url" target="_blank" rel="noopener">{{ law.name }}<AppIcon :path="mdiArrowTopRight" :size="15" /></a>
            <span>{{ law.note }}</span>
          </li>
        </ul>
        <p class="law__note"><span>El acta del proyecto habla de «secuencias didácticas». En el currículo vigente lo que programa el profesorado es la situación de aprendizaje, y el anexo II.C de ambos decretos llama «secuencia didáctica o de aprendizaje» a su desarrollo en esas tres fases. Esta web sigue los decretos.</span></p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.head { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: end; gap: 16px 56px; margin-bottom: 32px; }
.head__title { font-size: clamp(34px, 4.2vw, 58px); }
.head__title em { color: var(--heather); }
.head p { max-width: 36em; }

.finder { padding-bottom: 40px; }
.finder__search { display: flex; align-items: center; gap: 14px; padding: 0 20px; border: 1.5px solid var(--ink); border-radius: var(--radius); background: var(--surface); color: var(--muted); transition: box-shadow 0.2s var(--ease); }
.finder__search:focus-within { box-shadow: 0 0 0 4px var(--heather-tint); }
.finder__search input { flex: 1; min-width: 0; padding: 18px 0; border: none; outline: none; background: transparent; color: var(--ink); font: 500 clamp(17px, 1.6vw, 21px) var(--sans); }
.finder__count { margin: 18px 0 12px; color: var(--muted); }
.hits { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 330px), 1fr)); gap: 12px; margin: 0; padding: 0; list-style: none; }
.hit { display: grid; grid-template-columns: 48px minmax(0, 1fr) auto; align-items: center; gap: 14px; height: 100%; padding: 14px 18px 14px 14px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--surface); text-decoration: none; transition: border-color 0.2s var(--ease), transform 0.2s var(--ease), box-shadow 0.2s var(--ease); }
.hit:hover { border-color: var(--heather); transform: translateY(-2px); box-shadow: 0 12px 26px rgba(118, 71, 132, 0.14); }
.hit__play { display: flex; align-items: center; justify-content: center; width: 48px; height: 48px; border-radius: 50%; background: var(--heather-fill); color: var(--on-fill); transition: transform 0.2s var(--spring); }
.hit:hover .hit__play { transform: scale(1.08); }
.hit__main { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.hit__title { font-size: 23px; font-weight: 540; line-height: 1.1; }
.hit__meta { color: var(--muted); font-size: 14.5px; }
.hit__sa { color: var(--heather); font-size: 15.5px; white-space: nowrap; }
.empty { padding: 28px 0; color: var(--muted); }

.sits { padding-top: 40px; }
.faces { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 56px; margin: 0 0 32px; }
.faces > div { display: flex; flex-direction: column; gap: 6px; padding: 18px 0 20px; border-top: 1.5px solid var(--ink); }
.faces dt { display: flex; align-items: center; gap: 10px; font-size: 18px; font-weight: 650; color: var(--heather); }
.faces dd { max-width: 34em; color: var(--muted); }

/* one stage out of three choices: words, and a line under the one that is on */
.pick { display: flex; flex-wrap: wrap; gap: 4px 26px; margin-bottom: 26px; border-bottom: 1px solid var(--line); }
.pick button { margin-bottom: -1px; padding: 8px 1px 9px; border: none; border-bottom: 3px solid transparent; background: transparent; color: var(--muted); font: 500 16px var(--sans); cursor: pointer; transition: border-color 0.2s var(--ease), color 0.2s var(--ease); }
.pick button:hover { color: var(--ink); }
.pick button[aria-pressed='true'] { border-bottom-color: var(--heather); color: var(--ink); font-weight: 700; }

.grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; margin: 0; padding: 0; list-style: none; }
.sit { display: flex; flex-direction: column; gap: 12px; padding: 26px 26px 24px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--surface); scroll-margin-top: 110px; transition: border-color 0.25s var(--ease), box-shadow 0.25s var(--ease); }
.sit:hover, .sit:target { border-color: var(--heather); box-shadow: 0 18px 36px rgba(118, 71, 132, 0.14); }
.sit__top { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 12px; padding-bottom: 12px; border-bottom: 1px solid var(--line); }
.sit__n { color: var(--heather); font-size: 19px; }
.sit__stage { color: var(--muted); }
.sit__title { margin-top: 4px; font-size: 32px; font-weight: 540; }
.sit__area { color: var(--heather); }
.sit__challenge { font-size: 21px; font-style: italic; font-weight: 400; line-height: 1.25; letter-spacing: -0.01em; color: var(--muted); }
.sit__pieces { display: flex; flex-direction: column; margin: auto 0 0; padding: 0; list-style: none; }
.sit__pieces li { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 2px 12px; padding: 10px 0; border-top: 1px solid var(--line); font-size: 15px; }
.sit__pieces li span:first-child { font-weight: 650; }
.sit__pieces li span:last-child { color: var(--muted); }
.sit__go { display: flex; flex-wrap: wrap; gap: 8px; padding-top: 14px; border-top: 1px solid var(--line); }
.sits__note { max-width: 62ch; margin-top: 24px; color: var(--muted); font-size: 15px; }

.frame { display: flex; flex-direction: column; gap: 8px; padding: 72px var(--gutter) 96px; background: var(--heather-tint); }
.frame__ref { color: var(--muted); font-size: 15px; }
.frame__cols { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px 48px; }
.frame__cols h3 { padding-bottom: 12px; border-bottom: 1.5px solid var(--ink); color: var(--heather); }
.frame__list { display: flex; flex-direction: column; margin: 0; padding: 0; list-style: none; }
.frame__list li { display: flex; flex-direction: column; gap: 3px; padding: 14px 0; border-bottom: 1px solid color-mix(in srgb, var(--heather) 26%, transparent); }
.frame__list strong { font-size: 23px; font-weight: 540; }
.frame__list span { font-size: 15.5px; }
.frame__list em { color: var(--heather); font-weight: 600; }
.frame__list--short li { flex-direction: row; align-items: baseline; gap: 14px; padding: 11px 0; }
.frame__n { min-width: 1.4em; color: var(--heather); font-size: 16px !important; font-weight: 700; }
.frame__list--short span:last-child { font-size: 17px; font-weight: 600; }

.law { display: flex; flex-direction: column; gap: 16px; margin-top: 44px; padding: 28px 30px 30px; border-radius: var(--radius); background: var(--surface); }
.law h3 { color: var(--heather); }
.law ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); gap: 18px 40px; margin: 0; padding: 0; list-style: none; }
.law li { display: flex; flex-direction: column; gap: 3px; }
.law a { display: inline-flex; align-items: center; gap: 6px; align-self: flex-start; font-weight: 650; text-underline-offset: 3px; }
.law li span { color: var(--muted); font-size: 14.5px; }
.law__note { padding-top: 16px; border-top: 1px solid var(--line); color: var(--muted); font-size: 15px; }
.law__note span { display: block; max-width: 78ch; }

@media (max-width: 1040px) { .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .frame__cols { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 680px) { .grid, .head, .faces, .frame__cols { grid-template-columns: minmax(0, 1fr); } .hit__sa { display: none; } .hit { grid-template-columns: 48px minmax(0, 1fr); } }
</style>
