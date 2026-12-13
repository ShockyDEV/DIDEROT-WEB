<script setup>
import PageHero from '@/components/PageHero.vue'
import RelationMark from '@/components/RelationMark.vue'
import { TARGETS } from '@/data'
import { RELATIONS, RELATION_ORDER } from '@/data/vocabulary'

// Everything on this page comes from the minutes of the first meeting of the
// project (6 November 2026).
const results = [
  { title: 'Una aplicación web', text: 'Un mapa interactivo con dos maneras de usarlo: la de quien visita el territorio y la del aula.' },
  { title: 'Una ruta piloto', text: `${TARGETS.stops} puntos de escucha señalizados sobre el terreno.` },
  { title: 'Un cancionero digital abierto', text: `${TARGETS.pieces} piezas tradicionales con partitura, grabación, letra y variantes.` },
  { title: 'Situaciones de aprendizaje', text: `${TARGETS.situations}, para 5.º y 6.º de Primaria y para la ESO, sobre todo en Música y en Lengua Castellana y Literatura. El acta las llama «secuencias didácticas».` },
  { title: 'Un modelo reutilizable', text: 'Una forma de documentar y geolocalizar música que asocia cada canción a varios lugares y que sirve para otros proyectos.' },
  { title: 'Un protocolo y un manual', text: 'Para que ayuntamientos, museos, archivos y centros educativos puedan ponerlo en marcha.' },
]

// Blocks E and F of the analysis sheet, and who fills in each field
const sheet = [
  { block: 'E · Cartografía', fields: [
    ['Topónimos presentes en el texto', 'LEA'],
    ['Forma exacta en que aparecen', 'LEA'],
    ['Topónimo normalizado actual', 'LEA'],
    ['Tipo: pueblo, río, fuente, ermita, camino, paraje…', 'LEA'],
    ['Referente geográfico identificado', 'Ambos'],
    ['Coordenadas', 'Ambos'],
    ['Grado de certeza de la identificación', 'Ambos'],
    ['Justificación o fuente de la identificación', 'Ambos'],
    ['Relación entre el lugar y la pieza', 'Ambos'],
  ] },
  { block: 'F · Localización múltiple', fields: [
    ['Lugar de recogida', 'DIDEROT'],
    ['Lugares mencionados en el texto', 'LEA'],
    ['Lugar asociado a práctica, interpretación o recepción', 'Ambos'],
    ['Localización principal propuesta para el mapa', 'Ambos'],
    ['Localizaciones secundarias', 'Ambos'],
    ['Justificación del anclaje principal', 'Ambos'],
  ] },
]

// Twelve months, January to December 2027
const calendar = [
  { from: 1, to: 5, when: 'Hasta mayo', what: 'Anotación musical y capa sonora terminadas.' },
  { from: 1, to: 7, when: 'Julio', what: 'La aplicación web, operativa.' },
  { from: 8, to: 11, when: 'Agosto – noviembre', what: 'Instalación de la ruta y pilotaje en centros educativos.' },
  { from: 11, to: 12, when: 'Antes de diciembre', what: 'Dos convenios de adopción firmados.' },
  { from: 12, to: 12, when: 'Diciembre', what: 'Fin del proyecto.' },
]
const months = ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']
</script>

