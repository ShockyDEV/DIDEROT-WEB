<script setup>
// Una pregunta de cualquier tipo: muestra el enunciado (con partitura o
// sonido si los hay), recoge la respuesta y la corrige al momento.
//   opciones   elegir una respuesta (texto, cifrado o partitura pequeña)
//   senalar    pulsar en la partitura el acorde que se pide
//   pentagrama escribir una o varias notas en el pentagrama
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import Partitura from './Partitura.vue'
import Pentagrama from './Pentagrama.vue'
import Cifra from './Cifra.vue'
import Icono from './Icono.vue'
import { tocar, callar, haySonido } from '@/music/audio.js'
import { cifra as cifraNota } from '@/music/pitch.js'

const props = defineProps({
  pregunta: { type: Object, required: true },
  // Sin corrección inmediata (diagnóstico): solo recoge la respuesta.
  silenciosa: { type: Boolean, default: false },
  noLoSe: { type: Boolean, default: false },
})
const emit = defineEmits(['respondida'])

const elegida = ref(null)
const respondida = ref(false)
const acierto = ref(false)
const senalado = ref([])
const escritas = ref([])
const sonandoAhora = ref(false)
const partitura = ref(null)

const q = computed(() => props.pregunta)

function escuchar() {
  const e = q.value.escucha
  if (!e) return
  sonandoAhora.value = true
  const eventos = typeof e.eventos === 'function' ? e.eventos() : e.eventos
  tocar(eventos, { timbre: e.timbre ?? 'piano', alTerminar: () => { sonandoAhora.value = false } })
}

function cerrar(ok, respuesta) {
  respondida.value = true
  acierto.value = ok
  emit('respondida', { ok, respuesta })
}

function elegir(op) {
  if (respondida.value) return
  elegida.value = op.id
  if (props.silenciosa) { emit('respondida', { ok: op.id === q.value.correcta, respuesta: op.id }); return }
  cerrar(op.id === q.value.correcta, op.id)
}

function noSe() {
  if (respondida.value) return
  elegida.value = '__nose'
  if (props.silenciosa) { emit('respondida', { ok: false, respuesta: null, nose: true }); return }
  cerrar(false, null)
}

function alSenalar(i) {
  if (respondida.value) return
  senalado.value = [i]
  cerrar(q.value.correctas.includes(i), i)
}

function comprobarPentagrama() {
  const dadas = escritas.value.map(cifraNota).sort().join(' ')
  const buenas = [...q.value.respuesta].map(cifraNota).sort().join(' ')
  // Si no importa la octava, se comparan solo las clases de nota.
  const sinOct = (lista) => [...new Set(lista.map((p) => cifraNota({ step: p.step, alt: p.alt })))].sort().join(' ')
  const ok = q.value.sinOctava ? sinOct(escritas.value) === sinOct(q.value.respuesta) : dadas === buenas
  cerrar(ok, dadas)
}

const destacados = computed(() => {
  if (q.value.tipo !== 'senalar') return q.value.partitura?.destacados ?? []
  if (!respondida.value) return senalado.value
  return q.value.correctas
})

// Atajos de teclado: 1–9 para elegir opción, R para repetir el sonido.
function tecla(e) {
  if (e.target.closest('input, textarea, select')) return
  if (q.value.tipo === 'opciones' && !respondida.value && /^[1-9]$/.test(e.key)) {
    const op = q.value.opciones[Number(e.key) - 1]
    if (op) { e.preventDefault(); elegir(op) }
  }
  if ((e.key === 'r' || e.key === 'R') && q.value.escucha) { e.preventDefault(); escuchar() }
}

onMounted(() => {
  window.addEventListener('keydown', tecla)
  // El sonido de la pregunta arranca solo (ya ha habido un gesto del usuario).
  if (q.value.escucha && q.value.autoescucha !== false) setTimeout(escuchar, 350)
})
onBeforeUnmount(() => { window.removeEventListener('keydown', tecla); callar() })
</script>

