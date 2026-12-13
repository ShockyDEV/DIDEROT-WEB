<script setup>
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { mdiArrowRight, mdiMapMarkerOutline, mdiPresentation } from '@mdi/js'
import AnnotatedText from '@/components/AnnotatedText.vue'
import AppIcon from '@/components/AppIcon.vue'
import AudioPlayer from '@/components/AudioPlayer.vue'
import PageHero from '@/components/PageHero.vue'
import PendingBox from '@/components/PendingBox.vue'
import PlaceTies from '@/components/PlaceTies.vue'
import RelationMark from '@/components/RelationMark.vue'
import SoundMap from '@/components/SoundMap.vue'
import { useMode } from '@/composables/useMode'
import { PIECES, getPiece, getPlace, getSituation, placesOfPiece, relationsOf, stopNumber } from '@/data'
import { PLACE_TYPES, STAGES } from '@/data/vocabulary'

const route = useRoute()
const { mode } = useMode()

const piece = computed(() => getPiece(route.params.code))
const places = computed(() => (piece.value ? placesOfPiece(piece.value) : []))
const situation = computed(() => (piece.value ? getSituation(piece.value.situation) : null))
const seed = computed(() => PIECES.indexOf(piece.value) + 4)

const points = computed(() => places.value.map(({ place, anchors }) => ({ id: place.id, name: place.name, lat: place.coords[0], lng: place.coords[1], relations: relationsOf(anchors), stop: stopNumber(place.id) })))
const links = computed(() => {
  const [main, ...others] = places.value
  return main ? others.map((o) => ({ from: main.place.coords, to: o.place.coords, relation: o.anchors[0].relation })) : []
})

const pending = 'Pendiente'
const analysis = computed(() => [
  ['Modo', piece.value.analysis.mode],
  ['Compás', piece.value.analysis.metre],
  ['Ámbito', piece.value.analysis.range],
  ['Instrumentos', piece.value.analysis.instruments],
])
const record = computed(() => [
  ['Código', piece.value.code],
  ['Género', piece.value.genre],
  ['Informante', piece.value.informant],
  ['Recogida por', piece.value.collector],
  ['Año', piece.value.year],
])

watchEffect(() => {
  if (piece.value) document.title = `${piece.value.title} | Cartografía sonora`
})
</script>

<template>
  <div v-if="piece">
    <PageHero compact :kicker="piece.genre" :title="piece.title" :seed="seed + 20">
      <template #breadcrumb><router-link :to="{ name: 'songbook' }">Cancionero</router-link><span>/</span><span>{{ piece.code }}</span></template>
      <span v-if="piece.sample" class="cs-chip sample">Pieza de ejemplo</span>
      <span class="cs-chip"><RelationMark v-for="r in relationsOf(piece.anchors)" :key="r" :relation="r" :size="12" />{{ places.length === 1 ? '1 lugar' : `${places.length} lugares` }}</span>
    </PageHero>

    <div class="cs-page sheet">
      <div class="sheet__main">
        <section aria-labelledby="listen">
          <h2 id="listen" class="cs-label block-label">Escuchar</h2>
          <AudioPlayer :src="piece.audio" :seed="seed" large />
        </section>

        <section aria-labelledby="text">
          <h2 id="text" class="cs-label block-label">Letra<template v-if="mode === 'classroom'"> anotada</template></h2>
          <AnnotatedText :stanzas="piece.text" :notes="mode === 'classroom'" />
          <p class="hint">Los nombres subrayados son lugares del mapa. <template v-if="mode === 'visitor'">En modo aula aparecen también las notas de vocabulario.</template></p>
        </section>

        <section aria-labelledby="score">
          <h2 id="score" class="cs-label block-label">Partitura</h2>
          <PendingBox v-if="!piece.score" label="Partitura pendiente" staff />
        </section>

        <section v-if="mode === 'classroom'" aria-labelledby="analysis">
          <h2 id="analysis" class="cs-label block-label">Análisis musical</h2>
          <dl class="cs-record">
            <template v-for="[name, value] in analysis" :key="name"><dt>{{ name }}</dt><dd :class="{ 'cs-pending': !value }">{{ value || pending }}</dd></template>
          </dl>
        </section>

        <section aria-labelledby="variants">
          <h2 id="variants" class="cs-label block-label">Variantes</h2>
          <ul v-if="piece.variants.length" class="variants">
            <li v-for="(variant, i) in piece.variants" :key="i">
              <span class="cs-label variants__kind">{{ variant.kind === 'musical' ? 'Musical' : 'Textual' }}</span>
              <span><router-link :to="{ name: 'place', params: { id: variant.place } }">{{ getPlace(variant.place).name }}</router-link>. {{ variant.note }}</span>
            </li>
          </ul>
          <p v-else class="cs-pending">Sin variantes documentadas por ahora.</p>
        </section>

        <section aria-labelledby="record">
          <h2 id="record" class="cs-label block-label">Datos de la pieza</h2>
          <dl class="cs-record">
            <template v-for="[name, value] in record" :key="name"><dt>{{ name }}</dt><dd :class="{ 'cs-pending': !value }">{{ value || pending }}</dd></template>
          </dl>
        </section>
      </div>

      <aside class="sheet__side">
        <section class="cs-card where" aria-labelledby="where">
          <div class="where__map"><SoundMap :points="points" :selected="places[0].place.id" :links="links" :interactive="false" :max-zoom="11" /></div>
          <div class="where__body">
            <h2 id="where" class="cs-display where__title">Dónde está esta pieza</h2>
            <ol class="where__list">
              <li v-for="item in places" :key="item.place.id">
                <div class="where__head">
                  <router-link :to="{ name: 'place', params: { id: item.place.id } }" class="where__name" :class="{ 'is-water': item.place.type === 'river' }">{{ item.place.name }}</router-link>
                  <span v-if="item.main" class="cs-label where__main">Anclaje principal</span>
                </div>
                <span class="cs-label where__type">{{ PLACE_TYPES[item.place.type] }}, {{ item.place.area }}</span>
                <PlaceTies :anchors="item.anchors" :full="mode === 'classroom'" />
              </li>
            </ol>
            <router-link :to="{ name: 'map', query: { lugar: places[0].place.id, pieza: piece.code } }" class="cs-btn cs-btn--line cs-btn--small"><AppIcon :path="mdiMapMarkerOutline" :size="16" />Verla en el mapa</router-link>
          </div>
        </section>

        <section class="cs-card school" aria-labelledby="school">
          <h2 id="school" class="cs-label">En el aula</h2>
          <router-link :to="{ name: 'piece-class', params: { code: piece.code } }" class="cs-btn cs-btn--small school__go"><AppIcon :path="mdiPresentation" :size="16" />Abrir en la pantalla de clase</router-link>
          <template v-if="situation">
            <p class="school__in">Se usa en la situación de aprendizaje</p>
            <p class="cs-display school__title">{{ situation.title }}</p>
            <p class="school__meta">{{ STAGES[situation.stage] }}, {{ situation.area }}</p>
            <p v-if="mode === 'classroom'" class="school__text">{{ situation.summary }}</p>
            <div class="school__parts">
              <router-link :to="{ name: 'situation', params: { id: situation.id } }">Para el alumnado <AppIcon :path="mdiArrowRight" :size="15" /></router-link>
              <router-link :to="{ name: 'situation-teacher', params: { id: situation.id } }">Para el profesorado <AppIcon :path="mdiArrowRight" :size="15" /></router-link>
            </div>
          </template>
        </section>

      </aside>
    </div>
  </div>

  <div v-else class="cs-page missing">
    <h1 class="cs-display">No hay ninguna pieza con ese código</h1>
    <router-link :to="{ name: 'songbook' }" class="cs-btn cs-btn--ink">Ir al cancionero</router-link>
  </div>
