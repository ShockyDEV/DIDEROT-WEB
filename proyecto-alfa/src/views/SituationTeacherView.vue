<script setup>
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { mdiArrowTopRight, mdiPresentation, mdiPrinterOutline } from '@mdi/js'
import AppIcon from '@/components/AppIcon.vue'
import PageHero from '@/components/PageHero.vue'
import PartTabs from '@/components/PartTabs.vue'
import { getSituation, mainPlace, phasesOf, piecesOfSituation, progressOf, sheetOf, TASK_USES } from '@/data'
import { CONDITIONS, FRAMEWORK, GUIDANCE, SOURCES, hooksFor } from '@/data/curriculum'
import { STAGES } from '@/data/vocabulary'

// A learning situation as the teacher needs it: the whole of it, section by
// section, as annex II.C of the decrees of Castilla y León lays it out. The
// project has not written the six situations yet, so most fields say "por
// definir"; next to them goes what the curriculum itself offers to write
// them (never a text made up to fill the gap).
const route = useRoute()

const situation = computed(() => getSituation(route.params.id))
const frame = computed(() => (situation.value ? FRAMEWORK[situation.value.stage] : null))
const area = computed(() => frame.value?.areas[situation.value.area] || null)
const sheet = computed(() => (situation.value ? sheetOf(situation.value) : []))
const progress = computed(() => (situation.value ? progressOf(situation.value) : { done: 0, total: 0 }))
const pieces = computed(() => (situation.value ? piecesOfSituation(situation.value.id).map((piece) => ({ piece, place: mainPlace(piece) })) : []))
const phases = computed(() => (situation.value ? phasesOf(situation.value) : []))
const laws = computed(() => (frame.value ? [SOURCES[frame.value.decree], SOURCES[frame.value.royal], SOURCES.lomloe] : []))
const two = (n) => String(n).padStart(2, '0')

const identity = computed(() => [
  ['Etapa', frame.value.label],
  [frame.value.unit === 'área' ? 'Área' : 'Materia', situation.value.area],
  ['Se imparte en', area.value.when],
  ['Curso al que se dirige', situation.value.course],
  ['Sesiones', situation.value.sessions],
])

// What the curriculum says about a field: the stage objective that speaks
// of the traditions of Castilla y León, and the places where the area names
// traditional music or oral tradition
function hooks(key) {
  if (key === 'goals') return [{ ref: frame.value.goal.ref, text: frame.value.goal.text }]
  return hooksFor(situation.value.stage, situation.value.area, key)
}

const print = () => window.print()

watchEffect(() => {
  if (situation.value) document.title = `${situation.value.title} · Para el profesorado · Cartografía sonora`
})
</script>