<template>
  <div class="pregunta" :class="{ 'pregunta--hecha': respondida }">
    <p class="pregunta__enunciado" v-html="q.enunciado" />

    <div v-if="q.escucha && haySonido()" class="pregunta__escucha">
      <button type="button" class="boton oro" @click="escuchar">
        <Icono :n="sonandoAhora ? 'oido' : 'play'" /><span>{{ sonandoAhora ? 'Sonando…' : 'Escuchar otra vez' }}</span>
      </button>
      <span class="nota-menor">También con la tecla R</span>
    </div>

    <Partitura
      v-if="q.partitura && q.tipo !== 'pentagrama'" ref="partitura" class="pregunta__partitura"
      :abc="respondida && q.partitura.abcResuelta ? q.partitura.abcResuelta : q.partitura.abc"
      :compacta="q.partitura.compacta" :ancho-maximo="q.partitura.anchoMaximo ?? 560"
      :sonido="q.partitura.sonido !== false" :timbre="q.partitura.timbre ?? 'piano'"
      :ocultar-marcas="!respondida && q.partitura.ocultarMarcas"
      :pulsable="q.tipo === 'senalar' && !respondida" :destacados="destacados"
      :descripcion="q.partitura.descripcion ?? 'Partitura de la pregunta'"
      @evento="alSenalar"
    />

    <!-- Elegir una opción -->
    <div v-if="q.tipo === 'opciones'" class="opciones" :class="{ 'opciones--partituras': q.opciones.some((o) => o.abc), 'opciones--cortas': q.opciones.every((o) => (o.texto ?? o.cifra ?? '').length <= 14 && !o.abc) }" role="group" aria-label="Respuestas">
      <button
        v-for="(op, i) in q.opciones" :key="op.id" type="button" class="opcion"
        :class="{
          'opcion--elegida': elegida === op.id,
          'opcion--bien': respondida && op.id === q.correcta,
          'opcion--mal': respondida && elegida === op.id && op.id !== q.correcta,
        }"
        :disabled="respondida" @click="elegir(op)"
      >
        <span class="opcion__tecla" aria-hidden="true">{{ i + 1 }}</span>
        <Cifra v-if="op.cifra" :sym="op.cifra" />
        <Partitura v-else-if="op.abc" :abc="op.abc" compacta :sonido="false" :ancho-maximo="op.ancho ?? 300" :descripcion="op.descripcion ?? `Opción ${i + 1}`" />
        <span v-else v-html="op.texto" />
        <Icono v-if="respondida && op.id === q.correcta" n="bien" class="opcion__marca" />
        <Icono v-else-if="respondida && elegida === op.id" n="mal" class="opcion__marca" />
      </button>
    </div>
    <p v-if="q.tipo === 'opciones' && noLoSe && !respondida" class="pregunta__nose">
      <button type="button" class="enlace-sub" @click="noSe">No lo sé</button>
    </p>

    <!-- Señalar en la partitura -->
    <p v-if="q.tipo === 'senalar' && !respondida" class="pregunta__pista nota-menor">Pulsa en la partitura el acorde que corresponda.</p>

    <!-- Escribir en el pentagrama -->
    <div v-if="q.tipo === 'pentagrama'" class="pregunta__pentagrama">
      <Pentagrama
        v-model="escritas" :clave="q.clave ?? 'sol'" :tono="q.tono ?? 'C'" :fijas="q.fijas ?? []" :maximo="q.maximo ?? q.respuesta.length"
        :bloqueado="respondida" :solucion="respondida ? q.respuesta : null"
      />
      <button v-if="!respondida" type="button" class="boton" :disabled="!escritas.length" @click="comprobarPentagrama">Comprobar</button>
    </div>

    <div v-if="respondida && !silenciosa" class="veredicto" :class="acierto ? 'veredicto--bien' : 'veredicto--mal'" role="status">
      <p class="veredicto__titulo"><Icono :n="acierto ? 'bien' : 'mal'" />{{ acierto ? (q.bien ?? 'Correcto') : (q.casi ?? 'No es eso') }}</p>
      <p v-if="q.explicacion" class="veredicto__texto" v-html="q.explicacion" />
    </div>
  </div>
</template>

<style>
.pregunta__enunciado { font-size: 1.22rem; line-height: 1.4; color: var(--tinta); font-weight: 600; margin: 0 0 1.1rem; max-width: 40rem; }
.pregunta__enunciado em { font-family: var(--serif); font-size: 1.12em; font-weight: 400; }
.pregunta__escucha { display: flex; flex-wrap: wrap; align-items: center; gap: 0.6rem 1rem; margin-bottom: 1.2rem; }
.pregunta__partitura { margin: 0 0 1.2rem; max-width: 36rem; }
.pregunta__pista { margin: -0.4rem 0 1rem; }
.pregunta__nose { margin: 0.9rem 0 0; }
.pregunta__pentagrama { display: grid; gap: 1rem; justify-items: start; }

.opciones { display: grid; grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr)); gap: 0.6rem; max-width: 46rem; }
.opciones--cortas { grid-template-columns: repeat(auto-fit, minmax(8.5rem, 1fr)); }
.opciones--partituras { grid-template-columns: repeat(auto-fit, minmax(17rem, 1fr)); }
.opcion {
  position: relative; display: flex; align-items: center; gap: 0.7rem; min-height: 3.2rem; padding: 0.6rem 0.9rem;
  background: var(--hoja); border: 1px solid var(--linea-fuerte); border-radius: var(--radio); color: var(--tinta);
  font-weight: 600; text-align: left; cursor: pointer; transition: border-color 0.15s, background 0.15s, transform 0.15s var(--suavizado);
}
.opcion:hover:not(:disabled) { border-color: var(--marca); transform: translateY(-1px); }
.opcion:disabled { cursor: default; color: var(--suave); }
.opcion__tecla { flex: none; width: 1.35rem; font-family: var(--serif); font-style: italic; font-size: 1.05rem; font-weight: 400; color: var(--suave); }
.opcion__marca { margin-left: auto; width: 1.2rem; height: 1.2rem; flex: none; }
.opcion .partitura { margin: 0; flex: 1; }
.opcion .partitura__marco { border: 0; background: none; }
.opcion--bien { border-color: var(--bien); background: var(--bien-fondo); color: var(--bien) !important; }
.opcion--bien .cifra { color: var(--bien); }
.opcion--mal { border-color: var(--mal); background: var(--mal-fondo); color: var(--mal) !important; }
.opcion--mal .cifra { color: var(--mal); }
@media (hover: none) { .opcion__tecla { display: none; } }

.veredicto { margin-top: 1.2rem; padding: 0.9rem 1.1rem; border-left: 3px solid; border-radius: 0 var(--radio) var(--radio) 0; max-width: 46rem; }
.veredicto--bien { border-color: var(--bien); background: var(--bien-fondo); }
.veredicto--mal { border-color: var(--mal); background: var(--mal-fondo); }
.veredicto__titulo { display: flex; align-items: center; gap: 0.45rem; margin: 0; font-weight: 700; }
.veredicto--bien .veredicto__titulo { color: var(--bien); }
.veredicto--mal .veredicto__titulo { color: var(--mal); }
.veredicto__titulo svg { width: 1.15rem; height: 1.15rem; }
.veredicto__texto { margin: 0.35rem 0 0; color: var(--texto); }
.veredicto__texto strong { color: var(--tinta); }
</style>