<template>
  <div>
    <PageHero title="El proyecto" kicker="Enero – diciembre de 2027" :seed="88" />

    <section class="cs-page about">
      <p class="cs-display about__name">Cartografía sonora, escucha situada y transferencia educativa del patrimonio musical y textual de tradición oral en la provincia de Salamanca.</p>
      <div class="about__text cs-prose">
        <p>El proyecto recupera, difunde y enseña la música de tradición oral de la provincia a través de un mapa: las canciones se escuchan ligadas a lugares concretos, tanto por quien visita el territorio como por el alumnado de Primaria y Secundaria.</p>
        <p>No se limita a digitalizar un cancionero. Sitúa cada pieza en los lugares a los que pertenece, la convierte en material de clase y deja abierta la puerta a que la comunidad educativa la conserve y la enriquezca.</p>
      </div>
    </section>

    <section class="results" aria-labelledby="results-title">
      <h2 id="results-title" class="cs-display section-title">Lo que va a <em>dejar</em></h2>
      <ol class="results__list">
        <li v-for="(item, i) in results" :key="item.title" v-reveal="Math.min(i, 5) * 60">
          <span class="cs-mono">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3 class="cs-display">{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </li>
      </ol>
      <p class="results__note">Las situaciones de aprendizaje y la aplicación se validan en centros escolares: se comprueba que funcionan y que sirven al alumnado y al profesorado.</p>
    </section>

    <section id="modelo" class="model" aria-labelledby="model-title">
      <div class="model__head">
        <h2 id="model-title" class="cs-display section-title">Cómo se <em>sitúa</em> una pieza</h2>
        <p>No se cartografía solo dónde se recogió la canción. Una misma pieza puede tener su lugar de recogida, los lugares que nombra y el espacio donde se cantaba; entre todos se propone uno como anclaje principal y se explica por qué.</p>
      </div>
      <ul class="model__relations">
        <li v-for="key in RELATION_ORDER" :key="key">
          <RelationMark :relation="key" :size="26" />
          <div><strong>{{ RELATIONS[key].label }}</strong><span>{{ RELATIONS[key].description }}</span></div>
        </li>
      </ul>
      <div class="model__sheet">
        <div v-for="part in sheet" :key="part.block" class="block">
          <h3 class="cs-mono block__title">{{ part.block }}</h3>
          <dl class="block__fields">
            <template v-for="[field, who] in part.fields" :key="field"><dt>{{ field }}</dt><dd class="cs-mono" :data-who="who">{{ who }}</dd></template>
          </dl>
        </div>
      </div>
      <p class="model__note">LEA lee el texto y busca sus lugares; DIDEROT estudia la música y sus variantes; el anclaje en el territorio se decide entre los dos.</p>
    </section>

    <section id="calendario" class="cs-page plan" aria-labelledby="plan-title">
      <h2 id="plan-title" class="cs-display section-title">Calendario</h2>
      <div class="plan__chart">
        <div class="plan__months cs-mono" aria-hidden="true"><span v-for="(m, i) in months" :key="i">{{ m }}</span></div>
        <ol class="plan__rows">
          <li v-for="(step, i) in calendar" :key="step.what" v-reveal="i * 80">
            <div class="plan__bar" aria-hidden="true"><i :style="{ gridColumn: `${step.from} / ${step.to + 1}` }"></i></div>
            <p><strong>{{ step.when }}.</strong> {{ step.what }}</p>
          </li>
        </ol>
      </div>
    </section>
  </div>
</template>

<style scoped>
.section-title { font-size: clamp(34px, 4.4vw, 60px); }
.section-title em { color: var(--section-text); }

.about { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); align-items: start; gap: 32px 64px; padding-bottom: 72px; }
.about__name { font-size: clamp(28px, 3.3vw, 46px); font-weight: 460; line-height: 1.12; }
.about__text { font-size: 18px; }

.results { display: flex; flex-direction: column; gap: 40px; padding: 72px var(--gutter) 80px; background: var(--deep); color: var(--on-deep); }
.results .section-title em { color: var(--stone); }
.results__list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0 40px; margin: 0; padding: 0; list-style: none; }
.results__list li { display: flex; flex-direction: column; gap: 8px; padding: 22px 0 30px; border-top: 1px solid var(--deep-line); }
.results__list .cs-mono { color: var(--stone); }
.results__list h3 { font-size: 28px; font-weight: 520; }
.results__list p, .results__note { color: var(--on-deep-muted); }
.results__note { max-width: 60ch; padding-top: 24px; border-top: 1px solid var(--deep-line); }

.model { display: flex; flex-direction: column; gap: 40px; padding: 80px var(--gutter); scroll-margin-top: 80px; }
.model__head { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: end; gap: 20px 56px; }
.model__head p { max-width: 38em; color: var(--muted); font-size: 18px; }
.model__relations { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; margin: 0; padding: 0; list-style: none; }
.model__relations li { display: flex; align-items: flex-start; gap: 16px; padding: 20px 22px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--surface); }
.model__relations div { display: flex; flex-direction: column; gap: 4px; }
.model__relations strong { font-size: 18px; }
.model__relations span { color: var(--muted); font-size: 15.5px; }
.model__sheet { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px 48px; }
.block__title { padding-bottom: 12px; border-bottom: 1.5px solid var(--ink); }
.block__fields { display: grid; grid-template-columns: minmax(0, 1fr) auto; margin: 0; }
.block__fields dt, .block__fields dd { padding: 11px 0; border-bottom: 1px solid var(--line); }
.block__fields dd { display: flex; align-items: center; justify-content: flex-end; margin: 0; padding-left: 16px; color: var(--muted); font-size: 11px; }
.block__fields dd[data-who='LEA'] { color: var(--rel-mentioned); }
.block__fields dd[data-who='DIDEROT'] { color: var(--rel-collected); }
.model__note { max-width: 62ch; font-size: 18px; }

.plan { display: flex; flex-direction: column; gap: 32px; scroll-margin-top: 80px; border-top: 1px solid var(--line); }
.plan__chart { display: flex; flex-direction: column; gap: 6px; max-width: 980px; }
.plan__months { display: grid; grid-template-columns: repeat(12, 1fr); color: var(--muted); text-align: center; }
.plan__rows { display: flex; flex-direction: column; gap: 14px; margin: 0; padding: 0; list-style: none; }
.plan__bar { display: grid; grid-template-columns: repeat(12, 1fr); height: 12px; border-radius: 999px; background: var(--soft); }
.plan__bar i { border-radius: 999px; background: var(--slate); transform-origin: left; }
.is-in .plan__bar i { animation: grow 0.9s var(--ease) both; }
@keyframes grow { from { transform: scaleX(0); } to { transform: none; } }
.plan__rows p { margin-top: 6px; }


@media (max-width: 960px) {
  .about, .model__head, .model__sheet { grid-template-columns: minmax(0, 1fr); }
  .results__list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .model__relations { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 620px) { .results__list { grid-template-columns: minmax(0, 1fr); } }
</style>
