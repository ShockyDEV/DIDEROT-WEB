<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { mdiArrowRight } from '@mdi/js'
import AppIcon from '@/components/AppIcon.vue'
import PageHero from '@/components/PageHero.vue'
import QrCode from '@/components/QrCode.vue'
import RelationMark from '@/components/RelationMark.vue'
import SoundMap from '@/components/SoundMap.vue'
import { ROUTE, relationsAtPlace, routeStops } from '@/data'
import { PLACE_TYPES } from '@/data/vocabulary'

const router = useRouter()
const stops = routeStops()
const hovered = ref(null)

const points = computed(() => stops.map((s) => ({ id: s.place.id, name: s.place.name, lat: s.place.coords[0], lng: s.place.coords[1], relations: relationsAtPlace(s.place.id), stop: s.n })))
const path = stops.map((s) => s.place.coords)

// The address a QR opens: this same web, at the page of the place
const address = (id) => `${window.location.origin}${window.location.pathname}#/lugar/${id}`
const open = (id) => router.push({ name: 'place', params: { id } })
</script>

<template>
  <div>
    <PageHero title="Ruta piloto" :kicker="`${stops.length} puntos de escucha · ${ROUTE.area}`" lead="Ocho lugares señalizados. En cada uno, un código QR abre la canción de ese sitio: se escucha allí donde pertenece." :seed="33" />

    <section class="cs-page walk">
      <div class="walk__map"><SoundMap :points="points" :path="path" :selected="hovered" numbered :max-zoom="13" @select="open" /></div>

      <ol class="stops">
        <li v-for="(stop, i) in stops" :key="stop.place.id" v-reveal="Math.min(i, 5) * 60">
          <router-link :to="{ name: 'place', params: { id: stop.place.id } }" class="stop" @mouseenter="hovered = stop.place.id" @mouseleave="hovered = null" @focus="hovered = stop.place.id" @blur="hovered = null">
            <span class="cs-display stop__n">{{ stop.n }}</span>
            <span class="stop__body">
              <span class="cs-mono stop__type">{{ PLACE_TYPES[stop.place.type] }}</span>
              <span class="cs-display stop__name">{{ stop.place.name }}</span>
              <span class="stop__piece"><RelationMark v-for="r in relationsAtPlace(stop.place.id)" :key="r" :relation="r" :size="11" />Aquí suena «{{ stop.piece.title }}»</span>
            </span>
            <span class="stop__go"><AppIcon :path="mdiArrowRight" :size="20" /></span>
          </router-link>
        </li>
      </ol>
    </section>

    <section class="codes" aria-labelledby="codes-title">
      <div class="codes__head">
        <h2 id="codes-title" class="cs-display codes__title">Los códigos de las <em>señales</em></h2>
        <p class="codes__text">Cada señal lleva el código de su lugar. Estos apuntan a esta copia de trabajo: los definitivos se sacan cuando la web tenga su dirección, porque una señal impresa ya no se cambia.</p>
      </div>
      <ul class="codes__grid">
        <li v-for="stop in stops" :key="stop.place.id" class="code">
          <QrCode :text="address(stop.place.id)" :size="132" />
          <div class="code__body">
            <span class="cs-mono code__n">Punto {{ stop.n }}</span>
            <span class="cs-display code__name">{{ stop.place.name }}</span>
            <span class="cs-mono code__url">/lugar/{{ stop.place.id }}</span>
          </div>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.walk { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); align-items: start; gap: 40px 56px; }
.walk__map { position: sticky; top: 88px; height: min(72vh, 640px); min-height: 420px; overflow: hidden; border: 1.5px solid var(--ink); border-radius: var(--radius); }
.stops { margin: 0; padding: 0; list-style: none; border-top: 1.5px solid var(--ink); }
.stop { display: grid; grid-template-columns: 72px minmax(0, 1fr) 44px; align-items: center; gap: 16px; padding: 20px 4px; border-bottom: 1px solid var(--line); color: var(--ink); text-decoration: none; transition: background-color 0.2s var(--ease), padding 0.25s var(--ease); }
.stop:hover, .stop:focus-visible { background: var(--stone-tint); padding-left: 14px; }
.stop__n { font-size: 64px; font-weight: 440; line-height: 0.9; color: var(--stone-deep); font-variant-numeric: tabular-nums; }
.stop__body { display: flex; flex-direction: column; gap: 5px; }
.stop__type { color: var(--muted); font-size: 11px; }
.stop__name { font-size: clamp(26px, 2.6vw, 34px); font-weight: 540; }
.stop__piece { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; color: var(--muted); font-size: 16px; }
.stop__go { display: flex; align-items: center; justify-content: center; width: 44px; height: 44px; border: 1px solid var(--line); border-radius: 999px; transition: background-color 0.2s var(--ease), border-color 0.2s var(--ease), transform 0.3s var(--spring); }
.stop:hover .stop__go { background: var(--ink); border-color: var(--ink); color: var(--paper); transform: translateX(4px); }

.codes { display: flex; flex-direction: column; gap: 40px; padding: 72px var(--gutter) 96px; background: var(--soft); border-top: 1px solid var(--line); }
.codes__head { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: end; gap: 20px 56px; }
.codes__title { font-size: clamp(34px, 4.2vw, 58px); }
.codes__title em { color: var(--stone-deep); }
.codes__text { max-width: 36em; color: var(--muted); }
.codes__grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; margin: 0; padding: 0; list-style: none; }
.code { display: flex; flex-direction: column; gap: 16px; padding: 18px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--paper); }
.code__body { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.code__n { color: var(--stone-deep); font-size: 11px; }
.code__name { font-size: 22px; font-weight: 540; line-height: 1.1; }
.code__url { color: var(--muted); font-size: 10.5px; letter-spacing: 0.02em; text-transform: none; overflow-wrap: anywhere; }

@media (max-width: 1100px) { .codes__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 900px) {
  .walk, .codes__head { grid-template-columns: minmax(0, 1fr); }
  .walk__map { position: static; height: 380px; min-height: 0; }
  .stop { grid-template-columns: 52px minmax(0, 1fr) 44px; }
  .stop__n { font-size: 48px; }
}
@media (max-width: 520px) { .codes__grid { grid-template-columns: minmax(0, 1fr); } .code { flex-direction: row; align-items: center; } }
</style>
