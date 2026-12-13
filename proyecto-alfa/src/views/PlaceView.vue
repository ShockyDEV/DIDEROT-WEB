<script setup>
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { mdiArrowLeft, mdiArrowRight, mdiMapMarkerOutline } from '@mdi/js'
import AnnotatedText from '@/components/AnnotatedText.vue'
import AppIcon from '@/components/AppIcon.vue'
import AudioPlayer from '@/components/AudioPlayer.vue'
import ContourField from '@/components/ContourField.vue'
import PendingBox from '@/components/PendingBox.vue'
import PlaceTies from '@/components/PlaceTies.vue'
import WaveRule from '@/components/WaveRule.vue'
import { useMode } from '@/composables/useMode'
import { PIECES, ROUTE, formatCoords, getPlace, getSituation, piecesAtPlace, routeStops, stopNumber } from '@/data'
import { PLACE_TYPES, STAGES } from '@/data/vocabulary'

// The page a QR opens, standing at the place with a phone in hand: the name
// of the place, the play button, and everything else below.
const route = useRoute()
const { mode } = useMode()

const place = computed(() => getPlace(route.params.id))
const stop = computed(() => (place.value ? stopNumber(place.value.id) : 0))
const stops = routeStops()
const entries = computed(() => (place.value ? piecesAtPlace(place.value.id) : []))

// The piece of the listening point goes first; without a point, the first one
const current = computed(() => {
  if (!entries.value.length) return null
  const code = stop.value ? ROUTE.stops[stop.value - 1].piece : null
  return entries.value.find((e) => e.piece.code === code) || entries.value[0]
})
const others = computed(() => entries.value.filter((e) => e !== current.value))
const situation = computed(() => (current.value ? getSituation(current.value.piece.situation) : null))
const seed = computed(() => (current.value ? PIECES.indexOf(current.value.piece) + 4 : 1))
const previous = computed(() => (stop.value > 1 ? stops[stop.value - 2] : null))
const next = computed(() => (stop.value && stop.value < stops.length ? stops[stop.value] : null))
const hills = computed(() => [{ cx: 300, cy: 150, rings: 12, r0: 14, step: 20, seed: (place.value?.id.length || 3) * 7, wobble: 0.26, squash: 0.8 }])

watchEffect(() => {
  if (place.value) document.title = `${place.value.name} | Cartografía sonora`
})
</script>

<template>
  <article v-if="place" class="spot">
    <header class="spot__head">
      <div class="spot__relief" aria-hidden="true"><ContourField :hills="hills" :width="600" :height="300" /></div>
      <div class="spot__inner">
        <p class="cs-label spot__kicker">
          <span v-if="stop" class="spot__n">Punto de escucha {{ stop }} de {{ stops.length }}</span>
          <span>{{ PLACE_TYPES[place.type] }}, {{ place.area }}</span>
        </p>
        <h1 class="cs-display spot__title" :class="{ 'is-water': place.type === 'river' }">{{ place.name }}</h1>
        <WaveRule mode="draw" :width="150" :height="18" :seed="seed" :delay="250" />
        <p class="cs-data spot__coords">{{ formatCoords(place.coords) }}<template v-if="place.within">, término de {{ place.within }}</template></p>
      </div>
    </header>

    <div class="spot__body">
      <!-- Piece and audio -->
      <section v-if="current" class="now" aria-labelledby="now-title">
        <p class="cs-label now__label">{{ stop ? 'Aquí suena' : 'En este lugar' }}</p>
        <h2 id="now-title" class="cs-display now__title">{{ current.piece.title }}</h2>
        <AudioPlayer :src="current.piece.audio" :seed="seed" large />
        <PlaceTies :anchors="current.anchors" :full="mode === 'classroom'" />
        <router-link :to="{ name: 'piece', params: { code: current.piece.code } }" class="cs-btn cs-btn--line cs-btn--small">Ficha completa de la pieza <AppIcon :path="mdiArrowRight" :size="16" /></router-link>
      </section>
      <p v-else class="cs-pending">Todavía no hay ninguna pieza situada en este lugar.</p>

      <!-- Classroom first, when the visit is a lesson -->
      <section v-if="situation && mode === 'classroom'" class="lesson" aria-labelledby="lesson-title">
        <h2 id="lesson-title" class="cs-label block-label">Aula</h2>
        <p class="cs-display lesson__title">{{ situation.title }}</p>
        <p class="lesson__meta">{{ STAGES[situation.stage] }}, {{ situation.area }}</p>
        <p>{{ situation.challenge }}</p>
        <router-link :to="{ name: 'situation', params: { id: situation.id } }" class="cs-btn cs-btn--small lesson__go">Ver la situación de aprendizaje <AppIcon :path="mdiArrowRight" :size="16" /></router-link>
      </section>

      <section aria-labelledby="photo">
        <h2 id="photo" class="cs-label block-label">El lugar</h2>
        <PendingBox label="Fotografía del lugar pendiente" class="photo" />
      </section>

      <template v-if="current">
        <section aria-labelledby="text">
          <h2 id="text" class="cs-label block-label">Letra</h2>
          <AnnotatedText :stanzas="current.piece.text" :notes="mode === 'classroom'" />
        </section>

        <section aria-labelledby="score">
          <h2 id="score" class="cs-label block-label">Partitura</h2>
          <PendingBox v-if="!current.piece.score" label="Partitura pendiente" staff />
        </section>

        <section aria-labelledby="variants">
          <h2 id="variants" class="cs-label block-label">Variantes</h2>
          <ul v-if="current.piece.variants.length" class="plain">
            <li v-for="(variant, i) in current.piece.variants" :key="i"><strong>{{ getPlace(variant.place).name }}.</strong> {{ variant.note }}</li>
          </ul>
          <p v-else class="cs-pending">Sin variantes documentadas por ahora.</p>
        </section>

        <section v-if="situation && mode === 'visitor'" aria-labelledby="school">
          <h2 id="school" class="cs-label block-label">Aula</h2>
          <p>Esta pieza se trabaja en la situación de aprendizaje <router-link :to="{ name: 'situation', params: { id: situation.id } }">«{{ situation.title }}»</router-link> ({{ STAGES[situation.stage] }}).</p>
        </section>
      </template>

      <section v-if="others.length" aria-labelledby="others">
        <h2 id="others" class="cs-label block-label">También en este lugar</h2>
        <ul class="more">
          <li v-for="entry in others" :key="entry.piece.code">
            <router-link :to="{ name: 'piece', params: { code: entry.piece.code } }" class="cs-display more__title">{{ entry.piece.title }}</router-link>
            <PlaceTies :anchors="entry.anchors" :full="mode === 'classroom'" />
          </li>
        </ul>
      </section>

      <nav class="around" aria-label="Seguir la ruta">
        <router-link v-if="previous" :to="{ name: 'place', params: { id: previous.place.id } }" class="around__link">
          <AppIcon :path="mdiArrowLeft" :size="20" /><span><span class="cs-label">Punto {{ previous.n }}</span>{{ previous.place.name }}</span>
        </router-link>
        <router-link v-if="next" :to="{ name: 'place', params: { id: next.place.id } }" class="around__link around__link--next">
          <span><span class="cs-label">Punto {{ next.n }}</span>{{ next.place.name }}</span><AppIcon :path="mdiArrowRight" :size="20" />
        </router-link>
        <router-link :to="{ name: 'map', query: { lugar: place.id } }" class="around__map"><AppIcon :path="mdiMapMarkerOutline" :size="18" />Ver en el mapa</router-link>
      </nav>
    </div>
  </article>

  <div v-else class="cs-page missing">
    <h1 class="cs-display">Este lugar no está en el mapa</h1>
    <router-link :to="{ name: 'map' }" class="cs-btn cs-btn--ink">Abrir el mapa</router-link>
  </div>
