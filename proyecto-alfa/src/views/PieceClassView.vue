<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { mdiCommentTextOutline, mdiFullscreen, mdiFullscreenExit } from '@mdi/js'
import AnnotatedText from '@/components/AnnotatedText.vue'
import AppIcon from '@/components/AppIcon.vue'
import AudioPlayer from '@/components/AudioPlayer.vue'
import PendingBox from '@/components/PendingBox.vue'
import PlaceTies from '@/components/PlaceTies.vue'
import SoundMap from '@/components/SoundMap.vue'
import { PIECES, getPiece, getSituation, placesOfPiece, relationsOf, stopNumber } from '@/data'
import { PLACE_TYPES } from '@/data/vocabulary'

// A piece on the classroom screen: the recording, the lyrics in big type and
// the map, with nothing else around. It is what a teacher opens on the
// computer of the class, alone or from a task of a learning situation.
const route = useRoute()
const router = useRouter()

const piece = computed(() => getPiece(route.params.code))
const places = computed(() => (piece.value ? placesOfPiece(piece.value) : []))
const situation = computed(() => (piece.value ? getSituation(piece.value.situation) : null))
const seed = computed(() => PIECES.indexOf(piece.value) + 4)

// What is in view. On a wide screen the lyrics are always there and this
// chooses between the map and the score; on a narrow one it is one of the
// three. A link can ask for one with ?ver=letra|mapa|partitura.
const VIEWS = [
  { key: 'letra', label: 'Letra' },
  { key: 'mapa', label: 'Mapa' },
  { key: 'partitura', label: 'Partitura' },
]
const view = computed(() => (VIEWS.some((v) => v.key === route.query.ver) ? route.query.ver : 'letra'))
const side = computed(() => (view.value === 'partitura' ? 'partitura' : 'mapa'))
const show = (key) => router.replace({ query: { ...route.query, ver: key } })

// The place that is open on the map: the main one until another is chosen,
// on the map itself or by its name in the lyrics
const chosen = ref(null)
watch(piece, () => { chosen.value = null })
const current = computed(() => places.value.find((p) => p.place.id === chosen.value) || places.value[0] || null)
function choose(id, fromLyrics = false) {
  chosen.value = id
  // on a narrow screen the map is behind its tab: bring it forward
  if (fromLyrics && view.value !== 'mapa') show('mapa')
}

const points = computed(() => places.value.map(({ place, anchors }) => ({ id: place.id, name: place.name, lat: place.coords[0], lng: place.coords[1], relations: relationsOf(anchors), stop: stopNumber(place.id) })))
const links = computed(() => {
  const [main, ...others] = places.value
  return main ? others.map((o) => ({ from: main.place.coords, to: o.place.coords, relation: o.anchors[0].relation })) : []
})

// The back row of a class reads the same lyrics: three sizes
const SIZES = ['clamp(20px, 1.7vw, 27px)', 'clamp(25px, 2.4vw, 38px)', 'clamp(30px, 3.2vw, 52px)']
const size = ref(1)
const notes = ref(true)

// Full screen takes this page only, without the header of the web
const root = ref(null)
const full = ref(false)
const canFull = ref(false)
const onFull = () => { full.value = document.fullscreenElement === root.value }
function toggleFull() {
  if (document.fullscreenElement) document.exitFullscreen()
  else root.value?.requestFullscreen?.().catch(() => {})
}
onMounted(() => {
  canFull.value = Boolean(document.fullscreenEnabled)
  document.addEventListener('fullscreenchange', onFull)
})
onBeforeUnmount(() => document.removeEventListener('fullscreenchange', onFull))

watchEffect(() => {
  if (piece.value) document.title = `${piece.value.title} en clase | Cartografía sonora`
})
</script>

