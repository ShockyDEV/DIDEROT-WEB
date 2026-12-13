<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { mdiArrowLeft, mdiArrowRight, mdiMagnify } from '@mdi/js'
import AppIcon from '@/components/AppIcon.vue'
import RelationMark from '@/components/RelationMark.vue'
import SoundMap from '@/components/SoundMap.vue'
import { useMode } from '@/composables/useMode'
import { formatCoords, getPiece, getPlace, mapPoints, piecesAtPlace, placesOfPiece } from '@/data'
import { CERTAINTY, PLACE_TYPES, RELATIONS, RELATION_ORDER } from '@/data/vocabulary'

const route = useRoute()
const router = useRouter()
const { mode } = useMode()

// What is open lives in the address (?lugar=…&pieza=…), so that a view of the
// map can be linked from a worksheet or sent to someone.
const placeId = ref(getPlace(route.query.lugar) ? route.query.lugar : null)
const pieceCode = ref(getPiece(route.query.pieza) ? route.query.pieza : null)
const active = ref([...RELATION_ORDER])
const search = ref('')

const place = computed(() => getPlace(placeId.value))
const piece = computed(() => getPiece(pieceCode.value))
const piecePlaces = computed(() => (piece.value ? placesOfPiece(piece.value) : []))
const entries = computed(() => (place.value ? piecesAtPlace(place.value.id) : []))

const all = mapPoints()
const plain = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

// The points on the map: only the relations that are switched on. With a
// piece open, the places that are not its own step back.
const points = computed(() => {
  const own = new Set(piecePlaces.value.map((p) => p.place.id))
  return all
    .map((p) => ({ ...p, relations: p.relations.filter((r) => active.value.includes(r)), dim: own.size > 0 && !own.has(p.id) }))
    .filter((p) => p.relations.length > 0 || p.id === placeId.value)
})

const list = computed(() => {
  const q = plain(search.value.trim())
  return points.value
    .filter((p) => !q || plain(p.name).includes(q))
    .sort((a, b) => (a.stop || 99) - (b.stop || 99) || a.name.localeCompare(b.name, 'es'))
})

// The lines from the main place of the open piece to its other places
const links = computed(() => {
  const [main, ...others] = piecePlaces.value
  if (!main) return []
  return others.map((other) => ({ from: main.place.coords, to: other.place.coords, relation: other.anchors[0].relation }))
})

const focus = computed(() => {
  if (piecePlaces.value.length) return piecePlaces.value.map((p) => p.place.coords)
  if (place.value) return [place.value.coords]
  return null
})

function openPlace(id) {
  placeId.value = id
  // a piece stays open only while we move among its own places
  if (piece.value && !piece.value.anchors.some((a) => a.place === id)) pieceCode.value = null
}
function togglePiece(code) {
  pieceCode.value = pieceCode.value === code ? null : code
}
function back() {
  placeId.value = null
  pieceCode.value = null
}
function toggleRelation(key) {
  if (active.value.includes(key)) {
    if (active.value.length > 1) active.value = active.value.filter((r) => r !== key)
  } else {
    active.value = RELATION_ORDER.filter((r) => r === key || active.value.includes(r))
  }
}

watch([placeId, pieceCode], () => {
  const query = {}
  if (placeId.value) query.lugar = placeId.value
  if (pieceCode.value) query.pieza = pieceCode.value
  router.replace({ name: 'map', query }).catch(() => {})
})
</script>