<template>
  <div v-if="situation">
    <PageHero compact :kicker="`${STAGES[situation.stage]} · ${situation.area}`" :title="situation.title" :seed="60 + situation.n">
      <template #breadcrumb><router-link :to="{ name: 'classroom' }">Aula</router-link><span>/</span><span>Situación de aprendizaje {{ two(situation.n) }}</span></template>
      <PartTabs :id="situation.id" />
      <span v-if="situation.sample" class="cs-chip sample">Situación de ejemplo</span>
    </PageHero>

    <div class="cs-page doc">
      <aside class="doc__side cs-screen">
        <nav aria-label="Apartados de la situación">
          <ol class="index">
            <li v-for="(section, i) in sheet" :key="section.key">
              <router-link :to="{ name: 'situation-teacher', params: { id: situation.id }, hash: `#${section.key}` }"><span class="cs-mono">{{ two(i + 1) }}</span>{{ section.title }}</router-link>
            </li>
          </ol>
        </nav>
        <div class="state">
          <div class="state__bar" aria-hidden="true"><i :style="{ width: `${(progress.done / progress.total) * 100}%` }"></i></div>
          <p>{{ progress.done }} de {{ progress.total }} apartados escritos</p>
        </div>
        <button type="button" class="cs-btn cs-btn--small cs-btn--line" @click="print"><AppIcon :path="mdiPrinterOutline" :size="17" />Imprimir o guardar en PDF</button>
      </aside>

      <div class="doc__main">
        <div class="intro">
          <p class="cs-lead">La situación de aprendizaje completa, con los apartados que pide el anexo II.C del {{ SOURCES[frame.decree].name }}.</p>
          <p class="intro__note">El equipo del proyecto todavía no la ha redactado: lo que falta lleva la marca <span class="tag tag--pending">Por definir</span>. Al lado, cuando lo hay, va lo que el propio currículo dice sobre ese apartado, citado tal cual.</p>
        </div>

        <dl class="cs-record identity">
          <template v-for="[name, value] in identity" :key="name"><dt>{{ name }}</dt><dd :class="{ 'cs-pending': !value }">{{ value || 'Por definir' }}</dd></template>
        </dl>

        <section v-for="(section, i) in sheet" :id="section.key" :key="section.key" class="part" :aria-labelledby="`${section.key}-title`">
          <h2 :id="`${section.key}-title`" class="part__title"><span class="cs-mono">{{ two(i + 1) }}</span><span class="cs-display">{{ section.title }}</span></h2>

          <dl v-if="section.fields.length" class="fields">
            <div v-for="field in section.fields" :key="field.key" class="field">
              <dt>{{ field.label }}</dt>
              <dd>
                <p v-if="field.value !== null" class="field__value">{{ field.value }}</p>
                <p v-else><span class="tag tag--pending">Por definir</span></p>

                <p v-if="field.value === null && GUIDANCE[field.key]" class="field__guide">{{ GUIDANCE[field.key] }}</p>

                <div v-if="hooks(field.key).length" class="hooks">
                  <p class="cs-mono hooks__label">Dónde apoyarlo en el currículo</p>
                  <ul>
                    <li v-for="hook in hooks(field.key)" :key="hook.ref">
                      <q>{{ hook.text }}</q>
                      <span class="hooks__ref">{{ hook.ref }}</span>
                    </li>
                  </ul>
                </div>
                <p v-if="field.key === 'contents' && area.note" class="field__guide">{{ area.note }}</p>

                <!-- what the web already puts on the table -->
                <div v-if="field.key === 'resources'" class="ready">
                  <p class="cs-mono hooks__label">Lo que ya pone esta web</p>
                  <ul>
                    <li v-for="item in pieces" :key="item.piece.code">
                      <span><strong>{{ item.piece.title }}</strong> · {{ item.place.name }}. Grabación, letra anotada, partitura y lugares en el mapa.</span>
                      <router-link :to="{ name: 'piece-class', params: { code: item.piece.code } }" class="ready__go cs-screen"><AppIcon :path="mdiPresentation" :size="16" />Abrir en clase</router-link>
                    </li>
                  </ul>
                </div>
              </dd>
            </div>
          </dl>

          <!-- the activities are the three phases the class sees -->
          <div v-if="section.key === 'plan'" class="plan">
            <p class="plan__lead">Las tareas siguen las tres fases de la secuencia didáctica que describe el anexo. Son las mismas que ve el alumnado<template v-if="situation.sample">, y por ahora son de ejemplo</template>.</p>
            <ol class="plan__phases">
              <li v-for="phase in phases" :key="phase.key">
                <h3><span class="cs-display">{{ phase.label }}</span><span class="plan__q">{{ phase.question }}</span></h3>
                <ol>
                  <li v-for="(task, t) in phase.tasks" :key="t"><span class="cs-mono">{{ TASK_USES[task.use] }}</span><span>{{ task.do }}<template v-if="task.piece"> <em>({{ task.piece.title }})</em></template></span></li>
                </ol>
              </li>
            </ol>
            <router-link :to="{ name: 'situation', params: { id: situation.id } }" class="cs-btn cs-btn--small cs-btn--solid cs-screen">Ver la parte del alumnado<AppIcon :path="mdiArrowTopRight" :size="16" /></router-link>
          </div>
        </section>

        <section class="law" aria-labelledby="law-title">
          <h2 id="law-title" class="cs-mono">Marco normativo</h2>
          <ul class="law__list">
            <li v-for="law in laws" :key="law.name">
              <a :href="law.url" target="_blank" rel="noopener">{{ law.name }}<AppIcon :path="mdiArrowTopRight" :size="15" /></a>
              <span>{{ law.note }}</span>
            </li>
          </ul>
          <p class="law__must">Según el artículo 14 del decreto, toda situación de aprendizaje ha de ser <template v-for="(c, n) in CONDITIONS" :key="c.key"><strong>{{ c.label.toLowerCase() }}</strong>{{ n < CONDITIONS.length - 2 ? ', ' : n === CONDITIONS.length - 2 ? ' e ' : '.' }}</template></p>
        </section>
      </div>
    </div>
  </div>

  <div v-else class="cs-page missing">
    <h1 class="cs-display">No hay ninguna situación de aprendizaje con esa dirección</h1>
    <router-link :to="{ name: 'classroom' }" class="cs-btn cs-btn--ink">Ir al aula</router-link>
  </div>
</template>

<style scoped>
.sample { border-color: transparent; background: var(--ink); color: var(--paper); }
.doc { display: grid; grid-template-columns: minmax(230px, 0.3fr) minmax(0, 1fr); align-items: start; gap: 40px 64px; }

.doc__side { position: sticky; top: 96px; display: flex; flex-direction: column; align-items: flex-start; gap: 22px; }
.index { display: flex; flex-direction: column; margin: 0; padding: 0; list-style: none; }
.index a { display: grid; grid-template-columns: 26px minmax(0, 1fr); gap: 8px; padding: 9px 0; border-top: 1px solid var(--line); font-size: 15.5px; line-height: 1.3; text-decoration: none; transition: color 0.2s var(--ease); }
.index li:first-child a { border-top: none; }
.index a:hover { color: var(--heather); }
.index .cs-mono { padding-top: 3px; color: var(--heather); font-size: 11px; }
.state { align-self: stretch; display: flex; flex-direction: column; gap: 8px; color: var(--muted); font-size: 14.5px; }
.state__bar { height: 6px; overflow: hidden; border-radius: 999px; background: var(--soft); }
.state__bar i { display: block; height: 100%; border-radius: 999px; background: var(--heather); }

