// De notas a notación ABC, que es lo que dibuja la partitura.
//
// Las marcas que van bajo o sobre el pentagrama (cifrados, cadencias, frases)
// se escriben como anotaciones que empiezan por «~»: la partitura las cambia
// por una etiqueta compuesta o por un hueco para rellenar.

import { tono, codigoTono, armadura, alteracionesArmadura } from './keys.js'
import { TEMPO_VOCES } from './tempos.js'

const LETRA = ['C', 'D', 'E', 'F', 'G', 'A', 'B']

/** Duración en negras → sufijo ABC con L:1/4. */
export function duracionAbc(n) {
  const tabla = { 0.25: '/4', 0.5: '/2', 0.75: '3/4', 1: '', 1.5: '3/2', 2: '2', 3: '3', 4: '4', 6: '6', 8: '8' }
  if (tabla[n] !== undefined) return tabla[n]
  // Cualquier otra, como fracción de dieciseisavos.
  const d = Math.round(n * 4)
  return `${d}/4`
}

const altura = (p) => {
  const l = LETRA[p.step]
  if (p.oct >= 5) return l.toLowerCase() + "'".repeat(p.oct - 5)
  return l + ','.repeat(4 - p.oct)
}
const SIGNO = { '-2': '__', '-1': '_', 0: '=', 1: '^', 2: '^^' }

/**
 * Lleva la cuenta de las alteraciones de un compás, como hace quien escribe a
 * mano: solo pone el signo cuando la nota no coincide con la armadura o con
 * lo último que se escribió en esa misma línea o espacio.
 */
export function escritor(t, { suelto = false } = {}) {
  const arm = {}
  for (const p of alteracionesArmadura(tono(t))) arm[p.step] = p.alt
  let estado = {}
  return {
    barra() { estado = {} },
    nota(p) {
      const clave = p.step + ':' + p.oct
      const vigente = estado[clave] ?? arm[p.step] ?? 0
      let s = altura(p)
      const deArmadura = arm[p.step] ?? 0
      if (p.alt !== vigente || (suelto && p.alt !== deArmadura)) { s = SIGNO[p.alt] + s; estado[clave] = p.alt }
      return s
    },
  }
}

const cabecera = ({ t, compas = '4/4', titulo = '', tempo = null, sinCompas = false }) => [
  'X:1',
  titulo ? `T:${titulo}` : null,
  sinCompas ? 'M:none' : `M:${compas}`,
  'L:1/4',
  tempo ? `% tempo=${tempo}` : null,
  '%%stretchlast 1',
].filter(Boolean)

const pulsosDe = (compas) => {
  const [n, d] = compas.split('/').map(Number)
  return (n * 4) / d
}

/**
 * Cuatro voces en sistema de piano (soprano y contralto arriba, tenor y bajo
 * abajo). `voces` es una lista de disposiciones [B, T, A, S]; `duraciones`,
 * en negras (por defecto, blancas); `marcas`, el texto bajo cada acorde.
 */