</template>

<style scoped>
.spot__head { position: relative; overflow: hidden; background: var(--section); color: var(--on-section); }
.spot__relief { position: absolute; inset: 0; opacity: 0.22; }
.spot__inner { position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: 14px; max-width: 820px; margin: 0 auto; padding: 36px var(--gutter) 34px; }
.spot__kicker { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; }
/* which stop of the route this is: said in words, set apart by a line */
.spot__n { font-family: var(--sans); font-size: 15px; font-style: normal; font-weight: 700; }
.spot__n + span { padding-left: 14px; border-left: 1px solid color-mix(in srgb, currentColor 45%, transparent); }
/* on a phone they do not fit on one line: one under the other, with no line */
@media (max-width: 560px) {
  .spot__kicker { flex-direction: column; align-items: flex-start; gap: 2px; }
  .spot__n + span { padding-left: 0; border-left: none; }
}
.spot__title { font-size: clamp(46px, 9vw, 92px); line-height: 0.96; }
.spot__title.is-water { font-style: italic; font-weight: 420; }
.spot__coords { font-size: 13.5px; }

.spot__body { display: flex; flex-direction: column; gap: 44px; width: 100%; max-width: 820px; margin: 0 auto; padding: 36px var(--gutter) 80px; }
.now { display: flex; flex-direction: column; align-items: stretch; gap: 16px; }
.now__label { color: var(--stone-deep); font-size: 20px; }
.now__title { font-size: clamp(34px, 6vw, 56px); margin-top: -8px; }
.now .cs-btn { align-self: flex-start; }
.block-label { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; color: var(--stone-deep); font-size: 20px; }
.block-label::after { content: ''; flex: 1; height: 1px; background: var(--line); }
.photo { min-height: 200px; }
.plain { display: flex; flex-direction: column; gap: 10px; margin: 0; padding: 0; list-style: none; }

.lesson { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 24px; border-radius: var(--radius); background: var(--heather-tint); }
.lesson .block-label { align-self: stretch; margin-bottom: 4px; color: var(--heather); }
.lesson__title { font-size: 30px; font-weight: 540; }
.lesson__meta { font-weight: 600; }
.lesson__go { margin-top: 8px; background: var(--heather-fill); color: var(--on-fill); }

.more { display: flex; flex-direction: column; margin: 0; padding: 0; list-style: none; }
.more li { display: flex; flex-direction: column; gap: 10px; padding: 18px 0; border-top: 1px solid var(--line); }
.more__title { font-size: 28px; font-weight: 540; color: var(--ink); text-underline-offset: 4px; text-decoration-thickness: 1.5px; }

.around { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; padding-top: 28px; border-top: 1.5px solid var(--ink); }
.around__link { display: flex; align-items: center; gap: 14px; padding: 16px 18px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--surface); color: var(--ink); font-weight: 650; font-size: 17px; line-height: 1.2; text-decoration: none; transition: border-color 0.2s var(--ease), transform 0.2s var(--ease); }
.around__link:hover { border-color: var(--ink); transform: translateY(-2px); }
.around__link > span { display: flex; flex-direction: column; gap: 4px; }
.around__link .cs-label { color: var(--muted); font-size: 15.5px; font-weight: 400; }
.around__link--next { grid-column: 2; justify-content: flex-end; text-align: right; }
.around__map { grid-column: 1 / -1; display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 12px; color: var(--ink); font-weight: 600; text-underline-offset: 4px; }

.missing { display: flex; flex-direction: column; align-items: flex-start; gap: 24px; }
.missing h1 { font-size: clamp(32px, 4vw, 52px); }
</style>