</template>

<style scoped>
/* on the banner, a fact is text in the colour of the banner's text, and so are its marks */
.sample { font-family: var(--display); font-size: 17px; font-style: italic; }
.cs-chip :deep(.cs-mark) { color: currentColor !important; }
.cs-chip + .cs-chip { padding-left: 14px; border-left: 1px solid color-mix(in srgb, currentColor 40%, transparent); }
.sheet { display: grid; grid-template-columns: minmax(0, 1.45fr) minmax(320px, 1fr); align-items: start; gap: 48px 64px; }
.sheet__main { display: flex; flex-direction: column; gap: 52px; }
.sheet__side { display: flex; flex-direction: column; gap: 20px; }
.block-label { display: flex; align-items: center; gap: 12px; margin-bottom: 18px; color: var(--section-text); font-size: 20px; }
.block-label::after { content: ''; flex: 1; height: 1px; background: var(--line); }
.hint { margin-top: 18px; color: var(--muted); font-size: 14.5px; }

.variants { display: flex; flex-direction: column; margin: 0; padding: 0; list-style: none; }
.variants li { display: grid; grid-template-columns: 90px minmax(0, 1fr); gap: 16px; padding: 14px 0; border-top: 1px solid var(--line); }
.variants__kind { color: var(--muted); }
.variants a { font-weight: 600; text-underline-offset: 3px; }

.where { overflow: hidden; }
.where__map { height: 300px; border-bottom: 1px solid var(--line); }
.where__body { display: flex; flex-direction: column; align-items: flex-start; gap: 18px; padding: 22px 24px 24px; }
.where__title { font-size: 28px; font-weight: 540; }
.where__list { display: flex; flex-direction: column; align-self: stretch; margin: 0; padding: 0; list-style: none; }
.where__list li { display: flex; flex-direction: column; gap: 8px; padding: 16px 0; border-top: 1px solid var(--line); }
.where__head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 12px; }
.where__name { font-size: 19px; font-weight: 650; color: var(--ink); text-underline-offset: 4px; text-decoration-thickness: 1.5px; }
.where__name.is-water { font-family: var(--display); font-style: italic; font-weight: 450; font-size: 21px; }
.where__main { font-size: 15px; font-weight: 500; }
.where__type { color: var(--muted); font-size: 15.5px; }

.school { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; padding: 22px 24px 24px; }
.school { border-color: transparent; background: var(--heather-tint); }
.school h2 { color: var(--heather); }
.school__title { font-size: 28px; font-weight: 540; }
.school__meta { font-weight: 600; }
.school__text { color: var(--muted); }
.school__go { margin-top: 2px; background: var(--heather-fill); color: var(--on-fill); }
.school__in { margin-top: 10px; padding-top: 14px; border-top: 1px solid color-mix(in srgb, var(--heather) 26%, transparent); align-self: stretch; color: var(--muted); font-size: 14.5px; }
.school__parts { display: flex; flex-wrap: wrap; gap: 6px 20px; margin-top: 4px; }
.school__parts a { display: inline-flex; align-items: center; gap: 5px; font-size: 15px; font-weight: 600; color: var(--heather); text-underline-offset: 3px; }

.missing { display: flex; flex-direction: column; align-items: flex-start; gap: 24px; }
.missing h1 { font-size: clamp(32px, 4vw, 52px); }

@media (max-width: 980px) {
  .sheet { grid-template-columns: minmax(0, 1fr); }
}
</style>