<template>
  <div class="viewer">
    <aside class="panel" aria-label="Lugares y piezas">
      <!-- Every place -->
      <div v-if="!place" class="panel__body">
        <header class="panel__head">
          <h1 class="cs-display panel__title">Mapa</h1>
          <p v-if="mode === 'visitor'" class="panel__text">Elige un lugar para escuchar lo que se cantaba allí.</p>
          <p v-else class="panel__text">Cada lugar guarda qué lo une a cada pieza, con qué certeza y por qué.</p>
        </header>

        <div class="filters" role="group" aria-label="Mostrar en el mapa">
          <button v-for="key in RELATION_ORDER" :key="key" type="button" class="filter" :aria-pressed="String(active.includes(key))" @click="toggleRelation(key)">
            <RelationMark :relation="key" :size="12" />{{ RELATIONS[key].short }}
          </button>
        </div>

        <label class="search">
          <AppIcon :path="mdiMagnify" :size="18" />
          <span class="cs-sr">Buscar un lugar</span>
          <input v-model="search" type="search" placeholder="Buscar un lugar">
        </label>

        <ul class="places">
          <li v-for="p in list" :key="p.id">
            <button type="button" class="place-row" @click="openPlace(p.id)">
              <span class="place-row__n cs-data" :class="{ 'is-stop': p.stop }">{{ p.stop || '' }}</span>
              <span class="place-row__name">{{ p.name }}</span>
              <span class="place-row__marks"><RelationMark v-for="r in p.relations" :key="r" :relation="r" :size="11" :label="RELATIONS[r].short" /></span>
              <span class="cs-data place-row__count">{{ p.count }}</span>
            </button>
          </li>
          <li v-if="!list.length" class="places__empty">Ningún lugar con ese nombre.</li>
        </ul>
        <p class="cs-label panel__foot">El número es la parada en la ruta; la cifra, cuántas piezas.</p>
      </div>

      <!-- One place -->
      <div v-else class="panel__body">
        <button type="button" class="back" @click="back"><AppIcon :path="mdiArrowLeft" :size="16" />Todos los lugares</button>
        <header class="panel__head">
          <p class="cs-label panel__kicker">{{ PLACE_TYPES[place.type] }}, {{ place.area }}</p>
          <h1 class="cs-display panel__title" :class="{ 'is-water': place.type === 'river' }">{{ place.name }}</h1>
          <p class="cs-data panel__coords">{{ formatCoords(place.coords) }}</p>
        </header>

        <router-link :to="{ name: 'place', params: { id: place.id } }" class="cs-btn cs-btn--solid panel__cta">
          {{ mode === 'visitor' ? 'Escuchar en este lugar' : 'Abrir la ficha del lugar' }} <AppIcon :path="mdiArrowRight" :size="18" />
        </router-link>

        <h2 class="cs-label panel__label">{{ entries.length === 1 ? 'Una pieza' : `${entries.length} piezas` }} en este lugar</h2>
        <ul class="entries">
          <li v-for="entry in entries" :key="entry.piece.code" class="entry" :class="{ 'is-open': pieceCode === entry.piece.code }">
            <div class="entry__head">
              <router-link :to="{ name: 'piece', params: { code: entry.piece.code } }" class="cs-display entry__title">{{ entry.piece.title }}</router-link>
              <span class="cs-data entry__code">{{ entry.piece.code }}</span>
            </div>
            <ul class="ties">
              <li v-for="anchor in entry.anchors" :key="anchor.relation" class="tie">
                <RelationMark :relation="anchor.relation" :size="12" />
                <div>
                  <span class="tie__what">{{ RELATIONS[anchor.relation].here }}<template v-if="anchor.form"> como «{{ anchor.form }}»</template></span>
                  <span v-if="anchor.main" class="cs-label tie__main">Anclaje principal</span>
                  <template v-if="mode === 'classroom'">
                    <span class="tie__why">{{ anchor.reason }}</span>
                    <span class="cs-label tie__sure">Identificación {{ CERTAINTY[anchor.certainty].label.toLowerCase() }}</span>
                  </template>
                </div>
              </li>
            </ul>
            <button v-if="entry.piece.anchors.some((a) => a.place !== place.id)" type="button" class="entry__more" :aria-pressed="String(pieceCode === entry.piece.code)" @click="togglePiece(entry.piece.code)">
              {{ pieceCode === entry.piece.code ? 'Ocultar sus otros lugares' : 'Ver sus otros lugares en el mapa' }}
            </button>
            <ul v-if="pieceCode === entry.piece.code" class="others">
              <li v-for="other in piecePlaces.filter((p) => p.place.id !== place.id)" :key="other.place.id">
                <button type="button" @click="openPlace(other.place.id)">
                  <span class="others__marks"><RelationMark v-for="a in other.anchors" :key="a.relation" :relation="a.relation" :size="11" :label="RELATIONS[a.relation].short" /></span>
                  {{ other.place.name }}<span v-if="other.main" class="cs-label tie__main">Principal</span>
                </button>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </aside>

    <div class="viewer__map">
      <SoundMap :points="points" :selected="placeId" :links="links" :focus="focus" :max-zoom="12" @select="openPlace" />
    </div>
  </div>
</template>

<style scoped>
/* The viewer fills what is left of the window under the header and the notice */
.viewer { display: grid; grid-template-columns: minmax(340px, 420px) minmax(0, 1fr); height: calc(100dvh - 100px); min-height: 540px; border-bottom: 1px solid var(--line); }
.viewer__map { position: relative; min-width: 0; }
.panel { overflow-y: auto; background: var(--paper); border-right: 1px solid var(--line); }
.panel__body { display: flex; flex-direction: column; gap: 20px; padding: 28px 26px 32px; }
.panel__head { display: flex; flex-direction: column; gap: 8px; }
.panel__title { font-size: clamp(36px, 3.4vw, 50px); }
.panel__title.is-water { font-style: italic; font-weight: 420; }
.panel__text { color: var(--muted); font-size: 16px; }
.panel__kicker, .panel__coords, .panel__foot { color: var(--muted); }
.panel__foot { font-size: 15px; }
.panel__label { padding-top: 18px; border-top: 1px solid var(--line); color: var(--muted); font-size: 18px; }
.panel__cta { align-self: flex-start; }

