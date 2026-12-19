<script setup>
// Pinta el contenido de una lección a partir de sus bloques. Las lecciones
// son datos (texto, ejemplos, preguntas), no maquetación: así todas tienen
// la misma forma y añadir una nueva es escribir su contenido.
import { computed, ref } from 'vue'
import Partitura from './Partitura.vue'
import Ejemplo from './Ejemplo.vue'
import Teclado from './Teclado.vue'
import Pregunta from './Pregunta.vue'
import Ronda from './Ronda.vue'
import Icono from './Icono.vue'
import { acorde, textoCifrado } from '@/music/chords.js'
import { escala as hacerEscala, tono as leerTono } from '@/music/keys.js'
import { notas as leerNotas, nota as leerNota } from '@/music/pitch.js'
import { lineaAbc } from '@/music/abc.js'
import { tempoSuelto } from '@/music/tempos.js'
import { apilar, abcAcordes, porEncima } from '@/exercises/ayudas.js'
import { generador } from '@/exercises/index.js'
import { prosa } from '@/music/prosa.js'

const props = defineProps({
  bloques: { type: Array, required: true },
  leccion: { type: String, default: null },
})

const NOTAS = {
  clave: 'Idea clave', ojo: 'Cuidado', historia: 'Un poco de historia', truco: 'Truco', ejemplo: 'En el repertorio', resumen: 'En resumen',
}

/** Cada bloque de música se convierte aquí en la partitura que lo dibuja. */
function abcDe(b) {
  if (b.t === 'acordes') {
    const t = b.tono
    const grupos = b.acordes.map((s) => apilar(acorde(s, t), b.cerca ?? (leerTono(t).modo === 'M' ? 60 : 57)))
    return abcAcordes(t, grupos, { marcas: b.sinCifrado ? null : b.acordes, armadura: b.armadura !== false })
  }
  if (b.t === 'escala') {
    const t = leerTono(b.tono)
    const clases = hacerEscala(t, b.forma ?? 'natural')
    const lista = [{ ...clases[0], oct: b.octava ?? (clases[0].step >= 5 ? 3 : 4) }]
    for (let i = 1; i < 7; i++) lista.push(porEncima(clases[i], lista[i - 1]))
    lista.push(porEncima(clases[0], lista[6]))
    const marcas = b.marcas ?? ['1', '2', '3', '4', '5', '6', '7', '8']
    return lineaAbc({ t: b.tono, sinCompas: true, armaduraVisible: !!b.armadura, elementos: lista.map((n, i) => ({ n, d: 1, bajo: marcas[i] ? 't:' + marcas[i] : null })) })
  }
  if (b.t === 'notas') {
    // «C4 E4 G4» una tras otra; con corchetes, «[C4 E4 G4]», a la vez.
    const elementos = []
    const re = /\[([^\]]+)\]|(\S+)/g
    let m, i = 0
    while ((m = re.exec(b.notas))) {
      const n = m[1] ? leerNotas(m[1]) : m[2] === 'z' ? null : leerNota(m[2])
      elementos.push({ n, d: b.d?.[i] ?? b.dur ?? 1, bajo: b.etiquetas?.[i] ? 't:' + b.etiquetas[i] : null })
      i++
    }
    return lineaAbc({ tempo: b.compas ? 80 : tempoSuelto(b.dur ?? 1), t: b.tono ?? 'C', clave: b.clave ?? 'sol', sinCompas: !b.compas, compas: b.compas ?? '4/4', armaduraVisible: !!b.armadura, elementos })
  }
  return b.abc
}

const abiertas = ref({})
const normalizar = (q) => ({
  tipo: 'opciones', ...q, enunciado: prosa(q.enunciado), explicacion: prosa(q.explicacion),
  opciones: (q.opciones ?? []).map((o) => (typeof o === 'string' ? { id: o, texto: prosa(o) } : o)),
})
</script>

