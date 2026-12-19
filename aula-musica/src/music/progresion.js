// Lee una progresión escrita a mano y la deja lista para realizarla.
//
//   'I IV | V7 I'            las barras separan compases; el compás se reparte
//                            entre sus acordes
//   'V7:1'                   duración fija (en negras) de un acorde
//   'I vi=[G]ii V7 I'        modulación con acorde pivote: el mismo acorde es vi
//                            en el tono de partida y ii en Sol mayor; lo que
//                            sigue se lee ya en Sol mayor
//   'I [G]V65 I'             cambio de tono sin pivote (modulación cromática):
//                            desde ahí los cifrados son de Sol mayor
import { acorde, mismoAcorde } from './chords.js'
import { tono, nombreTono } from './keys.js'

const REPARTO = {
  4: { 1: [4], 2: [2, 2], 3: [2, 1, 1], 4: [1, 1, 1, 1] },
  3: { 1: [3], 2: [2, 1], 3: [1, 1, 1] },
  2: { 1: [2], 2: [1, 1] },
}

export function leerProgresion(texto, compas = '4/4') {
  const [n, d] = compas.split('/').map(Number)
  const pulsos = (n * 4) / d
  const simbolos = [], duraciones = []
  const conBarras = texto.includes('|')
  for (const trozo of texto.split('|')) {
    const fichas = trozo.trim().split(/\s+/).filter(Boolean)
    if (!fichas.length) continue
    const reparto = conBarras ? (REPARTO[pulsos]?.[fichas.length] ?? fichas.map(() => pulsos / fichas.length)) : fichas.map(() => (pulsos >= 4 ? 2 : pulsos))
    fichas.forEach((f, i) => {
      const [sym, dur] = f.split(':')
      simbolos.push(sym)
      duraciones.push(dur ? Number(dur) : reparto[i])
    })
  }
  return { simbolos, duraciones }
}

const abreviado = (t) => nombreTono(t).replace(' mayor', ' M').replace(' menor', ' m')

/**
 * Convierte el texto en acordes ya construidos (cada uno en su tonalidad) y
 * en las marcas que irán bajo la partitura.
 */
export function construirProgresion(tonoInicial, texto, compas = '4/4') {
  const { simbolos, duraciones } = leerProgresion(texto, compas)
  let actual = tono(tonoInicial)
  const acordes = [], marcas = []
  for (const s of simbolos) {
    let m = /^(.+)=\[([A-Ga-g][#b]?m?)\](.+)$/.exec(s)
    if (m) {
      const viejo = acorde(m[1], actual)
      const nuevoTono = tono(m[2])
      const nuevo = acorde(m[3], nuevoTono)
      if (!mismoAcorde(viejo, nuevo)) throw new Error(`«${m[1]}» y «${m[3]}» no son el mismo acorde: no sirve de pivote.`)
      acordes.push(nuevo)
      marcas.push(`p:${m[1]}|${abreviado(nuevoTono)}|${m[3]}`)
      actual = nuevoTono
      continue
    }
    m = /^\[([A-Ga-g][#b]?m?)\](.+)$/.exec(s)
    if (m) {
      actual = tono(m[1])
      acordes.push(acorde(m[2], actual))
      marcas.push(`m:${abreviado(actual)}|${m[2]}`)
      continue
    }
    acordes.push(acorde(s, actual))
    marcas.push(s)
  }
  return { acordes, marcas, duraciones, tonoFinal: actual }
}
