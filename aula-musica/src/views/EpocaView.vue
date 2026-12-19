<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import Ronda from '@/components/Ronda.vue'
import Icono from '@/components/Icono.vue'
import PerdidoView from './PerdidoView.vue'
import { EPOCAS, epoca, anio } from '@/content/historia/index.js'
import { anotarHistoria, progreso } from '@/store/progreso.js'
import { barajar } from '@/utils.js'
import { ponerTitulo } from '@/router.js'

const props = defineProps({ id: { type: String, required: true } })
const e = computed(() => epoca(props.id))
const i = computed(() => EPOCAS.findIndex((x) => x.id === props.id))
const anterior = computed(() => EPOCAS[i.value - 1] ?? null)
const siguiente = computed(() => EPOCAS[i.value + 1] ?? null)
const test = ref(false)
const cuerpo = ref(null)

// El repaso usa el mismo componente que la práctica, con preguntas fijas barajadas.
let cola = []
const gen = computed(() => ({
  id: 'historia-' + props.id,
  titulo: 'Repaso de ' + e.value.nombre,
  niveles: [],
  crear() {
    if (!cola.length) cola = barajar(e.value.test)
    const q = cola.pop()
    return { tipo: 'opciones', ...q, opciones: barajar(q.opciones).map((o) => ({ id: o, texto: o })) }
  },
}))
const SECCIONES = ['Contexto', 'Rasgos', 'Géneros', 'Compositores', 'En España', 'Para escuchar', 'Fechas', 'Repaso']
const rotulos = computed(() => (props.id === 'musica-tradicional-espanola' ? SECCIONES.map((s) => (s === 'Compositores' ? 'Recopiladores e intérpretes' : s === 'En España' ? 'En Salamanca' : s)) : SECCIONES))
const irA = (k) => cuerpo.value?.querySelectorAll('section')[k]?.scrollIntoView({ behavior: 'smooth' })
onMounted(() => { if (e.value) ponerTitulo(e.value.nombre) })
</script>

<template>
  <PerdidoView v-if="!e" />
  <article v-else class="epoca">
    <header class="epoca__cabeza">
      <div class="contenedor">
        <p class="migas"><RouterLink to="/historia">Historia</RouterLink><span aria-hidden="true">/</span><span>{{ anio(e.desde) }} a {{ anio(e.hasta) }}</span></p>
        <h1 class="titulo-xl">{{ e.nombre }}</h1>
        <p class="epoca__lema">{{ e.lema }}</p>
        <p class="entrada" v-html="e.resumen" />
      </div>
    </header>

    <div class="contenedor leccion__rejilla">
      <nav class="leccion__indice no-imprimir" aria-label="En este capítulo">
        <p class="leccion__indice-rotulo">En este capítulo</p>
        <ol><li v-for="(s, k) in rotulos" :key="s"><button type="button" @click="irA(k)">{{ s }}</button></li></ol>
      </nav>

      <div ref="cuerpo" class="epoca__cuerpo">
        <section class="prosa"><h2>{{ rotulos[0] }}</h2><p v-for="(p, k) in e.contexto" :key="k" v-html="p" /></section>

        <section>
          <h2>{{ rotulos[1] }}</h2>
          <dl class="rasgos"><template v-for="r in e.rasgos" :key="r[0]"><dt>{{ r[0] }}</dt><dd v-html="r[1]" /></template></dl>
        </section>

        <section>
          <h2>{{ rotulos[2] }}</h2>
          <ul class="generos"><li v-for="g in e.generos" :key="g.nombre"><h3>{{ g.nombre }}</h3><p v-html="g.texto" /></li></ul>
        </section>

        <section>
          <h2>{{ rotulos[3] }}</h2>
          <ul class="compositores">
            <li v-for="c in e.compositores" :key="c.nombre">
              <div><h3>{{ c.nombre }}</h3><p class="compositores__datos">{{ [c.fechas, c.lugar].filter(Boolean).join(', ') }}</p></div>
              <div><p v-html="c.texto" /><p v-if="c.obras.length" class="compositores__obras"><span>Obras: </span><span v-html="c.obras.map((o) => `<em>${o}</em>`).join('; ')" /></p></div>
            </li>
          </ul>
        </section>

        <section class="prosa"><h2>{{ rotulos[4] }}</h2><p v-for="(p, k) in e.espana" :key="k" v-html="p" /></section>

        <section>
          <h2>{{ rotulos[5] }}</h2>
          <ol class="escuchas">
            <li v-for="x in e.escucha" :key="x.obra">
              <p class="escuchas__obra"><em>{{ x.obra }}</em><span>{{ [x.autor, x.fecha].filter(Boolean).join(', ') }}</span></p>
              <p v-html="x.fijate" />
            </li>
          </ol>
        </section>

        <section>
          <h2>{{ rotulos[6] }}</h2>
          <ol class="hitos"><li v-for="h in e.hitos" :key="h.anio + h.texto"><span>{{ anio(h.anio) }}</span><p v-html="h.texto" /></li></ol>
        </section>

        <section class="epoca__test">
          <h2>{{ rotulos[7] }}</h2>
          <template v-if="!test">
            <p>{{ e.test.length }} preguntas sobre este capítulo, con explicación en cada una.<template v-if="progreso.historia[e.id]"> Tu mejor resultado: {{ progreso.historia[e.id].test }} %.</template></p>
            <button type="button" class="boton" @click="test = true"><Icono n="play" /><span>Empezar el repaso</span></button>
          </template>
          <Ronda v-else :gen="gen" :n="e.test.length" @fin="(r) => anotarHistoria(e.id, r.pct)" @salir="test = false" />
        </section>

        <nav class="leccion__vecinas no-imprimir" aria-label="Otras épocas">
          <RouterLink v-if="anterior" :to="`/historia/${anterior.id}`" class="vecina"><span class="nota-menor"><Icono n="atras" />Anterior</span><strong>{{ anterior.nombre }}</strong></RouterLink><span v-else />
          <RouterLink v-if="siguiente" :to="`/historia/${siguiente.id}`" class="vecina vecina--sig"><span class="nota-menor">Siguiente<Icono n="flecha" /></span><strong>{{ siguiente.nombre }}</strong></RouterLink>
        </nav>
      </div>
    </div>
  </article>