<template>
  <div class="bloques prosa">
    <template v-for="(b, i) in bloques" :key="i">
      <p v-if="b.t === 'p'" v-html="prosa(b.h)" />
      <h2 v-else-if="b.t === 'h2'" :id="b.id" v-html="prosa(b.h)" />
      <h3 v-else-if="b.t === 'h3'" v-html="prosa(b.h)" />
      <component :is="b.ordenada ? 'ol' : 'ul'" v-else-if="b.t === 'lista'">
        <li v-for="(it, k) in b.items" :key="k" v-html="prosa(it)" />
      </component>

      <aside v-else-if="b.t === 'nota'" class="aviso" :class="`aviso--${b.tipo ?? 'clave'}`">
        <p class="aviso__rotulo">{{ b.titulo ?? NOTAS[b.tipo ?? 'clave'] }}</p>
        <div v-html="prosa(b.h)" />
      </aside>

      <div v-else-if="b.t === 'tabla'" class="tabla-desliza bloque-ancho">
        <table class="tabla">
          <thead v-if="b.cabecera"><tr><th v-for="(c, k) in b.cabecera" :key="k" scope="col" v-html="prosa(c)" /></tr></thead>
          <tbody><tr v-for="(f, k) in b.filas" :key="k"><td v-for="(c, j) in f" :key="j" v-html="prosa(c)" /></tr></tbody>
        </table>
        <p v-if="b.pie" class="nota-menor" v-html="prosa(b.pie)" />
      </div>

      <dl v-else-if="b.t === 'definiciones'" class="definiciones">
        <template v-for="(d, k) in b.items" :key="k"><dt v-html="prosa(d[0])" /><dd v-html="prosa(d[1])" /></template>
      </dl>

      <Ejemplo v-else-if="b.t === 'ejemplo'" class="bloque-ancho" :tono="b.tono" :prog="b.prog" :compas="b.compas" :pie="prosa(b.pie)" :inicio="b.inicio" :final="b.final" :soprano="b.soprano" :tempo="b.tempo" :sin-cifrado="b.sinCifrado" />

      <Partitura
        v-else-if="['acordes', 'escala', 'notas', 'partitura'].includes(b.t)" class="bloque-ancho"
        :abc="abcDe(b)" :pie="prosa(b.pie)" :ajustar="b.ajustar ?? b.t === 'partitura'" :compases-por-linea="b.compasesPorLinea ?? (b.ajustar ? 4 : 8)" :ancho-compas="b.ajustar ? 140 : 105" :tempo="b.tempo ?? 0"
        :ancho-maximo="b.ancho ?? (b.t === 'partitura' ? 760 : 620)" :sonido="b.sonido !== false" :descripcion="b.descripcion ?? 'Ejemplo en partitura'"
      />

      <Teclado v-else-if="b.t === 'teclado'" class="bloque-ancho" :marcadas="b.notas ?? []" :desde="b.desde ?? 60" :octavas="b.octavas ?? 2" :nombres="b.nombres !== false" :etiquetas="b.etiquetas ?? {}" :pie="prosa(b.pie)" />

      <div v-else-if="b.t === 'pregunta'" class="compruebalo bloque-ancho">
        <p class="antetitulo">Compruébalo</p>
        <Pregunta :pregunta="normalizar(b.q)" />
      </div>

      <div v-else-if="b.t === 'practica' && generador(b.gen)" class="practica-breve bloque-ancho">
        <template v-if="!abiertas[i]">
          <div>
            <p class="antetitulo">Practica ahora</p>
            <p class="practica-breve__titulo">{{ b.titulo ?? generador(b.gen).titulo }}</p>
            <p class="nota-menor">{{ b.texto ?? generador(b.gen).resumen }}</p>
          </div>
          <button type="button" class="boton" @click="abiertas[i] = true"><Icono n="play" /><span>{{ b.n ?? 5 }} preguntas</span></button>
        </template>
        <Ronda v-else :gen="generador(b.gen)" :nivel="b.nivel" :n="b.n ?? 5" :leccion="leccion" compacta @salir="abiertas[i] = false" />
      </div>

      <figure v-else-if="b.t === 'cita'" class="cita">
        <blockquote v-html="b.h" />
        <figcaption v-if="b.autor">{{ b.autor }}</figcaption>
      </figure>
    </template>
  </div>
</template>

<style>
.bloques > .bloque-ancho { max-width: 48rem; }
.aviso { margin: 1.6rem 0; padding: 0.2rem 0 0.2rem 1.2rem; border-left: 3px solid var(--oro); max-width: var(--lectura); }
.aviso__rotulo { margin: 0 0 0.2rem; font-family: var(--serif); font-style: italic; font-size: 1.2rem; color: var(--acento); }
.aviso > div > p:last-child, .aviso > div:last-child { margin-bottom: 0; }
.aviso--ojo { border-color: var(--mal); }
.aviso--ojo .aviso__rotulo { color: var(--mal); }
.aviso--historia, .aviso--ejemplo { border-color: var(--a-historia); }
.aviso--historia .aviso__rotulo, .aviso--ejemplo .aviso__rotulo { color: var(--a-historia); }
.aviso--resumen { border-color: var(--a-analisis); }
.aviso--resumen .aviso__rotulo { color: var(--a-analisis); }

.definiciones { display: grid; grid-template-columns: minmax(8rem, max-content) 1fr; gap: 0.6rem 1.4rem; margin: 1.4rem 0; }
.definiciones dt { font-family: var(--serif); font-style: italic; font-size: 1.2rem; color: var(--tinta); }
.definiciones dd { margin: 0; }
@media (max-width: 560px) { .definiciones { grid-template-columns: 1fr; gap: 0.1rem; } .definiciones dd { margin-bottom: 0.7rem; } }

.compruebalo { margin: 2rem 0; padding: 1.3rem 1.4rem 1.5rem; background: var(--tinte); border-radius: var(--radio); }
.compruebalo .pregunta__enunciado { font-size: 1.1rem; }
.practica-breve { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem 2rem; margin: 2rem 0; padding: 1.3rem 1.4rem; border: 1px solid var(--linea-fuerte); border-radius: var(--radio); background: var(--hoja); }
.practica-breve > .ronda { flex: 1 1 100%; }
.practica-breve__titulo { margin: 0; font-weight: 600; font-size: 1.14rem; color: var(--tinta); }
.practica-breve .nota-menor { margin: 0.15rem 0 0; }

.cita { margin: 1.8rem 0; max-width: var(--lectura); }
.cita blockquote { margin: 0; font-family: var(--serif); font-style: italic; font-size: 1.4rem; line-height: 1.35; color: var(--tinta); }
.cita figcaption { margin-top: 0.4rem; font-size: 0.92rem; color: var(--suave); }
</style>
