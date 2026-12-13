<script setup>
import { computed } from 'vue'
import { mdiArrowRight, mdiArrowTopRight } from '@mdi/js'
import AppIcon from '@/components/AppIcon.vue'
import ContourField from '@/components/ContourField.vue'
import CountUp from '@/components/CountUp.vue'
import RelationMark from '@/components/RelationMark.vue'
import SoundMap from '@/components/SoundMap.vue'
import WaveRule from '@/components/WaveRule.vue'
import { PIECES, TARGETS, mainAnchor, mainPlace, mapPoints } from '@/data'
import { RELATIONS, RELATION_ORDER } from '@/data/vocabulary'
import { SECTIONS } from '@/utils/sections'

const headline = ['Patrimonio', 'musical']
const headlineEnd = ['de', 'tradición', 'oral']

// The plate of the hero: three hills and a listening point on each. It is a
// drawing, not the map: the real one comes right below.
const plateHills = [
  { cx: 170, cy: 180, rings: 9, r0: 12, step: 19, seed: 5, wobble: 0.24 },
  { cx: 404, cy: 250, rings: 8, r0: 12, step: 19, seed: 23, wobble: 0.22, squash: 0.86 },
  { cx: 286, cy: 424, rings: 7, r0: 12, step: 19, seed: 61, wobble: 0.2 },
]
const spots = [
  { x: 30.4, y: 32.1, name: 'Peña de Francia', relations: ['mentioned', 'performed'], color: 'var(--rel-mentioned)' },
  { x: 72.1, y: 44.6, name: 'Mogarraz', relations: ['collected', 'mentioned', 'performed'], color: 'var(--rel-performed)' },
  { x: 51.1, y: 75.7, name: 'La Alberca', relations: ['collected', 'performed'], color: 'var(--rel-collected)' },
]

const points = mapPoints()
const relations = RELATION_ORDER.map((key) => RELATIONS[key])

const figures = [
  { value: TARGETS.pieces, label: 'piezas en el cancionero', color: 'var(--vitor)' },
  { value: TARGETS.stops, label: 'puntos de escucha en la ruta', color: 'var(--stone)' },
  { value: TARGETS.situations, label: 'situaciones de aprendizaje', color: 'var(--heather)' },
]

const doors = [
  { key: 'map', title: 'Mapa', text: 'Todas las piezas sobre el territorio. Elige un lugar y mira qué se cantaba allí, o qué canción lo nombra.', to: { name: 'map' }, seed: 12 },
  { key: 'songbook', title: 'Cancionero', text: 'Las piezas una a una: grabación, partitura, letra anotada y variantes.', to: { name: 'songbook' }, seed: 31 },
  { key: 'route', title: 'Ruta', text: 'Ocho puntos de escucha señalizados. En cada uno, un código QR y la canción de ese sitio.', to: { name: 'route' }, seed: 47 },
  { key: 'classroom', title: 'Aula', text: 'Cada canción, lista para la pantalla de clase, y seis situaciones de aprendizaje para 5.º y 6.º de Primaria y para ESO.', to: { name: 'classroom' }, seed: 73 },
// only the two colours: a section also has a `text`, which would replace the door's own
].map((door) => ({ ...door, color: SECTIONS[door.key].color, on: SECTIONS[door.key].on }))

const featured = computed(() => PIECES.slice(0, 4).map((piece, i) => ({ piece, place: mainPlace(piece), relation: mainAnchor(piece).relation, seed: i + 4 })))
</script>

