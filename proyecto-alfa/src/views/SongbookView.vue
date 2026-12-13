<script setup>
import { computed, ref } from 'vue'
import { mdiArrowTopRight, mdiMagnify } from '@mdi/js'
import AppIcon from '@/components/AppIcon.vue'
import PageHero from '@/components/PageHero.vue'
import RelationMark from '@/components/RelationMark.vue'
import { PIECES, TARGETS, genres, mainAnchor, mainPlace, placesOfPiece, relationsOf, searchPieces } from '@/data'
import { RELATIONS, RELATION_ORDER } from '@/data/vocabulary'

const search = ref('')
const genre = ref('')
const relation = ref('')

const rows = computed(() => {
  // the search also looks inside the lyrics and the names of the places
  return searchPieces(search.value)
    .filter((piece) => !genre.value || piece.genre === genre.value)
    .filter((piece) => !relation.value || piece.anchors.some((a) => a.relation === relation.value))
    .map((piece) => ({ piece, place: mainPlace(piece), main: mainAnchor(piece).relation, relations: relationsOf(piece.anchors), places: placesOfPiece(piece).length }))
})
</script>

<template>
  <div>
    <PageHero title="Cancionero" :kicker="`${PIECES.length} piezas de ejemplo de las ${TARGETS.pieces} previstas`" lead="Cada pieza con su grabación, su partitura, su letra anotada y los lugares que la sitúan." :seed="19" />

    <section class="cs-page">
      <div class="tools">
        <label class="tools__search">
          <AppIcon :path="mdiMagnify" :size="18" />
          <span class="cs-sr">Buscar en el cancionero</span>
          <input v-model="search" type="search" placeholder="Título, lugar o palabras de la letra">
        </label>
        <label class="tools__select">
          <span class="cs-label">Género</span>
          <select v-model="genre">
            <option value="">Todos</option>
            <option v-for="g in genres()" :key="g" :value="g">{{ g }}</option>
          </select>
        </label>
        <div class="tools__relations" role="group" aria-label="Con un lugar de este tipo">
          <button type="button" class="pick" :aria-pressed="String(!relation)" @click="relation = ''">Todas</button>
          <button v-for="key in RELATION_ORDER" :key="key" type="button" class="pick" :aria-pressed="String(relation === key)" @click="relation = relation === key ? '' : key">
            <RelationMark :relation="key" :size="12" />{{ RELATIONS[key].short }}
          </button>
        </div>
      </div>

      <p class="cs-label count" aria-live="polite">{{ rows.length === 1 ? '1 pieza' : `${rows.length} piezas` }}</p>

      <ol class="rows">
        <li v-for="(row, i) in rows" :key="row.piece.code" v-reveal="Math.min(i, 6) * 50">
          <router-link :to="{ name: 'piece', params: { code: row.piece.code } }" class="row">
            <span class="row__main">
              <span class="cs-display row__title">{{ row.piece.title }}</span>
              <span class="cs-data row__code">{{ row.piece.code }}<template v-if="row.piece.sample"> (ejemplo)</template></span>
            </span>
            <span class="row__genre">{{ row.piece.genre }}</span>
            <span class="row__place"><RelationMark :relation="row.main" :size="12" />{{ row.place.name }}</span>
            <span class="row__marks">
              <RelationMark v-for="r in row.relations" :key="r" :relation="r" :size="12" :label="RELATIONS[r].short" />
              <span class="cs-label">{{ row.places === 1 ? '1 lugar' : `${row.places} lugares` }}</span>
            </span>
            <span class="row__go"><AppIcon :path="mdiArrowTopRight" :size="20" /></span>
          </router-link>
        </li>
      </ol>
      <p v-if="!rows.length" class="empty">Ninguna pieza coincide. Prueba con otra palabra o quita algún filtro.</p>
    </section>
  </div>
</template>

<style scoped>
.tools { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 16px; }
.tools__search { display: flex; align-items: center; gap: 10px; flex: 1 1 280px; padding: 12px 16px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--surface); color: var(--muted); }
.tools__search:focus-within { border-color: var(--ink); }
.tools__search input { flex: 1; min-width: 0; border: none; outline: none; background: transparent; font: 16px var(--sans); color: var(--ink); }
.tools__select { display: flex; align-items: center; gap: 10px; padding: 6px 8px 6px 16px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--surface); color: var(--muted); }
.tools__select select { padding: 6px 8px; border: none; outline: none; background: transparent; font: 600 15px var(--sans); color: var(--ink); cursor: pointer; }
/* one choice out of four: words, and a line under the one that is on */
.tools__relations { display: flex; flex-wrap: wrap; gap: 4px 22px; }
.pick { display: inline-flex; align-items: center; gap: 8px; padding: 8px 1px 6px; border: none; border-bottom: 2px solid transparent; background: transparent; color: var(--muted); font: 500 15px var(--sans); cursor: pointer; transition: border-color 0.2s var(--ease), color 0.2s var(--ease); }
.pick:hover { color: var(--ink); }
.pick[aria-pressed='true'] { border-bottom-color: var(--vitor); color: var(--ink); font-weight: 600; }

.count { margin: 32px 0 12px; color: var(--muted); }
.rows { margin: 0; padding: 0; list-style: none; border-top: 1.5px solid var(--ink); }
.row { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 0.8fr) minmax(0, 1fr) minmax(0, 0.9fr) 44px; align-items: center; gap: 8px 24px; padding: 22px 8px; border-bottom: 1px solid var(--line); color: var(--ink); text-decoration: none; transition: background-color 0.2s var(--ease), padding 0.25s var(--ease); }
.row:hover { background: var(--surface); padding-left: 20px; }
.row__main { display: flex; flex-direction: column; gap: 6px; }
.row__title { font-size: clamp(26px, 2.6vw, 36px); font-weight: 540; transition: color 0.2s var(--ease); }
.row:hover .row__title { color: var(--vitor); }
.row__code { color: var(--muted); }
.row__genre { color: var(--muted); }
.row__place { display: flex; align-items: center; gap: 9px; font-weight: 600; }
.row__marks { display: flex; align-items: center; gap: 5px; color: var(--muted); }
.row__marks .cs-label { margin-left: 6px; font-size: 15.5px; }
.row__go { display: flex; align-items: center; justify-content: center; width: 44px; height: 44px; border: 1px solid var(--line); border-radius: var(--radius); transition: background-color 0.2s var(--ease), color 0.2s var(--ease), border-color 0.2s var(--ease); }
.row__go :deep(svg) { transition: transform 0.3s var(--spring); }
.row:hover .row__go { background: var(--vitor-fill); border-color: var(--vitor-fill); color: var(--on-fill); }
.row:hover .row__go :deep(svg) { transform: translate(2px, -2px); }
.empty { padding: 40px 0; color: var(--muted); font-size: 18px; }

@media (max-width: 900px) {
  .row { grid-template-columns: minmax(0, 1fr) 44px; }
  .row__main { grid-column: 1; }
  .row__genre, .row__place, .row__marks { grid-column: 1; }
  .row__go { grid-column: 2; grid-row: 1; }
}
</style>
