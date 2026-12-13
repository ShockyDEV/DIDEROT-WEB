<script setup>
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { mdiArrowLeft, mdiArrowRight, mdiEarHearing, mdiForumOutline, mdiMapMarkerOutline, mdiMusicNote, mdiPencilOutline, mdiPresentation, mdiTextBoxOutline } from '@mdi/js'
import AppIcon from '@/components/AppIcon.vue'
import AudioPlayer from '@/components/AudioPlayer.vue'
import PageHero from '@/components/PageHero.vue'
import PartTabs from '@/components/PartTabs.vue'
import { PIECES, SITUATIONS, TASK_USES, getSituation, mainPlace, phasesOf, piecesOfSituation } from '@/data'
import { STAGES } from '@/data/vocabulary'

// A learning situation as the class sees it, on the screen of the classroom:
// the challenge, the songs and what to do with them, phase by phase. It is
// written to the pupils. The other face, for the teacher, is
// SituationTeacherView.
const route = useRoute()

const situation = computed(() => getSituation(route.params.id))
const pieces = computed(() => (situation.value ? piecesOfSituation(situation.value.id).map((piece) => ({ piece, place: mainPlace(piece), seed: PIECES.indexOf(piece) + 4 })) : []))
const phases = computed(() => (situation.value ? phasesOf(situation.value) : []))
const index = computed(() => SITUATIONS.indexOf(situation.value))
const previous = computed(() => SITUATIONS[index.value - 1] || null)
const next = computed(() => SITUATIONS[index.value + 1] || null)
const two = (n) => String(n).padStart(2, '0')

const ICONS = { listen: mdiEarHearing, lyrics: mdiTextBoxOutline, map: mdiMapMarkerOutline, perform: mdiMusicNote, talk: mdiForumOutline, make: mdiPencilOutline }
// A task opens its piece on the classroom screen with what it needs in view
const inClass = (task) => ({ name: 'piece-class', params: { code: task.piece.code }, query: { ver: task.use === 'map' ? 'mapa' : 'letra' } })

watchEffect(() => {
  if (situation.value) document.title = `${situation.value.title} · Aula · Cartografía sonora`
})
</script>

<template>
  <div v-if="situation">
    <PageHero compact :kicker="`${STAGES[situation.stage]} · ${situation.area}`" :title="situation.title" :seed="60 + situation.n">
      <template #breadcrumb><router-link :to="{ name: 'classroom' }">Aula</router-link><span>/</span><span>Situación de aprendizaje {{ two(situation.n) }}</span></template>
      <PartTabs :id="situation.id" />
      <span v-if="situation.sample" class="cs-chip sample">Situación de ejemplo</span>
    </PageHero>

    <div class="cs-page work">
      <section class="challenge" aria-labelledby="challenge">
        <h2 id="challenge" class="cs-mono">El reto</h2>
        <p class="cs-display challenge__question">{{ situation.challenge }}</p>
        <p class="cs-lead">{{ situation.summary }}</p>
      </section>

      <section aria-labelledby="songs">
        <h2 id="songs" class="cs-mono block-label">{{ pieces.length === 1 ? 'La canción' : 'Las canciones' }}</h2>
        <ul class="songs">
          <li v-for="item in pieces" :key="item.piece.code" class="cs-card song">
            <div>
              <h3 class="cs-display song__title">{{ item.piece.title }}</h3>
              <p class="song__meta">{{ item.piece.genre }} · {{ item.place.name }}</p>
            </div>
            <AudioPlayer :src="item.piece.audio" :seed="item.seed" />
            <div class="song__go">
              <router-link :to="{ name: 'piece-class', params: { code: item.piece.code } }" class="cs-btn cs-btn--small cs-btn--solid"><AppIcon :path="mdiPresentation" :size="17" />Abrir en la pantalla de clase</router-link>
              <router-link :to="{ name: 'piece-class', params: { code: item.piece.code }, query: { ver: 'mapa' } }" class="song__map"><AppIcon :path="mdiMapMarkerOutline" :size="16" />Sus lugares</router-link>
            </div>
          </li>
        </ul>
      </section>

      <section aria-labelledby="steps">
        <h2 id="steps" class="cs-mono block-label">Qué hacemos</h2>
        <ol class="phases">
          <li v-for="(phase, i) in phases" :key="phase.key" v-reveal="i * 60" class="phase">
            <header class="phase__head">
              <span class="cs-display phase__n" aria-hidden="true">{{ i + 1 }}</span>
              <div>
                <p class="cs-mono phase__label">{{ phase.label }}</p>
                <h3 class="cs-display phase__question">{{ phase.question }}</h3>
              </div>
            </header>
            <ol class="tasks">
              <li v-for="(task, t) in phase.tasks" :key="t" class="task">
                <span class="task__icon"><AppIcon :path="ICONS[task.use]" :size="22" /></span>
                <div class="task__body">
                  <span class="cs-mono task__use">{{ TASK_USES[task.use] }}</span>
                  <p class="task__do">{{ task.do }}</p>
                </div>
                <router-link v-if="task.piece" :to="inClass(task)" class="cs-btn cs-btn--small cs-btn--line task__open">{{ task.piece.title }}<AppIcon :path="mdiArrowRight" :size="16" /></router-link>
              </li>
            </ol>
          </li>
        </ol>
      </section>

      <section class="product" aria-labelledby="product">
        <h2 id="product" class="cs-mono">Al final</h2>
        <p class="cs-display product__text">{{ situation.product }}</p>
      </section>

      <p v-if="situation.sample" class="note">Esta situación es un ejemplo: enseña cómo se verá en clase. El reto, las tareas y el producto definitivos los escribirá el equipo del proyecto.</p>

      <nav class="turn cs-screen" aria-label="Otras situaciones">
        <router-link v-if="previous" :to="{ name: 'situation', params: { id: previous.id } }" class="turn__link"><AppIcon :path="mdiArrowLeft" :size="18" /><span><span class="cs-mono">Anterior</span>{{ previous.title }}</span></router-link>
        <span v-else></span>
        <router-link v-if="next" :to="{ name: 'situation', params: { id: next.id } }" class="turn__link turn__link--next"><span><span class="cs-mono">Siguiente</span>{{ next.title }}</span><AppIcon :path="mdiArrowRight" :size="18" /></router-link>
      </nav>
    </div>
  </div>

  <div v-else class="cs-page missing">
    <h1 class="cs-display">No hay ninguna situación de aprendizaje con esa dirección</h1>
    <router-link :to="{ name: 'classroom' }" class="cs-btn cs-btn--ink">Ir al aula</router-link>
  </div>