export function satbAbc({ t, compas = '4/4', voces, duraciones = null, marcas = null, tempo = TEMPO_VOCES, anacrusa = 0, barraFinal = true, debajo = null, encima = null }) {
  t = tono(t)
  const dur = duraciones ?? voces.map(() => 2)
  const porCompas = pulsosDe(compas)
  const lineas = ['', '', '', '']
  const esc = [escritor(t), escritor(t), escritor(t), escritor(t)]
  let llevo = anacrusa ? porCompas - anacrusa : 0
  voces.forEach((v, k) => {
    for (let voz = 0; voz < 4; voz++) {
      // Bajo el bajo, el cifrado y lo que se pida en «debajo» (cadencias);
      // sobre el soprano, lo de «encima» (letras de frase).
      let marca = ''
      if (voz === 0 && marcas && marcas[k]) marca += `"_~${marcas[k]}"`
      if (voz === 0 && debajo && debajo[k]) marca += `"_~${debajo[k]}"`
      if (voz === 3 && encima && encima[k]) marca += `"^~${encima[k]}"`
      lineas[voz] += marca + esc[voz].nota(v[voz]) + duracionAbc(dur[k]) + ' '
    }
    llevo += dur[k]
    if (Math.abs(llevo - porCompas) < 1e-6 || llevo > porCompas) {
      const ultimo = k === voces.length - 1
      for (let voz = 0; voz < 4; voz++) { lineas[voz] += ultimo && barraFinal ? '|]' : '| '; esc[voz].barra() }
      llevo = 0
    } else if (k === voces.length - 1) {
      for (let voz = 0; voz < 4; voz++) lineas[voz] += barraFinal ? '|]' : '|'
    }
  })
  return [
    ...cabecera({ t, compas, tempo }),
    '%%score {(S A) | (T B)}',
    'V:S clef=treble stem=up',
    'V:A clef=treble stem=down',
    'V:T clef=bass stem=up',
    'V:B clef=bass stem=down',
    `K:${codigoTono(t)}`,
    `[V:S] ${lineas[3]}`,
    `[V:A] ${lineas[2]}`,
    `[V:T] ${lineas[1]}`,
    `[V:B] ${lineas[0]}`,
  ].join('\n')
}

const CLAVES = { sol: 'treble', fa: 'bass', do3: 'alto', do4: 'tenor' }

/**
 * Una línea en un solo pentagrama. Cada elemento es una nota, un acorde
 * (lista de notas), o null para un silencio; puede llevar duración y marcas:
 *   { n: nota | [notas] | null, d: 1, bajo: 'V7', sobre: 'texto' }
 */
export function lineaAbc({ t = 'C', compas = '4/4', clave = 'sol', elementos, tempo = 80, sinCompas = false, barras = true, armaduraVisible = true }) {
  t = tono(t)
  const e = escritor(armaduraVisible ? t : 'C', { suelto: sinCompas && elementos.some((x) => Array.isArray(x?.n ?? x)) })
  const porCompas = pulsosDe(compas)
  let llevo = 0
  let s = ''
  elementos.forEach((el, k) => {
    const it = el && el.n !== undefined ? el : { n: el }
    const d = it.d ?? 1
    if (it.bajo) s += `"_~${it.bajo}"`
    if (it.sobre) s += `"^~${it.sobre}"`
    if (it.n === null) s += 'z'
    else if (Array.isArray(it.n)) s += '[' + [...it.n].sort((a, b) => a.oct * 7 + a.step - b.oct * 7 - b.step).map((p) => e.nota(p)).join('') + ']'
    else s += e.nota(it.n)
    s += duracionAbc(d) + ' '
    llevo += d
    const ultimo = k === elementos.length - 1
    if (!sinCompas && barras && llevo >= porCompas - 1e-6) { s += ultimo ? '|]' : '| '; e.barra(); llevo = 0 } else if (ultimo) s += '|]'
  })
  return [
    ...cabecera({ t, compas, tempo, sinCompas }),
    `K:${armaduraVisible ? codigoTono(t) : 'C'} clef=${CLAVES[clave] ?? clave}`,
    s,
  ].join('\n')
}

/** Solo la armadura de una tonalidad, sin notas: para preguntar por ella. */
export function armaduraAbc(t, clave = 'sol') {
  return ['X:1', 'M:none', 'L:1/4', '%%stretchlast 0', `K:${codigoTono(tono(t))} clef=${CLAVES[clave]}`, 'x4 |'].join('\n')
}

/** Texto para lectores de pantalla: «Armadura con tres sostenidos». */
export function describirArmadura(t) {
  const n = armadura(t)
  if (n === 0) return 'Armadura sin alteraciones'
  const cuantos = ['', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete'][Math.abs(n)]
  return `Armadura con ${cuantos} ${n > 0 ? 'sostenido' : 'bemol'}${Math.abs(n) > 1 ? (n > 0 ? 's' : 'es') : ''}`
}
