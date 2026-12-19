// Acordes a partir de su cifrado en números romanos.
//
// Sintaxis (pensada para escribirla a mano en las lecciones):
//   I  ii  iii  IV  V  vi  viio        tríadas (mayúscula mayor, minúscula menor,
//                                      «o» disminuida, «+» aumentada)
//   I6  I64                            inversiones de la tríada
//   V7  V65  V43  V42                  séptimas y sus inversiones
//   viio7  viiø7  iiø65                «o7» séptima disminuida, «ø7» semidisminuida
//   V9  Vb9  V11  V13  Iadd6  Iadd9    novenas, undécimas, decimoterceras y notas añadidas
//   V7/V  viio7/ii  V65/IV             dominantes secundarias (el destino tras la barra)
//   bVI  bVII  bII                     grados rebajados (intercambio modal)
//   N6  It+6  Fr+6  Al+6  Su+6         sexta napolitana y sextas aumentadas
//
// En modo menor, V y viio llevan la sensible (7.º grado elevado); VII en
// mayúscula es el acorde sobre el 7.º grado natural (la subtónica).

import { transportar, entreClases, mismaClase, nombre, LETRAS } from './pitch.js'
import { tono, escala, grado } from './keys.js'

const NUM = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7 }
const ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']

const FIGURAS = {
  '': { tipo: 'triada', bajo: 'R' },
  6: { tipo: 'triada', bajo: '3' },
  64: { tipo: 'triada', bajo: '5' },
  7: { tipo: 'septima', bajo: 'R' },
  65: { tipo: 'septima', bajo: '3' },
  43: { tipo: 'septima', bajo: '5' },
  42: { tipo: 'septima', bajo: '7' },
  2: { tipo: 'septima', bajo: '7' },
  9: { tipo: 'novena', bajo: 'R' },
  b9: { tipo: 'novena', bajo: 'R', novenaMenor: true },
  11: { tipo: 'undecima', bajo: 'R' },
  13: { tipo: 'decimotercera', bajo: 'R' },
  add6: { tipo: 'add6', bajo: 'R' },
  add9: { tipo: 'add9', bajo: 'R' },
}