/* three switches: a word with its mark, and a line under the ones that are on */
.filters { display: flex; flex-wrap: wrap; gap: 4px 22px; }
.filter { display: inline-flex; align-items: center; gap: 8px; padding: 6px 1px 5px; border: none; border-bottom: 2px solid transparent; background: transparent; color: var(--muted); font: 500 15px var(--sans); cursor: pointer; transition: border-color 0.2s var(--ease), color 0.2s var(--ease); }
.filter:hover { color: var(--ink); }
.filter[aria-pressed='true'] { border-bottom-color: var(--ink); color: var(--ink); font-weight: 600; }
.filter[aria-pressed='false'] :deep(svg) { opacity: 0.35; }

.search { display: flex; align-items: center; gap: 10px; padding: 11px 14px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--surface); color: var(--muted); transition: border-color 0.2s var(--ease); }
.search:focus-within { border-color: var(--ink); }
.search input { flex: 1; min-width: 0; border: none; outline: none; background: transparent; font: 15px var(--sans); color: var(--ink); }

.places { display: flex; flex-direction: column; margin: 0; padding: 0; list-style: none; border-top: 1.5px solid var(--ink); }
.places__empty { padding: 16px 0; color: var(--muted); }
.place-row { display: grid; grid-template-columns: 26px minmax(0, 1fr) auto 18px; align-items: center; gap: 10px; width: 100%; padding: 13px 4px; border: none; border-bottom: 1px solid var(--line); background: none; text-align: left; cursor: pointer; transition: background-color 0.15s var(--ease), padding 0.2s var(--ease); }
.place-row:hover { background: var(--surface); padding-left: 10px; }
.place-row__n { display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; border-radius: 50%; color: var(--muted); font-size: 12px; font-weight: 700; }
.place-row__n.is-stop { background: var(--ink); color: var(--paper); }
.place-row__name { font-size: 17px; font-weight: 600; }
.place-row__marks { display: flex; gap: 4px; }
.place-row__count { color: var(--muted); text-align: right; }

.back { display: inline-flex; align-items: center; gap: 8px; align-self: flex-start; padding: 0; border: none; background: none; color: var(--muted); font: 500 15px var(--sans); cursor: pointer; }
.back:hover { color: var(--ink); }

.entries { display: flex; flex-direction: column; gap: 12px; margin: 0; padding: 0; list-style: none; }
.entry { display: flex; flex-direction: column; gap: 12px; padding: 18px 20px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--surface); transition: border-color 0.2s var(--ease); }
.entry.is-open { border-color: var(--ink); }
.entry__head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 12px; }
.entry__title { font-size: 26px; font-weight: 540; line-height: 1.1; color: var(--ink); text-decoration: none; }
.entry__title:hover { text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 4px; }
.entry__code { color: var(--muted); }
.ties { display: flex; flex-direction: column; gap: 10px; margin: 0; padding: 0; list-style: none; }
.tie { display: grid; grid-template-columns: 14px minmax(0, 1fr); gap: 10px; align-items: start; font-size: 15px; line-height: 1.4; }
.tie :deep(svg) { margin-top: 4px; }
.tie > div { display: flex; flex-direction: column; gap: 3px; }
.tie__main { align-self: flex-start; font-size: 15px; font-weight: 500; }
.tie__why { color: var(--muted); }
.tie__sure { color: var(--muted); font-size: 15px; }
.entry__more { align-self: flex-start; padding: 0; border: none; background: none; color: var(--river); font: 600 14px var(--sans); text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
.others { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 10px 0 0; list-style: none; border-top: 1px dashed var(--line); }
.others button { display: flex; align-items: center; gap: 10px; width: 100%; padding: 7px 0; border: none; background: none; font: 600 15px var(--sans); text-align: left; cursor: pointer; }
.others button:hover { color: var(--river); }
.others__marks { display: inline-flex; gap: 3px; min-width: 40px; }
.others .tie__main { margin: 0 0 0 auto; }

@media (max-width: 860px) {
  .viewer { display: flex; flex-direction: column-reverse; height: auto; min-height: 0; }
  .viewer__map { height: 52dvh; min-height: 320px; border-bottom: 1px solid var(--line); }
  .panel { overflow: visible; border-right: none; }
  .panel__body { padding: 24px var(--gutter) 40px; }
}
</style>
