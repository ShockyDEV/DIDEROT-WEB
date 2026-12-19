// Tonalidades y escalas.
import { nota, nombre, quintas, desdeQuintas, transportar, mod, LETRAS } from './pitch.js'

const GRADOS_MAYOR = ['P1', 'M2', 'M3', 'P4', 'P5', 'M6', 'M7']
const GRADOS_MENOR = ['P1', 'M2', 'm3', 'P4', 'P5', 'm6', 'm7']

/**
 * «C», «Am», «F#m», «Bb» → { tonica, modo }. También admite el objeto ya hecho.
 * El modo es 'M' (mayor) o 'm' (menor).
 */
export function tono(s) {
  if (typeof s !== 'string') return s
  const m = /^([A-Ga-g](?:##|bb|#|b)?)(m)?$/.exec(s.trim())
  if (!m) throw new Error(`Tonalidad no válida: «${s}»`)
  return { tonica: nota(m[1].charAt(0).toUpperCase() + m[1].slice(1)), modo: m[2] ? 'm' : 'M' }
}

export const codigoTono = (t) => LETRAS[t.tonica.step] + ({ '-1': 'b', 0: '', 1: '#' }[t.tonica.alt] ?? '') + (t.modo === 'm' ? 'm' : '')
export const nombreTono = (t) => `${nombre(tono(t).tonica)} ${tono(t).modo === 'm' ? 'menor' : 'mayor'}`

/** Número de alteraciones de la armadura: positivo sostenidos, negativo bemoles. */
export function armadura(t) {
  t = tono(t)
  return quintas(t.tonica) - (t.modo === 'm' ? 3 : 0)
}

/** Las notas alteradas por la armadura, en su orden (Fa Do Sol… o Si Mi La…). */
export function alteracionesArmadura(t) {
  const n = armadura(t)
  const out = []
  if (n > 0) for (let i = 0; i < n; i++) out.push(desdeQuintas(6 + i))
  if (n < 0) for (let i = 0; i < -n; i++) out.push(desdeQuintas(-2 - i))
  return out
}

/**
 * Escala de siete notas. En menor, `forma` puede ser 'natural', 'armonica'
 * (7.º grado elevado) o 'melodica' (6.º y 7.º elevados, como al subir).
 */
export function escala(t, forma = 'natural') {
  t = tono(t)
  const ivs = t.modo === 'm' ? [...GRADOS_MENOR] : [...GRADOS_MAYOR]
  if (t.modo === 'm' && forma !== 'natural') ivs[6] = 'M7'
  if (t.modo === 'm' && forma === 'melodica') ivs[5] = 'M6'
  return ivs.map((iv) => transportar(t.tonica, iv))
}

/** Grado de la escala (1..7) como clase de nota. */
export const grado = (t, n, forma = 'natural') => escala(t, forma)[mod(n - 1, 7)]

export function relativa(t) {
  t = tono(t)
  return t.modo === 'M'
    ? { tonica: transportar(t.tonica, '-m3'), modo: 'm' }
    : { tonica: transportar(t.tonica, 'm3'), modo: 'M' }
}

/** Misma tónica, otro modo (Do mayor y Do menor): tonos homónimos. */
export const homonima = (t) => ({ tonica: tono(t).tonica, modo: tono(t).modo === 'M' ? 'm' : 'M' })

/**
 * Tonalidades vecinas: las que tienen la misma armadura o una alteración de
 * diferencia. Son las de los grados ii, iii, IV, V y vi en mayor, y las de
 * III, iv, v, VI y VII en menor.
 */
export function vecinas(t) {
  t = tono(t)
  const esc = escala(t)
  const lista = t.modo === 'M'
    ? [[2, 'm', 'ii'], [3, 'm', 'iii'], [4, 'M', 'IV'], [5, 'M', 'V'], [6, 'm', 'vi']]
    : [[3, 'M', 'III'], [4, 'm', 'iv'], [5, 'm', 'v'], [6, 'M', 'VI'], [7, 'M', 'VII']]
  return lista.map(([g, modo, rn]) => ({ tono: { tonica: esc[g - 1], modo }, grado: rn }))
}

/** Tonalidades que se usan en los ejercicios: hasta `max` alteraciones. */
export function tonalidades({ max = 4, modos = ['M', 'm'] } = {}) {
  const out = []
  for (let n = -max; n <= max; n++) {
    if (modos.includes('M')) out.push({ tonica: desdeQuintas(n), modo: 'M' })
    if (modos.includes('m')) out.push({ tonica: desdeQuintas(n + 3), modo: 'm' })
  }
  return out
}