.doc__main { display: flex; flex-direction: column; gap: 44px; min-width: 0; }
.intro { display: flex; flex-direction: column; gap: 14px; }
.intro__note { max-width: 62ch; color: var(--muted); }
.tag { display: inline-block; padding: 3px 10px; border-radius: 999px; font: 500 11px var(--mono); letter-spacing: 0.08em; text-transform: uppercase; white-space: nowrap; }
.tag--pending { border: 1.5px dashed var(--muted); color: var(--muted); }
.identity { max-width: 720px; }
.identity > dd { font-weight: 600; }
.identity > dd.cs-pending { font-weight: 400; }

.part { display: flex; flex-direction: column; gap: 6px; scroll-margin-top: 96px; }
.part__title { display: flex; align-items: baseline; gap: 16px; padding-bottom: 14px; border-bottom: 1.5px solid var(--ink); }
.part__title .cs-mono { color: var(--heather); }
.part__title .cs-display { font-size: clamp(27px, 2.6vw, 38px); font-weight: 540; }

.fields { display: flex; flex-direction: column; margin: 0; }
.field { display: grid; grid-template-columns: minmax(170px, 0.36fr) minmax(0, 1fr); gap: 6px 32px; padding: 18px 0; border-bottom: 1px solid var(--line); }
.field dt { font-weight: 600; line-height: 1.35; }
.field dd { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; }
.field__value { font-size: 18px; line-height: 1.45; }
.field__guide { max-width: 60ch; color: var(--muted); font-size: 15.5px; }

.hooks, .ready { align-self: stretch; padding: 14px 18px 16px; border-radius: 14px; background: var(--heather-tint); }
.ready { background: var(--soft); }
.hooks__label { margin-bottom: 10px; color: var(--heather); font-size: 10.5px; }
.ready .hooks__label { color: var(--muted); }
.hooks ul, .ready ul { display: flex; flex-direction: column; gap: 12px; margin: 0; padding: 0; list-style: none; }
.hooks li { display: flex; flex-direction: column; gap: 3px; }
.hooks q { font-family: var(--display); font-size: 19px; line-height: 1.35; quotes: '«' '»'; }
.hooks__ref { color: var(--muted); font-size: 14px; }
.ready li { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 18px; font-size: 15.5px; }
.ready__go { display: inline-flex; align-items: center; gap: 6px; font-weight: 600; white-space: nowrap; text-underline-offset: 3px; }

.plan { display: flex; flex-direction: column; align-items: flex-start; gap: 20px; padding-top: 18px; }
.plan__lead { max-width: 62ch; color: var(--muted); font-size: 15.5px; }
.plan__phases { align-self: stretch; display: flex; flex-direction: column; gap: 22px; margin: 0; padding: 0; list-style: none; }
.plan__phases h3 { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 14px; margin-bottom: 8px; }
.plan__phases h3 .cs-display { font-size: 24px; font-weight: 540; }
.plan__q { color: var(--heather); font-style: italic; }
.plan__phases ol { display: flex; flex-direction: column; margin: 0; padding: 0; list-style: none; }
.plan__phases ol li { display: grid; grid-template-columns: 150px minmax(0, 1fr); gap: 12px; padding: 9px 0; border-top: 1px solid var(--line); font-size: 15.5px; }
.plan__phases ol .cs-mono { padding-top: 4px; color: var(--muted); font-size: 10.5px; }
.plan__phases em { margin-left: 0.3em; color: var(--muted); }

.law { display: flex; flex-direction: column; gap: 16px; padding: 26px 28px 28px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--surface); }
.law h2 { color: var(--heather); }
.law__list { display: flex; flex-direction: column; gap: 14px; margin: 0; padding: 0; list-style: none; }
.law__list li { display: flex; flex-direction: column; gap: 2px; }
.law__list a { display: inline-flex; align-items: center; gap: 6px; align-self: flex-start; font-weight: 650; text-underline-offset: 3px; }
.law__list span { color: var(--muted); font-size: 15px; }
.law__must { padding-top: 14px; border-top: 1px solid var(--line); font-size: 15.5px; }

.missing { display: flex; flex-direction: column; align-items: flex-start; gap: 24px; }
.missing h1 { font-size: clamp(32px, 4vw, 52px); }

@media (max-width: 960px) {
  .doc { grid-template-columns: minmax(0, 1fr); }
  .doc__side { position: static; }
  .index { display: none; }
}
@media (max-width: 620px) {
  .field { grid-template-columns: minmax(0, 1fr); }
  .plan__phases ol li { grid-template-columns: minmax(0, 1fr); gap: 2px; }
}
@media print {
  .doc { display: block; padding-top: 0; }
  .doc__main { gap: 22px; }
  .field, .plan__phases > li { break-inside: avoid; }
  .part__title { break-after: avoid; }
  .hooks, .ready, .law { padding: 8px 0 0; border: none; background: none; }
  .law__list a::after { content: ' (' attr(href) ')'; font-weight: 400; font-size: 9pt; }
}
</style>