<template>
  <div class="home">
    <!-- Hero -->
    <section class="intro">
      <div class="intro__copy">
        <p class="intro__kicker">Proyecto ALFA, del grupo DIDEROT</p>
        <h1 class="cs-display intro__title">
          <!-- Each word rises on its own, so the words are separate boxes with no
               space between them: a screen reader gets the sentence whole. -->
          <span class="cs-sr">{{ [...headline, ...headlineEnd].join(' ') }}</span>
          <span aria-hidden="true">
            <span v-for="(word, i) in headline" :key="i" class="intro__word" :style="{ '--i': i }">{{ word }}</span>
            <em><span v-for="(word, i) in headlineEnd" :key="`e${i}`" class="intro__word" :style="{ '--i': headline.length + i }">{{ word }}</span></em>
          </span>
        </h1>
        <WaveRule mode="draw" :width="230" :height="22" color="var(--vitor)" :seed="8" :delay="650" />
        <p class="cs-lead intro__lead">Un mapa para escuchar la música de tradición oral de Salamanca: dónde se recogió cada pieza, qué lugares nombra su letra y dónde se cantaba.</p>
        <div class="intro__actions">
          <router-link :to="{ name: 'map' }" class="cs-btn cs-btn--solid">Abrir el mapa <AppIcon :path="mdiArrowRight" :size="18" /></router-link>
          <router-link :to="{ name: 'route' }" class="cs-btn cs-btn--line">Recorrer la ruta</router-link>
        </div>
      </div>

      <figure class="plate" aria-hidden="true">
        <div class="plate__sheet">
          <ContourField class="plate__relief" :hills="plateHills" :width="560" :height="560" />
          <svg class="plate__route" viewBox="0 0 560 560" preserveAspectRatio="xMidYMid slice"><path d="M170 180C250 200 330 190 404 250S350 400 286 424" /></svg>
          <div v-for="(spot, i) in spots" :key="spot.name" class="spot" :style="{ left: `${spot.x}%`, top: `${spot.y}%`, '--c': spot.color, '--n': i }">
            <i class="spot__ping"></i><i class="spot__ping spot__ping--late"></i><i class="spot__dot"></i>
            <span class="spot__label"><RelationMark v-for="r in spot.relations" :key="r" :relation="r" :size="10" />{{ spot.name }}</span>
          </div>
          <span class="cs-data plate__corner plate__corner--tl">40° 31′ N</span>
          <span class="cs-data plate__corner plate__corner--br">6° 03′ O</span>
        </div>
        <figcaption class="cs-label">Lámina de ejemplo: Sierra de Francia</figcaption>
      </figure>
    </section>

    <!-- The idea of the project in three symbols -->
    <section class="ways" aria-labelledby="ways-title">
      <div class="ways__head">
        <h2 id="ways-title" class="cs-display ways__title">Tres maneras de <em>situar</em> una canción</h2>
        <p class="ways__text">Una canción no vive solo donde alguien la grabó. Por eso aquí cada pieza puede tener varios lugares, y el mapa dice qué la une a cada uno.</p>
      </div>
      <ul class="ways__list">
        <li v-for="(relation, i) in relations" :key="relation.key" v-reveal="i * 110" class="way">
          <RelationMark :relation="relation.key" :size="40" />
          <h3 class="cs-display way__title">{{ relation.label }}</h3>
          <p>{{ relation.description }}</p>
        </li>
      </ul>
    </section>

    <!-- The real map -->
    <section class="preview" aria-labelledby="preview-title">
      <div class="preview__frame" v-reveal.scale>
        <SoundMap :points="points" :interactive="false" :max-zoom="10" />
        <div class="preview__card cs-card">
          <h2 id="preview-title" class="cs-display preview__title">El cancionero, sobre el terreno</h2>
          <ul class="preview__key">
            <li v-for="relation in relations" :key="relation.key"><RelationMark :relation="relation.key" :size="13" />{{ relation.label }}</li>
            <li><b class="cs-data preview__stop">3</b>Punto de escucha de la ruta</li>
          </ul>
          <router-link :to="{ name: 'map' }" class="cs-btn cs-btn--ink cs-btn--small">Abrir el mapa <AppIcon :path="mdiArrowRight" :size="16" /></router-link>
        </div>
      </div>
    </section>

    <!-- Figures -->
    <section class="figures" aria-labelledby="figures-title">
      <h2 id="figures-title" class="cs-label figures__title">Lo que habrá cuando acabe 2027</h2>
      <div class="figures__grid">
        <div v-for="figure in figures" :key="figure.label" class="figure">
          <CountUp :value="figure.value" class="cs-display figure__number" />
          <span class="figure__label"><i :style="{ background: figure.color }"></i>{{ figure.label }}</span>
        </div>
      </div>
    </section>

    <!-- The four doors -->
    <nav class="doors" aria-label="Secciones">
      <router-link v-for="door in doors" :key="door.key" :to="door.to" class="door" :style="{ '--c': door.color, '--on': door.on }">
        <div class="door__relief" aria-hidden="true"><ContourField :hills="[{ cx: 430, cy: 130, rings: 11, r0: 14, step: 20, seed: door.seed, wobble: 0.24 }]" :width="600" :height="300" /></div>
        <span class="door__arrow"><AppIcon :path="mdiArrowTopRight" :size="24" /></span>
        <span class="cs-display door__title">{{ door.title }}</span>
        <span class="door__text">{{ door.text }}</span>
      </router-link>
    </nav>

    <!-- A few pieces -->
    <section class="first" aria-labelledby="first-title">
      <div class="first__head">
        <h2 id="first-title" class="cs-display first__title">Para empezar a escuchar</h2>
        <router-link :to="{ name: 'songbook' }" class="cs-link first__all">Todo el cancionero</router-link>
      </div>
      <div class="first__grid">
        <router-link v-for="(item, i) in featured" :key="item.piece.code" v-reveal="i * 90" :to="{ name: 'piece', params: { code: item.piece.code } }" class="song cs-hover">
          <WaveRule mode="static" :width="150" :height="30" :seed="item.seed" color="var(--line)" class="song__wave" />
          <span class="cs-display song__title">{{ item.piece.title }}</span>
          <span class="song__place"><RelationMark :relation="item.relation" :size="11" />{{ item.place.name }}</span>
          <span class="song__kind"><span class="cs-label">{{ item.piece.genre }}</span><span class="cs-data">{{ item.piece.code }}</span></span>
        </router-link>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home { display: flex; flex-direction: column; }

