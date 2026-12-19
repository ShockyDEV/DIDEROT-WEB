// Alturas con ortografía. Una nota es su letra (0..6 = Do..Si), su alteración
// (-2..2) y su octava (Do4 = Do central). Guardar la letra y no solo el número
// de semitonos es lo que permite distinguir Sol♯ de La♭, es decir, escribir
// los acordes y los intervalos como se escriben en una partitura.

export const LETRAS = ['C', 'D', 'E', 'F', 'G', 'A', 'B']
export const NOMBRES = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si']
const SEMIS = [0, 2, 4, 5, 7, 9, 11]
const SIGNO = { '-2': '𝄫', '-1': '♭', 0: '', 1: '♯', 2: '𝄪' }
const SIGNO_ASCII = { '-2': 'bb', '-1': 'b', 0: '', 1: '#', 2: '##' }

const mod = (n, m) => ((n % m) + m) % m

/** «C#4», «Bb3», «F##5», «Ebb2»; sin octava devuelve una clase de nota. */
export function nota(s) {
  if (typeof s !== 'string') return s
  const m = /^([A-Ga-g])(##|bb|x|#|b)?(-?\d+)?$/.exec(s.trim())
  if (!m) throw new Error(`Nota no válida: «${s}»`)
  const step = LETRAS.indexOf(m[1].toUpperCase())
  const alt = { '##': 2, x: 2, '#': 1, b: -1, bb: -2 }[m[2]] ?? 0
  return m[3] === undefined ? { step, alt } : { step, alt, oct: Number(m[3]) }
}

export const notas = (s) => s.trim().split(/\s+/).map(nota)

export const midi = (p) => 12 * (p.oct + 1) + SEMIS[p.step] + p.alt
export const croma = (p) => mod(SEMIS[p.step] + p.alt, 12)
/** Posición en la escala de siete letras: sirve para contar líneas y espacios. */
export const diatonica = (p) => p.oct * 7 + p.step
export const mismaClase = (a, b) => a.step === b.step && a.alt === b.alt
export const igual = (a, b) => mismaClase(a, b) && a.oct === b.oct

export function cifra(p) {
  return LETRAS[p.step] + SIGNO_ASCII[p.alt] + (p.oct === undefined ? '' : p.oct)
}

/** Nombre en español: «Do♯», «Si♭»; con octava, «Do♯4». */
export function nombre(p, { octava = false } = {}) {
  return NOMBRES[p.step] + SIGNO[p.alt] + (octava && p.oct !== undefined ? p.oct : '')
}

// ---------------------------------------------------------------- Intervalos

// Un intervalo son dos distancias a la vez: cuántas letras se avanza (número)
// y cuántos semitonos (especie). Do–Mi y Do–Fa♭ suenan igual, pero uno es una
// 3ª y otro una 4ª.
const BASE = { P1: [0, 0], m2: [1, 1], M2: [1, 2], m3: [2, 3], M3: [2, 4], P4: [3, 5], P5: [4, 7], m6: [5, 8], M6: [5, 9], m7: [6, 10], M7: [6, 11], P8: [7, 12] }

/** «M3», «P5», «A4», «d7», «m9»… → { pasos, semis } */
export function intervalo(s) {
  if (typeof s !== 'string') return s
  const m = /^(-)?(dd|AA|[PMmAd])(\d+)$/.exec(s)
  if (!m) throw new Error(`Intervalo no válido: «${s}»`)
  const num = Number(m[3])
  const pasos = num - 1
  const simple = pasos % 7
  const octavas = Math.floor(pasos / 7)
  const justo = [0, 3, 4].includes(simple)
  const ref = SEMIS[simple] + 12 * octavas
  const q = m[2]
  let d
  if (justo) d = { P: 0, A: 1, AA: 2, d: -1, dd: -2 }[q]
  else d = { M: 0, m: -1, A: 1, AA: 2, d: -2, dd: -3 }[q]
  if (d === undefined) throw new Error(`Especie imposible para una ${num}ª: «${s}»`)
  const signo = m[1] ? -1 : 1
  return { pasos: signo * pasos, semis: signo * (ref + d) }
}

/** Intervalo de `a` a `b` (con octava las dos). Siempre se mide hacia arriba. */
export function entre(a, b) {
  let [grave, agudo] = [a, b]
  let sentido = 1
  if (diatonica(b) < diatonica(a) || (diatonica(b) === diatonica(a) && midi(b) < midi(a))) {
    ;[grave, agudo] = [b, a]
    sentido = -1
  }
  const pasos = diatonica(agudo) - diatonica(grave)
  const semis = midi(agudo) - midi(grave)
  return { pasos, semis, sentido, ...especie(pasos, semis) }
}

/** Intervalo ascendente entre dos clases de nota (sin octava), dentro de una octava. */
export function entreClases(a, b) {
  const pasos = mod(b.step - a.step, 7)
  const semis = mod(SEMIS[b.step] + b.alt - SEMIS[a.step] - a.alt + 6 * 12, 12)
  // Una 7ª aumentada o una 8ª disminuida dan la vuelta: se corrige a mano.
  const ajustado = pasos === 6 && semis <= 1 ? semis + 12 : pasos === 0 && semis >= 11 ? semis - 12 : semis
  return { pasos, semis: ajustado, ...especie(pasos, ajustado) }
}

function especie(pasos, semis) {
  const simple = mod(pasos, 7)
  const octavas = Math.floor(pasos / 7)
  const ref = SEMIS[simple] + 12 * octavas
  const d = semis - ref
  const justo = [0, 3, 4].includes(simple)
  const q = justo
    ? { 0: 'P', 1: 'A', 2: 'AA', '-1': 'd', '-2': 'dd' }[d]
    : { 0: 'M', '-1': 'm', 1: 'A', 2: 'AA', '-2': 'd', '-3': 'dd' }[d]
  const num = pasos + 1
  return { num, calidad: q ?? '?', codigo: (q ?? '?') + num }
}

const ESPECIE = { P: 'justa', M: 'mayor', m: 'menor', A: 'aumentada', d: 'disminuida', AA: 'doble aumentada', dd: 'doble disminuida' }

/** «3ª mayor», «5ª justa», «unísono», «8ª justa». */
export function nombreIntervalo(i) {
  const it = typeof i === 'string' ? { ...especie(intervalo(i).pasos, intervalo(i).semis) } : i
  if (it.num === 1 && it.calidad === 'P') return 'unísono'
  const esp = ESPECIE[it.calidad] ?? ''
  // «unísono» es masculino: «unísono aumentado».
  if (it.num === 1) return 'unísono ' + esp.replace(/a$/, 'o')
  return `${it.num}ª ${esp}`
}

/** Transporta una nota (con o sin octava) conservando la ortografía. */
export function transportar(p, iv) {
  const { pasos, semis } = intervalo(iv)
  const total = (p.oct ?? 4) * 7 + p.step + pasos
  const step = mod(total, 7)
  const oct = Math.floor(total / 7)
  const origen = 12 * ((p.oct ?? 4) + 1) + SEMIS[p.step] + p.alt
  const alt = origen + semis - (12 * (oct + 1) + SEMIS[step])
  if (alt < -3 || alt > 3) throw new Error('Alteración imposible al transportar')
  return p.oct === undefined ? { step, alt } : { step, alt, oct }
}

/** Sitúa una clase de nota en la octava que la deja lo más cerca posible de `ref` (MIDI). */
export function cercaDe(clase, ref) {
  let mejor = null
  for (let oct = 0; oct <= 8; oct++) {
    const p = { ...clase, oct }
    if (!mejor || Math.abs(midi(p) - ref) < Math.abs(midi(mejor) - ref)) mejor = p
  }
  return mejor
}

/** Todas las octavas de una clase de nota que caben entre dos límites MIDI. */
export function enRango(clase, min, max) {
  const out = []
  for (let oct = 0; oct <= 8; oct++) {
    const p = { ...clase, oct }
    const m = midi(p)
    if (m >= min && m <= max) out.push(p)
  }
  return out
}

/** Línea de quintas: Fa = -1, Do = 0, Sol = 1… Cada alteración suma o resta 7. */
export const quintas = (p) => [0, 2, 4, -1, 1, 3, 5][p.step] + 7 * p.alt

export function desdeQuintas(n) {
  const base = mod(n + 1, 7) // 0 = Fa
  const step = [3, 0, 4, 1, 5, 2, 6][base]
  const alt = Math.floor((n + 1) / 7)
  return { step, alt }
}

/** Escribe un MIDI con la ortografía más sencilla (sostenidos o bemoles). */
export function desdeMidi(m, bemoles = false) {
  const c = mod(m, 12)
  const oct = Math.floor(m / 12) - 1
  const sost = [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [3, 0], [3, 1], [4, 0], [4, 1], [5, 0], [5, 1], [6, 0]]
  const bem = [[0, 0], [1, -1], [1, 0], [2, -1], [2, 0], [3, 0], [4, -1], [4, 0], [5, -1], [5, 0], [6, -1], [6, 0]]
  const [step, alt] = (bemoles ? bem : sost)[c]
  return { step, alt, oct }
}

export { mod, SEMIS }