</template>

<style scoped>
.sample { border-color: transparent; background: var(--ink); color: var(--paper); }
.work { display: flex; flex-direction: column; gap: 56px; }
.block-label { display: flex; align-items: center; gap: 12px; margin-bottom: 20px; color: var(--section-text); }
.block-label::after { content: ''; flex: 1; height: 1px; background: var(--line); }

.challenge { display: flex; flex-direction: column; gap: 18px; padding: clamp(26px, 4vw, 52px); border-radius: var(--radius); background: var(--heather-tint); }
.challenge h2 { color: var(--heather); }
.challenge__question { max-width: 18em; font-size: clamp(34px, 5vw, 76px); font-style: italic; font-weight: 420; line-height: 1.04; color: var(--heather); }

.songs { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 380px), 1fr)); gap: 20px; margin: 0; padding: 0; list-style: none; }
.song { display: flex; flex-direction: column; gap: 18px; padding: 24px 24px 22px; }
.song__title { font-size: 34px; font-weight: 540; }
.song__meta { margin-top: 4px; color: var(--muted); }
.song__go { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 22px; }
.song__map { display: inline-flex; align-items: center; gap: 6px; font-size: 15px; font-weight: 600; text-underline-offset: 3px; }

.phases { display: flex; flex-direction: column; margin: 0; padding: 0; list-style: none; }
.phase { display: grid; grid-template-columns: minmax(240px, 0.42fr) minmax(0, 1fr); gap: 20px 48px; padding: 34px 0; border-top: 1.5px solid var(--ink); }
.phase__head { display: flex; align-items: flex-start; gap: 20px; }
.phase__n { font-size: 92px; font-weight: 420; line-height: 0.78; color: var(--heather); }
.phase__label { color: var(--heather); }
.phase__question { margin-top: 8px; font-size: clamp(28px, 2.8vw, 40px); font-weight: 540; }

.tasks { display: flex; flex-direction: column; margin: 0; padding: 0; list-style: none; }
.task { display: grid; grid-template-columns: 46px minmax(0, 1fr) auto; align-items: center; gap: 14px 18px; padding: 16px 0; border-top: 1px solid var(--line); }
.task:first-child { padding-top: 0; border-top: none; }
.task__icon { display: flex; align-items: center; justify-content: center; width: 46px; height: 46px; border-radius: 999px; background: var(--heather-tint); color: var(--heather); }
.task__use { color: var(--muted); font-size: 11px; }
.task__do { margin-top: 3px; font-size: clamp(18px, 1.5vw, 21px); line-height: 1.42; }
.task__open { white-space: nowrap; }

.product { display: flex; flex-direction: column; gap: 16px; padding: clamp(26px, 4vw, 52px); border-radius: var(--radius); background: var(--deep); color: var(--on-deep); }
.product h2 { color: var(--stone); }
.product__text { max-width: 22em; font-size: clamp(28px, 3.4vw, 50px); font-weight: 480; line-height: 1.1; }

.note { max-width: 62ch; margin-top: -24px; color: var(--muted); font-size: 15px; }

.turn { display: flex; justify-content: space-between; gap: 16px; padding-top: 24px; border-top: 1px solid var(--line); }
.turn__link { display: inline-flex; align-items: center; gap: 12px; font-family: var(--display); font-size: 22px; font-weight: 540; text-decoration: none; }
.turn__link > span { display: flex; flex-direction: column; gap: 4px; }
.turn__link--next { text-align: right; }
.turn__link .cs-mono { color: var(--muted); font-size: 11px; }
.turn__link:hover { color: var(--heather); }

.missing { display: flex; flex-direction: column; align-items: flex-start; gap: 24px; }
.missing h1 { font-size: clamp(32px, 4vw, 52px); }

@media (max-width: 900px) {
  .phase { grid-template-columns: minmax(0, 1fr); }
  .phase__n { font-size: 68px; }
}
@media (max-width: 620px) {
  .task { grid-template-columns: 40px minmax(0, 1fr); }
  .task__icon { width: 40px; height: 40px; }
  .task__open { grid-column: 2; justify-self: start; }
}
@media print {
  .challenge, .product { padding: 0; background: none; color: var(--ink); }
  .product h2 { color: var(--heather); }
  .phase { break-inside: avoid; }
}
</style>