/* ---------- hero ---------- */
.intro { display: grid; grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr); align-items: center; gap: 40px 56px; padding: 56px var(--gutter) 72px; }
.intro__copy { display: flex; flex-direction: column; align-items: flex-start; gap: 22px; }
.intro__kicker { padding-left: 12px; border-left: 3px solid var(--vitor); color: var(--muted); font-size: 15px; font-weight: 500; animation: cs-rise 0.6s var(--ease) both; }
.intro__title { font-size: clamp(54px, 8.4vw, 132px); line-height: 0.94; }
.intro__title em { display: block; color: var(--vitor); }
.intro__word { display: inline-block; margin-right: 0.22em; animation: cs-rise 0.75s var(--ease) both; animation-delay: calc(90ms + var(--i) * 70ms); }
.intro__lead { animation: cs-rise 0.7s var(--ease) 0.6s both; }
.intro__actions { display: flex; flex-wrap: wrap; gap: 12px; animation: cs-rise 0.7s var(--ease) 0.75s both; }
.intro__actions .cs-btn--solid { background: var(--vitor-fill); color: var(--on-fill); }

.plate { display: flex; flex-direction: column; gap: 10px; justify-self: end; width: 100%; max-width: 560px; animation: cs-rise 0.9s var(--ease) 0.25s both; }
.plate figcaption { color: var(--muted); font-size: 15.5px; text-align: right; }
.plate__sheet { position: relative; aspect-ratio: 1; overflow: hidden; border: 1.5px solid var(--ink); border-radius: 6px; background: var(--surface); box-shadow: 10px 10px 0 var(--soft); }
.plate__relief { position: absolute; inset: 0; color: var(--muted); }
.plate__route { position: absolute; inset: 0; width: 100%; height: 100%; }
.plate__route path { fill: none; stroke: var(--ink); stroke-width: 2; stroke-dasharray: 1 8; stroke-linecap: round; }
.plate__corner { position: absolute; padding: 3px 7px; background: var(--surface); color: var(--muted); font-size: 11.5px; }
.plate__corner--tl { left: 10px; top: 10px; }
.plate__corner--br { right: 10px; bottom: 10px; }

.spot { position: absolute; width: 0; height: 0; }
.spot__dot { position: absolute; left: -9px; top: -9px; width: 18px; height: 18px; border: 3px solid var(--surface); border-radius: 50%; background: var(--c); box-shadow: 0 0 0 1.5px var(--ink); animation: cs-pop 0.5s var(--spring) both; animation-delay: calc(700ms + var(--n) * 180ms); }
.spot__ping { position: absolute; left: -46px; top: -46px; width: 92px; height: 92px; border: 2px solid var(--c); border-radius: 50%; opacity: 0; animation: cs-ping 3s var(--ease) infinite; animation-delay: calc(1100ms + var(--n) * 700ms); }
.spot__ping--late { animation-delay: calc(2600ms + var(--n) * 700ms); }
.spot__label { position: absolute; left: 16px; top: -14px; display: inline-flex; align-items: center; gap: 5px; padding: 4px 9px; border: 1px solid var(--ink); border-radius: 3px; background: var(--surface); font: 600 13px var(--sans); white-space: nowrap; animation: cs-rise 0.5s var(--ease) both; animation-delay: calc(900ms + var(--n) * 180ms); }
.spot:nth-of-type(2) .spot__label { left: auto; right: 16px; }

/* ---------- three ways ---------- */
.ways { display: flex; flex-direction: column; gap: 44px; padding: 72px var(--gutter) 80px; border-top: 1px solid var(--line); }
.ways__head { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: end; gap: 20px 56px; }
.ways__title { font-size: clamp(36px, 4.6vw, 64px); }
.ways__title em { color: var(--river); }
.ways__text { max-width: 34em; color: var(--muted); font-size: 18px; }
.ways__list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0; margin: 0; padding: 0; list-style: none; border-top: 1.5px solid var(--ink); }
.way { display: flex; flex-direction: column; align-items: flex-start; gap: 14px; padding: 28px 32px 8px 0; }
.way + .way { padding-left: 32px; border-left: 1px solid var(--line); }
.way__title { font-size: clamp(24px, 2.4vw, 32px); font-weight: 520; }
.way p { color: var(--muted); }

