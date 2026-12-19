<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import Ronda from '@/components/Ronda.vue'
import Icono from '@/components/Icono.vue'
import PerdidoView from './PerdidoView.vue'
import { generador } from '@/exercises/index.js'
import { leccion as buscarLeccion } from '@/content/itinerario/index.js'
import { progreso } from '@/store/progreso.js'
import { haySonido } from '@/music/audio.js'
import { ponerTitulo } from '@/router.js'

const props = defineProps({ id: { type: String, required: true }, nivel: { type: String, default: '' } })
const ruta = useRoute()
const router = useRouter()
const gen = computed(() => generador(props.id))
const nivelActual = computed(() => (gen.value?.niveles.some((n) => n.id === props.nivel) ? props.nivel : gen.value?.niveles[0].id))
const datosNivel = computed(() => gen.value?.niveles.find((n) => n.id === nivelActual.value))
const origen = computed(() => (ruta.query.leccion ? buscarLeccion(String(ruta.query.leccion)) : null))
const empezada = ref(false)
const mejor = computed(() => progreso.ejercicios[`${props.id}:${nivelActual.value}`]?.mejor ?? null)
const deOido = computed(() => gen.value?.area === 'oido' || /oir|oido/.test(nivelActual.value ?? ''))

function irANivel(id) {
  empezada.value = false
  router.replace({ name: 'ejercicio', params: { id: props.id, nivel: id }, query: ruta.query })
}
onMounted(() => { if (gen.value) ponerTitulo(gen.value.titulo) })
watch(() => props.nivel, () => { empezada.value = false })
</script>

<template>
  <PerdidoView v-if="!gen" />
  <section v-else class="sala">
    <div class="estrecho">
      <p class="migas">
        <RouterLink to="/practica">Práctica</RouterLink>
        <template v-if="origen"><span aria-hidden="true">/</span><RouterLink :to="`/leccion/${origen.id}`">{{ origen.titulo }}</RouterLink></template>
      </p>
      <h1 class="titulo-l">{{ gen.titulo }}</h1>
      <p class="entrada">{{ gen.resumen }}</p>

      <div v-if="gen.niveles.length > 1" class="pestanas sala__niveles" role="tablist" aria-label="Nivel">
        <button v-for="n in gen.niveles" :key="n.id" type="button" role="tab" class="pestana" :aria-selected="n.id === nivelActual" @click="irANivel(n.id)">{{ n.nombre }}</button>
      </div>

      <div v-if="!empezada" class="sala__antes">
        <dl class="datos">
          <dt>Nivel</dt><dd>{{ datosNivel.nombre }}: {{ datosNivel.detalle.charAt(0).toLowerCase() + datosNivel.detalle.slice(1) }}</dd>
          <dt>Ronda</dt><dd>10 preguntas, con explicación en cada una</dd>
          <dt v-if="mejor !== null">Tu mejor ronda</dt><dd v-if="mejor !== null">{{ mejor }} %</dd>
        </dl>
        <p v-if="deOido && haySonido()" class="nota-menor">Este ejercicio necesita sonido: sube el volumen o ponte auriculares.</p>
        <button type="button" class="boton" @click="empezada = true"><Icono n="play" /><span>Empezar</span></button>
      </div>
      <Ronda v-else :key="nivelActual" :gen="gen" :nivel="nivelActual" :leccion="origen?.id ?? null" class="sala__ronda" @nivel="irANivel" @salir="empezada = false" />
    </div>
  </section>
</template>

<style>
.sala__niveles { margin-top: 1.8rem; }
.sala__antes { display: grid; gap: 1.2rem; justify-items: start; margin-top: 1.8rem; }
.sala__ronda { margin-top: 1.8rem; }
</style>