</template>

<style>
.epoca { --c: var(--a-historia); }
.epoca__cabeza { padding: clamp(2rem, 5vw, 3.8rem) 0 clamp(1.8rem, 4vw, 2.8rem); border-top: 3px solid var(--a-historia); border-bottom: 1px solid var(--linea); }
.epoca__lema { margin: 0.8rem 0 1.2rem; font-family: var(--serif); font-style: italic; font-size: clamp(1.3rem, 2.4vw, 1.75rem); line-height: 1.25; color: var(--a-historia); max-width: 40rem; }
.epoca__cuerpo { max-width: 48rem; }
.epoca__cuerpo section { margin-bottom: 3.2rem; scroll-margin-top: 5.5rem; }
.epoca__cuerpo h2 { font-family: var(--serif); font-weight: 400; font-size: clamp(1.7rem, 3vw, 2.2rem); margin: 0 0 1.1rem; }
.rasgos { display: grid; grid-template-columns: minmax(7rem, max-content) minmax(0, 1fr); gap: 0; margin: 0; border-top: 1px solid var(--linea); }
.rasgos dt, .rasgos dd { padding: 0.8rem 0; border-bottom: 1px solid var(--linea); margin: 0; }
.rasgos dt { padding-right: 1.6rem; font-family: var(--serif); font-style: italic; font-size: 1.22rem; line-height: 1.35; color: var(--a-historia); }
.generos { list-style: none; margin: 0; padding: 0; columns: 2; column-gap: 2.6rem; }
.generos li { break-inside: avoid; margin-bottom: 1.4rem; }
.generos h3, .compositores h3 { font-size: 1.08rem; margin-bottom: 0.2rem; }
.generos p { margin: 0; font-size: 0.98rem; }
.compositores { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--linea); }
.compositores li { display: grid; grid-template-columns: 13.5rem minmax(0, 1fr); gap: 0.2rem 1.8rem; padding: 1.05rem 0; border-bottom: 1px solid var(--linea); }
.compositores p { margin: 0; }
.compositores__datos { font-size: 0.93rem; color: var(--suave); }
.compositores__obras { margin-top: 0.3rem !important; font-size: 0.95rem; color: var(--suave); }
.escuchas { list-style: none; margin: 0; padding: 0; display: grid; gap: 1.5rem; }
.escuchas li { padding-left: 1.2rem; border-left: 3px solid var(--oro); }
.escuchas p { margin: 0; }
.escuchas__obra { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 0.8rem; }
.escuchas__obra em { font-family: var(--serif); font-size: 1.4rem; line-height: 1.25; color: var(--tinta); }
.escuchas__obra span { font-size: 0.93rem; color: var(--suave); }
.hitos { list-style: none; margin: 0; padding: 0; }
.hitos li { display: grid; grid-template-columns: 6rem minmax(0, 1fr); gap: 1rem; padding: 0.5rem 0; align-items: baseline; }
.hitos span { font-family: var(--serif); font-size: 1.35rem; line-height: 1.1; color: var(--tinta); }
.hitos p { margin: 0; }
.epoca__test { padding: 1.6rem 0 0; border-top: 1px solid var(--linea); }
@media (max-width: 720px) {
  .generos { columns: 1; }
  .compositores li, .rasgos { grid-template-columns: minmax(0, 1fr); }
  .rasgos dt { border-bottom: 0; padding-bottom: 0; } .rasgos dd { padding-top: 0.15rem; }
}
</style>