/* ---------- map preview ---------- */
.preview { padding: 0 var(--gutter) 88px; }
.preview__frame { position: relative; height: min(68vh, 600px); min-height: 440px; overflow: hidden; border: 1.5px solid var(--ink); border-radius: var(--radius); }
.preview__card { position: absolute; left: 20px; top: 20px; z-index: 500; display: flex; flex-direction: column; align-items: flex-start; gap: 16px; width: min(340px, calc(100% - 40px)); padding: 22px 24px; box-shadow: 0 18px 36px var(--shadow); }
.preview__title { font-size: 28px; font-weight: 540; line-height: 1.08; }
.preview__key { display: flex; flex-direction: column; gap: 8px; margin: 0; padding: 0; list-style: none; font-size: 15px; }
.preview__key li { display: flex; align-items: center; gap: 10px; }
.preview__stop { display: inline-flex; align-items: center; justify-content: center; width: 18px; height: 18px; margin: 0 -2.5px; border-radius: 50%; background: var(--ink); color: var(--paper); font-size: 10.5px; font-weight: 700; }

/* ---------- figures ---------- */
.figures { display: flex; flex-direction: column; gap: 32px; padding: 64px var(--gutter) 72px; background: var(--deep); color: var(--on-deep); }
.figures__title { color: var(--on-deep-muted); font-size: 21px; }
.figures__grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px; }
.figure { display: flex; flex-direction: column; gap: 12px; padding-top: 20px; border-top: 1px solid var(--deep-line); }
.figure__number { font-size: clamp(84px, 12vw, 180px); font-weight: 480; line-height: 0.82; letter-spacing: -0.04em; }
.figure__label { display: flex; align-items: center; gap: 10px; font-size: 17px; }
.figure__label i { flex-shrink: 0; width: 11px; height: 11px; border-radius: 50%; }

/* ---------- doors ---------- */
.doors { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.door { position: relative; display: flex; flex-direction: column; gap: 14px; min-height: 320px; padding: 36px var(--gutter) 40px; overflow: hidden; background: var(--c); color: var(--on); text-decoration: none; }
.door__relief { position: absolute; inset: 0; opacity: 0.16; transform: scale(1.02); transition: opacity 0.5s var(--ease), transform 0.9s var(--ease); }
.door:hover .door__relief { opacity: 0.38; transform: scale(1.1); }
.door__arrow { position: relative; align-self: flex-end; display: flex; align-items: center; justify-content: center; width: 52px; height: 52px; border: 1.5px solid currentColor; border-radius: var(--radius); transition: background-color 0.25s var(--ease), color 0.25s var(--ease); }
.door__arrow :deep(svg) { transition: transform 0.35s var(--spring); }
.door:hover .door__arrow { background: var(--on); color: var(--c); }
.door:hover .door__arrow :deep(svg) { transform: translate(3px, -3px); }
.door__title { position: relative; margin-top: auto; font-size: clamp(48px, 6vw, 84px); }
.door__text { position: relative; max-width: 30em; font-size: 18px; line-height: 1.45; }

/* ---------- first pieces ---------- */
.first { display: flex; flex-direction: column; gap: 36px; padding: 88px var(--gutter) 96px; }
.first__head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 12px; }
.first__title { font-size: clamp(36px, 4.6vw, 64px); }
.first__all { color: var(--vitor); font-size: 16px; font-weight: 600; }
.first__grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 36px; }
.song { display: flex; flex-direction: column; gap: 10px; padding-top: 18px; border-top: 1.5px solid var(--ink); color: var(--ink); text-decoration: none; }
.song__wave { transition: color 0.3s var(--ease); }
.song:hover .song__wave { color: var(--vitor) !important; }
.song__title { font-size: 30px; font-weight: 540; line-height: 1.05; transition: color 0.25s var(--ease); }
.song:hover .song__title { color: var(--vitor); }
.song__place { display: flex; align-items: center; gap: 8px; font-size: 16px; }
.song__kind { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 12px; color: var(--muted); }

@media (max-width: 1000px) {
  .intro { grid-template-columns: minmax(0, 1fr); padding-bottom: 56px; }
  .plate { justify-self: center; max-width: 460px; }
  .ways__head { grid-template-columns: minmax(0, 1fr); }
  .ways__list, .figures__grid, .doors { grid-template-columns: minmax(0, 1fr); }
  .way, .way + .way { padding: 24px 0 20px; border-left: none; }
  .way + .way { border-top: 1px solid var(--line); }
  .first__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .door { min-height: 250px; }
}
@media (max-width: 620px) {
  .first__grid { grid-template-columns: minmax(0, 1fr); }
  .preview__frame { height: auto; min-height: 0; display: flex; flex-direction: column-reverse; }
  .preview__frame :deep(.cs-map) { height: 320px; }
  .preview__card { position: static; width: auto; border: none; border-bottom: 1px solid var(--line); border-radius: 0; box-shadow: none; }
  .spot__label { font-size: 12px; }
}
</style>