/** Descompone el cifrado en sus partes, sin construir todavía el acorde. */
export function leerCifrado(sym) {
  const s = sym.trim().replace(/°/g, 'o').replace(/%/g, 'ø').replace(/♭/g, 'b').replace(/♯/g, '#')
  let m = /^N(6)?$/.exec(s)
  if (m) return { sym: s, especial: 'N', figura: m[1] ?? '' }
  m = /^(It|Fr|Al|Ger|Su)\+6$/.exec(s)
  if (m) return { sym: s, especial: m[1] === 'Ger' ? 'Al' : m[1] }
  const [cabeza, destino] = s.split('/')
  m = /^([b#])?(VII|VI|IV|V|III|II|I|vii|vi|iv|v|iii|ii|i)(o|ø|\+)?(add6|add9|b9|64|65|43|42|13|11|6|7|9|2)?$/.exec(cabeza)
  if (!m) throw new Error(`Cifrado no válido: «${sym}»`)
  const out = {
    sym: s,
    alt: m[1] === 'b' ? -1 : m[1] === '#' ? 1 : 0,
    grado: NUM[m[2].toUpperCase()],
    mayuscula: m[2] === m[2].toUpperCase(),
    signo: m[3] ?? '',
    figura: m[4] ?? '',
  }
  if (destino !== undefined) {
    const d = /^([b#])?(VII|VI|IV|V|III|II|I|vii|vi|iv|v|iii|ii|i)$/.exec(destino)
    if (!d) throw new Error(`Destino no válido en «${sym}»`)
    out.destino = { alt: d[1] === 'b' ? -1 : d[1] === '#' ? 1 : 0, grado: NUM[d[2].toUpperCase()], mayuscula: d[2] === d[2].toUpperCase(), texto: destino }
  }
  return out
}

const alterar = (p, n) => ({ ...p, alt: p.alt + n })

/** Fundamental de un grado: en menor, el vii minúsculo va sobre la sensible. */
function fundamental(t, g, mayuscula, alt) {
  let p
  if (t.modo === 'm' && g === 7 && !mayuscula) p = grado(t, 7, 'armonica')
  else p = grado(t, g)
  return alterar(p, alt)
}

const TRIADA = { M: ['M3', 'P5'], m: ['m3', 'P5'], d: ['m3', 'd5'], A: ['M3', 'A5'] }

/**
 * Construye el acorde que nombra `sym` en la tonalidad `t`.
 * Devuelve sus notas (clases, con ortografía) y lo que hace falta para
 * enlazarlo: cuál va en el bajo, cuáles no se duplican y hacia dónde resuelven.
 */
export function acorde(sym, t) {
  t = tono(t)
  const c = leerCifrado(sym)
  if (c.especial === 'N') return napolitana(c, t)
  if (c.especial) return sextaAumentada(c, t)

  // Las dominantes secundarias se construyen en la tonalidad del destino.
  let ctx = t
  if (c.destino) {
    const d = c.destino
    ctx = { tonica: fundamental(t, d.grado, d.mayuscula, d.alt), modo: d.mayuscula ? 'M' : 'm' }
  }
  const f = FIGURAS[c.figura]
  const raiz = fundamental(ctx, c.grado, c.mayuscula, c.alt)
  const calidad = c.signo === 'o' || c.signo === 'ø' ? 'd' : c.signo === '+' ? 'A' : c.mayuscula ? 'M' : 'm'
  const notas = [raiz, transportar(raiz, TRIADA[calidad][0]), transportar(raiz, TRIADA[calidad][1])]
  const partes = ['R', '3', '5']
  const natural = escala(ctx)

  let septima = null
  if (['septima', 'novena', 'undecima', 'decimotercera'].includes(f.tipo)) {
    if (c.signo === 'o') septima = 'd7'
    else if (c.signo === 'ø') septima = 'm7'
    else {
      // La séptima diatónica: la nota de la escala que cae una 7ª sobre la fundamental.
      const cand = natural.find((p) => p.step === (raiz.step + 6) % 7)
      const iv = entreClases(raiz, cand).codigo
      septima = iv === 'm7' || iv === 'M7' ? iv : 'm7'
      // Un acorde mayor fuera de su sitio (dominante secundaria, grado rebajado
      // con función de dominante) lleva séptima menor.
      if (c.destino && calidad === 'M') septima = 'm7'
    }
    notas.push(transportar(raiz, septima))
    partes.push('7')
  }
  if (['novena', 'undecima', 'decimotercera'].includes(f.tipo)) {
    const cand = natural.find((p) => p.step === (raiz.step + 1) % 7)
    let iv = entreClases(raiz, cand).codigo === 'm2' ? 'm9' : 'M9'
    // La novena de dominante en menor es menor: sale de la escala armónica.
    if (f.novenaMenor) iv = 'm9'
    notas.push(transportar(raiz, iv))
    partes.push('9')
  }
  if (['undecima', 'decimotercera'].includes(f.tipo)) {
    notas.push(transportar(raiz, 'P11'))
    partes.push('11')
  }
  if (f.tipo === 'decimotercera') {
    const cand = natural.find((p) => p.step === (raiz.step + 5) % 7)
    notas.push(transportar(raiz, entreClases(raiz, cand).codigo === 'm6' ? 'm13' : 'M13'))
    partes.push('13')
  }
  if (f.tipo === 'add6') { notas.push(transportar(raiz, 'M6')); partes.push('6') }
  if (f.tipo === 'add9') { notas.push(transportar(raiz, 'M9')); partes.push('9') }

  // Notas con tendencia. La sensible sube; séptimas y novenas bajan.
  const tendencias = []
  const sensibleLocal = grado(ctx, 7, 'armonica')
  const esDominante = (c.grado === 5 && (calidad === 'M' || calidad === 'A')) || (c.grado === 7 && calidad === 'd' && mismaClase(raiz, sensibleLocal))
  if (esDominante) {
    const i = notas.findIndex((p) => mismaClase(p, sensibleLocal))
    if (i >= 0) tendencias.push({ i, dir: 'sube', que: 'sensible' })
  }
  partes.forEach((p, i) => {
    if (p === '7') tendencias.push({ i, dir: 'baja', que: 'séptima' })
    if (p === '9' && f.tipo !== 'add9') tendencias.push({ i, dir: 'baja', que: 'novena' })
    if (p === '11') tendencias.push({ i, dir: 'baja', que: 'undécima' })
    if (p === '13') tendencias.push({ i, dir: 'baja', que: 'decimotercera' })
  })

  const FUNCION = { 1: 'T', 2: 'S', 3: 'T', 4: 'S', 5: 'D', 6: 'T', 7: 'D' }
  let funcion = FUNCION[c.grado]
  if (c.destino) funcion = 'D'
  if (c.grado === 7 && !esDominante) funcion = 'S'
  if (c.grado === 5 && calidad === 'm') funcion = 'S'

  return {
    sym: c.sym, tono: t, contexto: ctx, grado: c.grado, alt: c.alt, calidad, septima, tipo: f.tipo,
    notas, partes, bajo: partes.indexOf(f.bajo), raiz, tendencias, funcion,
    dominante: esDominante, destino: c.destino ?? null,
  }
}

function napolitana(c, t) {
  const raiz = alterar(grado(t, 2), t.modo === 'M' ? -1 : -1)
  // En menor el 2.º grado natural ya está a un tono de la tónica: rebajarlo da
  // el semitono. En mayor ocurre lo mismo.
  const notas = [raiz, transportar(raiz, 'M3'), transportar(raiz, 'P5')]
  return {
    sym: c.sym, tono: t, contexto: t, grado: 2, alt: -1, calidad: 'M', septima: null, tipo: 'triada',
    notas, partes: ['R', '3', '5'], bajo: c.figura === '6' ? 1 : 0, raiz,
    tendencias: [{ i: 0, dir: 'baja', que: '2.º grado rebajado', suave: true }],
    funcion: 'S', dominante: false, destino: null, especial: 'N',
  }
}

function sextaAumentada(c, t) {
  const tonica = t.tonica
  // El bajo es el 6.º grado menor (el natural del modo menor); arriba, el 4.º
  // grado elevado. Entre los dos forman la sexta aumentada que da nombre al acorde.
  const b6 = transportar(tonica, 'm6')
  const s4 = transportar(tonica, 'A4')
  const notas = [b6, tonica, s4]
  const partes = ['b6', '1', '#4']
  if (c.especial === 'Fr') { notas.splice(2, 0, transportar(tonica, 'M2')); partes.splice(2, 0, '2') }
  if (c.especial === 'Al') { notas.splice(2, 0, transportar(tonica, 'm3')); partes.splice(2, 0, 'b3') }
  if (c.especial === 'Su') { notas.splice(2, 0, transportar(tonica, 'A2')); partes.splice(2, 0, '#2') }
  const tendencias = [
    { i: 0, dir: 'baja', que: '6.º grado rebajado' },
    { i: partes.indexOf('#4'), dir: 'sube', que: '4.º grado elevado' },
  ]
  return {
    sym: c.sym, tono: t, contexto: t, grado: 6, alt: 0, calidad: 'aum6', septima: null, tipo: 'aum6',
    notas, partes, bajo: 0, raiz: b6, tendencias, funcion: 'S', dominante: false, destino: null, especial: c.especial,
  }
}

// ------------------------------------------------------------------ Nombres

const CALIDAD = { M: 'mayor', m: 'menor', d: 'disminuido', A: 'aumentado' }

/** Descripción en palabras: «acorde mayor», «séptima de dominante»… */
export function describir(a) {
  if (a.especial === 'N') return 'sexta napolitana'
  if (a.especial) return 'sexta aumentada ' + { It: 'italiana', Fr: 'francesa', Al: 'alemana', Su: 'suiza' }[a.especial]
  if (a.tipo === 'triada') return 'tríada ' + { M: 'mayor', m: 'menor', d: 'disminuida', A: 'aumentada' }[a.calidad]
  if (a.tipo === 'septima') {
    const k = a.calidad + a.septima
    return {
      Mm7: 'séptima de dominante', MM7: 'séptima mayor', mm7: 'séptima menor', mM7: 'menor con séptima mayor',
      dm7: 'séptima semidisminuida', dd7: 'séptima disminuida', AM7: 'aumentado con séptima mayor', Am7: 'aumentado con séptima menor',
    }[k] ?? 'acorde de séptima'
  }
  return { novena: 'acorde de novena', undecima: 'acorde de undécima', decimotercera: 'acorde de decimotercera', add6: 'tríada con sexta añadida', add9: 'tríada con novena añadida' }[a.tipo]
}

/** Cifrado americano: «Am», «E7», «Bm7(♭5)», «G♯º7», «Dm/F». */
export function americano(a) {
  const L = (p) => LETRAS[p.step] + ({ '-2': '♭♭', '-1': '♭', 0: '', 1: '♯', 2: '𝄪' }[p.alt])
  let s
  if (a.especial === 'N') s = L(a.raiz)
  else if (a.especial) return { It: 'It⁺⁶', Fr: 'Fr⁺⁶', Al: 'Al⁺⁶', Su: 'Su⁺⁶' }[a.especial]
  else {
    const base = L(a.raiz)
    const tri = { M: '', m: 'm', d: 'º', A: '+' }[a.calidad]
    if (a.tipo === 'triada') s = base + tri
    else if (a.tipo === 'add6') s = base + tri + '6'
    else if (a.tipo === 'add9') s = base + tri + '(add9)'
    else {
      const k = a.calidad + a.septima
      const sept = { Mm7: '7', MM7: 'maj7', mm7: 'm7', mM7: 'm(maj7)', dm7: 'm7(♭5)', dd7: 'º7', AM7: '+maj7', Am7: '+7' }[k]
      s = base + sept
      if (a.tipo === 'novena') s = s.replace(/7/, entreClases(a.raiz, a.notas[4]).codigo === 'm2' ? '7(♭9)' : '9')
      if (a.tipo === 'undecima') s = s.replace(/7/, '11')
      if (a.tipo === 'decimotercera') s = s.replace(/7/, '13')
    }
  }
  const bajo = a.notas[a.bajo]
  return mismaClase(bajo, a.raiz) ? s : `${s}/${L(bajo)}`
}

/** Las notas del acorde dichas en español, empezando por la del bajo: «Mi, Sol♯, Si, Re». */
export function deletrear(a) {
  const orden = [...a.notas.slice(a.bajo), ...a.notas.slice(0, a.bajo)]
  return orden.map((p) => nombre(p)).join(', ')
}

/**
 * Partes del cifrado para componerlo en pantalla: el grado, el signo de
 * calidad en voladita y las cifras apiladas (6 sobre 4, 6 sobre 5…).
 */
export function partesCifrado(sym) {
  const c = leerCifrado(sym)
  if (c.especial === 'N') return { num: 'N', cifras: c.figura ? ['6'] : [] }
  if (c.especial) return { num: c.especial, cifras: ['+6'] }
  const n = ROM[c.grado - 1]
  const figs = {
    '': [], 6: ['6'], 64: ['6', '4'], 7: ['7'], 65: ['6', '5'], 43: ['4', '3'], 42: ['4', '2'], 2: ['2'],
    9: ['9'], b9: ['♭9'], 11: ['11'], 13: ['13'], add6: ['add6'], add9: ['add9'],
  }[c.figura]
  return {
    pre: c.alt === -1 ? '♭' : c.alt === 1 ? '♯' : '',
    num: c.mayuscula ? n : n.toLowerCase(),
    signo: { o: 'º', 'ø': 'ø', '+': '+' }[c.signo] ?? '',
    cifras: figs,
    destino: c.destino ? (c.destino.alt === -1 ? '♭' : c.destino.alt === 1 ? '♯' : '') + (c.destino.mayuscula ? ROM[c.destino.grado - 1] : ROM[c.destino.grado - 1].toLowerCase()) : '',
  }
}

/** El cifrado en una sola línea de texto: «V⁶₅/V» se queda en «V65/V» legible. */
export function textoCifrado(sym) {
  const p = partesCifrado(sym)
  return (p.pre ?? '') + p.num + (p.signo ?? '') + p.cifras.join('') + (p.destino ? '/' + p.destino : '')
}

// ------------------------------------------------------------ Vocabularios

/** Tríadas diatónicas de una tonalidad, en estado fundamental. */
export const triadasDiatonicas = (t) => (tono(t).modo === 'M'
  ? ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'viio']
  : ['i', 'iio', 'III', 'iv', 'V', 'VI', 'viio'])

export const septimasDiatonicas = (t) => (tono(t).modo === 'M'
  ? ['I7', 'ii7', 'iii7', 'IV7', 'V7', 'vi7', 'viiø7']
  : ['i7', 'iiø7', 'III7', 'iv7', 'V7', 'VI7', 'viio7'])

export const dominantesSecundarias = (t) => (tono(t).modo === 'M'
  ? ['V7/ii', 'V7/iii', 'V7/IV', 'V7/V', 'V7/vi']
  : ['V7/III', 'V7/iv', 'V7/V', 'V7/VI', 'V7/VII'])

/** ¿Suenan igual dos acordes (mismas notas escritas y mismo bajo)? */
export function mismoAcorde(a, b) {
  if (a.notas.length !== b.notas.length) return false
  if (!mismaClase(a.notas[a.bajo], b.notas[b.bajo])) return false
  return a.notas.every((p) => b.notas.some((q) => mismaClase(p, q)))
}