<template>
  <div v-if="piece" ref="root" class="class" :class="[`class--${view}`, { 'is-full': full }]">
    <header class="top">
      <div class="top__title">
        <nav class="cs-label top__crumbs" aria-label="Ruta de navegación">
          <router-link :to="{ name: 'classroom' }">Aula</router-link>
          <template v-if="situation"><span>/</span><router-link :to="{ name: 'situation', params: { id: situation.id } }">{{ situation.title }}</router-link></template>
        </nav>
        <h1 class="cs-display top__name">{{ piece.title }}</h1>
        <p class="top__meta">{{ piece.genre }}, {{ places[0].place.name }}<template v-if="piece.sample">{{ ' ' }}<span class="cs-label">(pieza de ejemplo)</span></template></p>
      </div>

      <div class="tools" role="group" aria-label="Ajustes de la pantalla">
        <button type="button" class="tool" :disabled="size === 0" aria-label="Letra más pequeña" title="Letra más pequeña" @click="size -= 1"><span class="tool__a tool__a--small" aria-hidden="true">A</span></button>
        <button type="button" class="tool" :disabled="size === SIZES.length - 1" aria-label="Letra más grande" title="Letra más grande" @click="size += 1"><span class="tool__a" aria-hidden="true">A</span></button>
        <button type="button" class="tool tool--text" :aria-pressed="String(notes)" @click="notes = !notes"><AppIcon :path="mdiCommentTextOutline" :size="20" />Notas</button>
        <button v-if="canFull" type="button" class="tool tool--text" :aria-pressed="String(full)" @click="toggleFull"><AppIcon :path="full ? mdiFullscreenExit : mdiFullscreen" :size="22" />{{ full ? 'Salir' : 'Pantalla completa' }}</button>
      </div>
    </header>

    <div class="listen"><AudioPlayer :src="piece.audio" :seed="seed" large /></div>

    <div class="tabs tabs--narrow" role="group" aria-label="Qué se ve">
      <button v-for="v in VIEWS" :key="v.key" type="button" class="tab" :aria-pressed="String(view === v.key)" @click="show(v.key)">{{ v.label }}</button>
    </div>

    <div class="stage">
      <section class="words" aria-labelledby="words-title" :style="{ '--lyrics-size': SIZES[size] }">
        <h2 id="words-title" class="cs-label block-label">Letra</h2>
        <AnnotatedText :stanzas="piece.text" :notes="notes" pick :active="current?.place.id" @place="choose($event, true)" />
        <p class="hint">Los nombres subrayados son lugares: al tocarlos, se abren en el mapa.</p>
      </section>

      <div class="side">
      <div class="tabs tabs--wide" role="group" aria-label="Qué se ve junto a la letra">
        <button v-for="v in VIEWS.slice(1)" :key="v.key" type="button" class="tab" :aria-pressed="String(side === v.key)" @click="show(v.key)">{{ v.label }}</button>
      </div>

      <section v-show="side === 'mapa'" class="where" aria-labelledby="where-title">
        <h2 id="where-title" class="cs-sr">Sus lugares</h2>
        <div class="where__map"><SoundMap :points="points" :selected="current?.place.id" :links="links" :max-zoom="12" @select="choose($event)" /></div>
        <div v-if="current" class="where__place" aria-live="polite">
          <p class="cs-display where__name" :class="{ 'is-water': current.place.type === 'river' }">{{ current.place.name }}</p>
          <p class="cs-label where__type">{{ PLACE_TYPES[current.place.type] }}, {{ current.place.area }}<template v-if="current.main"> (anclaje principal)</template></p>
          <PlaceTies :anchors="current.anchors" full />
        </div>
        <ul v-if="places.length > 1" class="where__all" aria-label="Todos los lugares de la pieza">
          <li v-for="item in places" :key="item.place.id"><button type="button" class="cs-chip" :aria-pressed="String(item.place.id === current?.place.id)" @click="choose(item.place.id)">{{ item.place.name }}</button></li>
        </ul>
      </section>

      <section v-show="side === 'partitura'" class="score" aria-labelledby="score-title">
        <h2 id="score-title" class="cs-sr">Partitura</h2>
        <PendingBox v-if="!piece.score" label="Partitura pendiente" staff class="score__box" />
      </section>
      </div>
    </div>

    <footer class="foot cs-screen">
      <router-link :to="{ name: 'piece', params: { code: piece.code }, query: { modo: 'aula' } }">Ficha completa de la pieza</router-link>
      <router-link v-if="situation" :to="{ name: 'situation', params: { id: situation.id } }">Situación de aprendizaje: {{ situation.title }}</router-link>
      <router-link :to="{ name: 'classroom' }">Buscar otra canción</router-link>
    </footer>
  </div>

  <div v-else class="cs-page missing">
    <h1 class="cs-display">No hay ninguna pieza con ese código</h1>
    <router-link :to="{ name: 'classroom' }" class="cs-btn cs-btn--ink">Ir al aula</router-link>
  </div>
</template>

<style scoped>
.class { display: flex; flex-direction: column; flex: 1; gap: 22px; padding: 0 0 36px; background: var(--paper); }
/* in full screen the page is the whole screen and scrolls by itself */
.class.is-full { overflow: auto; }

