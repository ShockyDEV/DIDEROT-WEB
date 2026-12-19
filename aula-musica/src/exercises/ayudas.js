// Piezas comunes de los generadores de ejercicios.
import { midi, nombre, cercaDe, enRango, diatonica } from '@/music/pitch.js'
import { tono, nombreTono } from '@/music/keys.js'
import { deletrear, describir } from '@/music/chords.js'
import { lineaAbc, satbAbc } from '@/music/abc.js'
import { PASO_ACORDE, tempoSuelto } from '@/music/tempos.js'

/** La octava más baja de una clase de nota que queda por encima de `previo`. */
export function porEncima(clase, previo) {
  return enRango(clase, midi(previo) + 1, midi(previo) + 12)[0]
}

/** Las notas del acorde apiladas desde el bajo, en posición cerrada. */
export function apilar(ac, cerca = 57) {
  const orden = [...ac.notas.slice(ac.bajo), ...ac.notas.slice(0, ac.bajo)]
  const out = []
  for (const clase of orden) out.push(out.length ? porEncima(clase, out[out.length - 1]) : cercaDe(clase, cerca))
  return out
}

/** Clave que deja las notas dentro o cerca del pentagrama. */
export const claveDe = (notas) => (Math.min(...notas.map(midi)) < 55 ? 'fa' : 'sol')

/** Un acorde (o varios) como redondas en un pentagrama, con su armadura. */
export function abcAcordes(t, grupos, { marcas = null, armadura = true } = {}) {
  const todas = grupos.flat()
  return lineaAbc({
    // Un acorde solo se deja sonar algo más que una serie de ellos.
    tempo: grupos.length > 1 ? tempoSuelto(4) : 150,
    t, clave: claveDe(todas), sinCompas: true, armaduraVisible: armadura,
    elementos: grupos.map((g, i) => ({ n: g, d: 4, bajo: marcas?.[i] })),
  })
}

export const midis = (notas) => notas.map(midi)

/** Frase para la explicación: «Mi, Sol♯, Si, Re: séptima de dominante sobre Mi». */
export function explicarAcorde(ac) {
  return `${deletrear(ac)}: ${describir(ac)} sobre ${nombre(ac.raiz)}`
}

const ESTADO3 = ['en estado fundamental', 'en primera inversión (la tercera en el bajo)', 'en segunda inversión (la quinta en el bajo)']
const ESTADO4 = [...ESTADO3, 'en tercera inversión (la séptima en el bajo)']
export const estadoDe = (ac) => (ac.notas.length === 3 ? ESTADO3 : ESTADO4)[ac.bajo] ?? ''

export const enTono = (t) => `en ${nombreTono(tono(t))}`

/** Cuatro voces de una realización, como partitura de piano. */
export function abcRealizacion(r, marcas, opciones = {}) {
  return satbAbc({ t: r.tono, voces: r.voces, marcas, ...opciones })
}

/** Eventos de sonido de una realización: un acorde tras otro. */
export function sonidoRealizacion(voces, paso = PASO_ACORDE) {
  return voces.map((v, i) => ({ t: i * paso, notas: v.map(midi), dur: paso * (i === voces.length - 1 ? 1.9 : 0.97) }))
}

export const GRADOS = ['tónica', 'supertónica', 'mediante', 'subdominante', 'dominante', 'superdominante', 'sensible']
export const ordinal = (n) => ['1.º', '2.º', '3.º', '4.º', '5.º', '6.º', '7.º'][n - 1]

/** Dónde está una nota en el pentagrama: «2.ª línea», «3.er espacio»… */
export function lugarEnPentagrama(p, clave) {
  const base = clave === 'fa' ? 2 * 7 + 4 : 4 * 7 + 2
  const pos = diatonica(p) - base
  if (pos >= 0 && pos <= 8) {
    if (pos % 2 === 0) return `en la ${['1.ª', '2.ª', '3.ª', '4.ª', '5.ª'][pos / 2]} línea`
    return `en el ${['1.er', '2.º', '3.er', '4.º'][(pos - 1) / 2]} espacio`
  }
  if (pos < 0) return pos === -1 ? 'justo debajo de la primera línea' : pos === -2 ? 'en la primera línea adicional inferior' : 'por debajo del pentagrama, con líneas adicionales'
  return pos === 9 ? 'justo encima de la quinta línea' : pos === 10 ? 'en la primera línea adicional superior' : 'por encima del pentagrama, con líneas adicionales'
}