.top { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px 32px; padding: 22px var(--gutter) 20px; background: var(--section); color: var(--on-section); }
.top__title { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.top__crumbs { display: flex; flex-wrap: wrap; gap: 8px; }
.top__crumbs a { color: inherit; text-underline-offset: 3px; }
.top__name { font-size: clamp(34px, 4.4vw, 64px); }
.top__meta { font-size: 17px; opacity: 0.92; }
.top__meta .cs-label { font-size: 17px; }

.tools { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.tool { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-width: 46px; height: 46px; padding: 0 12px; border: 1.5px solid currentColor; border-radius: var(--radius); background: transparent; color: inherit; font: 600 15px var(--sans); cursor: pointer; transition: background-color 0.2s var(--ease), color 0.2s var(--ease), opacity 0.2s var(--ease); }
.tool--text { padding: 0 18px 0 14px; }
.tool__a { font: 560 25px/1 var(--display); }
.tool__a--small { font-size: 16px; }
.tool:hover:not(:disabled) { background: rgba(255, 255, 255, 0.16); }
.tool:disabled { opacity: 0.4; cursor: not-allowed; }
.tool[aria-pressed='true'] { background: var(--on-section); color: var(--section); }

.listen { padding: 0 var(--gutter); }

/* the tabs: the three views on a narrow screen; on a wide one the lyrics stay
   and the second column chooses between the map and the score */
.tabs { display: flex; gap: 0 26px; border-bottom: 1px solid var(--line); }
.tabs--narrow { display: none; margin: 0 var(--gutter); }
.tabs--wide { margin-bottom: 16px; }
.tab { margin-bottom: -1px; padding: 8px 1px 9px; border: none; border-bottom: 3px solid transparent; background: transparent; color: var(--muted); font: 500 16px var(--sans); cursor: pointer; transition: border-color 0.2s var(--ease), color 0.2s var(--ease); }
.tab:hover { color: var(--ink); }
.tab[aria-pressed='true'] { border-bottom-color: var(--heather); color: var(--ink); font-weight: 700; }

.stage { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); align-items: start; gap: 28px 56px; padding: 0 var(--gutter); }
.block-label { display: flex; align-items: center; gap: 12px; margin-bottom: 18px; color: var(--section-text); font-size: 20px; }
.block-label::after { content: ''; flex: 1; height: 1px; background: var(--line); }
.hint { margin-top: 20px; color: var(--muted); font-size: 14.5px; }

/* (88px: clear of the header of the web, which stays on top) */
.side { position: sticky; top: 88px; min-width: 0; }
.is-full .side { top: 16px; }
.where { display: flex; flex-direction: column; }
.where__map { height: min(52vh, 520px); min-height: 300px; overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius); }
.where__place { display: flex; flex-direction: column; gap: 8px; padding: 18px 2px 0; }
.where__name { font-size: 30px; font-weight: 540; }
.where__name.is-water { font-style: italic; font-weight: 450; }
.where__type { color: var(--muted); font-size: 15.5px; }
.where__all { display: flex; flex-wrap: wrap; gap: 4px 22px; margin: 16px 0 0; padding: 12px 0 0; border-top: 1px solid var(--line); list-style: none; }
.where__all .cs-chip { padding: 5px 1px 4px; border: none; border-bottom: 2px solid transparent; background: none; color: var(--muted); font: 500 15px var(--sans); cursor: pointer; transition: border-color 0.2s var(--ease), color 0.2s var(--ease); }
.where__all .cs-chip:hover { color: var(--ink); }
.where__all .cs-chip[aria-pressed='true'] { border-bottom-color: var(--ink); color: var(--ink); font-weight: 600; }

.score__box { min-height: min(52vh, 520px); }

.foot { display: flex; flex-wrap: wrap; gap: 8px 28px; margin-top: auto; padding: 20px var(--gutter) 0; border-top: 1px solid var(--line); font-size: 15px; }
.foot a { color: var(--muted); text-underline-offset: 3px; }
.foot a:hover { color: var(--ink); }

.missing { display: flex; flex-direction: column; align-items: flex-start; gap: 24px; }
.missing h1 { font-size: clamp(32px, 4vw, 52px); }

@media (max-width: 900px) {
  .tabs--narrow { display: flex; }
  .tabs--wide { display: none; }
  .stage { grid-template-columns: minmax(0, 1fr); }
  .side { position: static; }
  /* one thing at a time */
  .class--letra .side { display: none; }
  .class--mapa .words, .class--partitura .words { display: none; }
  .tool--text { padding: 0 12px; font-size: 14px; }
}
</style>
