// Escritura a cuatro voces: realiza un cifrado y revisa una realización.
//
// Una disposición es [bajo, tenor, contralto, soprano]. Las voces se nombran
// en masculino («el soprano», «el contralto»), como en los tratados. El buscador prueba
// todas las disposiciones posibles de cada acorde y se queda con el camino
// que enlaza mejor: sin quintas ni octavas seguidas, con la sensible y las
// séptimas resueltas, sin saltos difíciles y moviendo las voces lo menos
// posible. Las mismas reglas sirven para corregir lo que escribe el alumno.

import { midi, diatonica, enRango, mismaClase, transportar, nombre, mod } from './pitch.js'
import { tono } from './keys.js'
import { acorde } from './chords.js'

export const VOCES = ['bajo', 'tenor', 'contralto', 'soprano']
// Tesituras de coro mixto (MIDI): Mi2–Re4, Do3–La4, Sol3–Re5, Do4–La5.
export const TESITURA = [[40, 62], [48, 69], [55, 74], [60, 81]]
const GRAVE = 1000

const CL = (p) => ((p.step % 7) + 7) % 7

// ---------------------------------------------------------- Lo vertical

/**
 * Faltas de una disposición aislada: notas ajenas, duplicaciones, cruces…
 * `v` son cuatro notas con octava; devuelve una lista (vacía si está bien).
 */
export function faltasVerticales(ac, v) {
  const f = []
  const idx = v.map((p) => ac.notas.findIndex((q) => mismaClase(p, q)))
  idx.forEach((i, voz) => { if (i < 0) f.push({ codigo: 'nota-ajena', grave: true, voces: [voz], texto: `${nombre(v[voz])} no pertenece al acorde.` }) })
  if (f.length) return f
  const m = v.map(midi)

  if (idx[0] !== ac.bajo) f.push({ codigo: 'bajo', grave: true, voces: [0], texto: `El bajo debe llevar ${nombre(ac.notas[ac.bajo])}: es lo que pide el cifrado.` })
  for (let i = 0; i < 4; i++) {
    if (m[i] < TESITURA[i][0] || m[i] > TESITURA[i][1]) f.push({ codigo: 'tesitura', grave: true, voces: [i], texto: `El ${VOCES[i]} se sale de su tesitura.` })
  }
  for (let i = 0; i < 3; i++) {
    if (m[i] > m[i + 1]) f.push({ codigo: 'cruce', grave: true, voces: [i, i + 1], texto: `El ${VOCES[i]} queda por encima del ${VOCES[i + 1]}: las voces se cruzan.` })
  }
  if (m[3] - m[2] > 12) f.push({ codigo: 'distancia', grave: true, voces: [2, 3], texto: 'Entre soprano y contralto hay más de una octava.' })
  if (m[2] - m[1] > 12) f.push({ codigo: 'distancia', grave: true, voces: [1, 2], texto: 'Entre contralto y tenor hay más de una octava.' })
  if (m[1] - m[0] > 24) f.push({ codigo: 'distancia', grave: true, voces: [0, 1], texto: 'Entre tenor y bajo hay más de dos octavas.' })

  const cuenta = ac.notas.map((_, i) => idx.filter((x) => x === i).length)
  for (const t of ac.tendencias) {
    if (!t.suave && cuenta[t.i] > 1) f.push({ codigo: 'duplicacion', grave: true, voces: idx.map((x, voz) => (x === t.i ? voz : -1)).filter((x) => x >= 0), texto: `No se duplica la ${t.que} (${nombre(ac.notas[t.i])}): es una nota con resolución obligada.` })
  }
  const n = ac.notas.length
  const falta = (parte) => cuenta[ac.partes.indexOf(parte)] === 0
  if (n === 3 && ac.tipo === 'triada' && falta('3')) f.push({ codigo: 'incompleto', grave: true, voces: [], texto: 'Falta la tercera: sin ella no se sabe si el acorde es mayor o menor.' })
  if (n === 3 && ac.tipo === 'triada' && ac.bajo !== 0 && cuenta.some((c) => c === 0)) f.push({ codigo: 'incompleto', grave: true, voces: [], texto: 'Un acorde invertido debe estar completo.' })
  if (n === 3 && ac.bajo === 2 && cuenta[2] < 2) f.push({ codigo: 'duplicacion', grave: false, voces: [], texto: 'En el acorde de cuarta y sexta se duplica el bajo (la quinta).' })
  if (ac.especial === 'It' && cuenta[1] !== 2) f.push({ codigo: 'duplicacion', grave: true, voces: [], texto: 'En la sexta italiana se duplica la tónica.' })
  if (n === 4) {
    const completo = cuenta.every((c) => c === 1)
    const sinQuinta = ac.tipo === 'septima' && ac.bajo === 0 && cuenta[0] === 2 && cuenta[1] === 1 && cuenta[2] === 0 && cuenta[3] === 1
    if (!completo && !sinQuinta) f.push({ codigo: 'incompleto', grave: true, voces: [], texto: 'El acorde de cuatro notas va completo; solo en estado fundamental puede omitir la quinta duplicando la fundamental.' })
  }
  if (n >= 5) {
    const obligadas = { 5: ['R', '3', '7', '9'], 6: ['R', '7', '9', '11'], 7: ['R', '3', '7', '13'] }[n]
    const ok = obligadas.every((p) => cuenta[ac.partes.indexOf(p)] === 1) && cuenta.reduce((a, b) => a + b, 0) === 4
    if (!ok) f.push({ codigo: 'incompleto', grave: true, voces: [], texto: `A cuatro voces este acorde se escribe con ${obligadas.map((p) => ({ R: 'fundamental', 3: 'tercera', 7: 'séptima', 9: 'novena', 11: 'undécima', 13: 'decimotercera' })[p]).join(', ')}.` })
    const i9 = ac.partes.indexOf('9')
    const vozNovena = idx.indexOf(i9)
    if (n === 5 && vozNovena > 0) {
      if (m[vozNovena] - m[0] < 13) f.push({ codigo: 'novena', grave: true, voces: [0, vozNovena], texto: 'La novena va al menos a distancia de novena de la fundamental, nunca de segunda.' })
      const vozTercera = idx.indexOf(1)
      if (vozTercera > 0 && m[vozNovena] < m[vozTercera]) f.push({ codigo: 'novena', grave: true, voces: [vozTercera, vozNovena], texto: 'La novena se coloca por encima de la tercera.' })
    }
  }
  if (ac.tipo === 'add9') {
    const voz = idx.indexOf(ac.partes.indexOf('9'))
    if (voz > 0 && m[voz] - m[0] < 13) f.push({ codigo: 'novena', grave: true, voces: [0, voz], texto: 'La novena añadida va por encima de la octava de la fundamental.' })
  }
  return f
}

/** Coste de una disposición correcta: 0 es la más habitual. */
function costeVertical(ac, v, idx) {
  const m = v.map(midi)
  const cuenta = ac.notas.map((_, i) => idx.filter((x) => x === i).length)
  let c = 0
  if (ac.tipo === 'triada' && !ac.especial) {
    if (ac.bajo === 0) {
      if (cuenta[0] === 3) c += 7 // sin quinta: solo cuando ayuda al enlace
      else if (cuenta[1] === 2) c += ac.calidad === 'm' ? 3 : 5
      else if (cuenta[2] === 2) c += 4
    } else if (ac.bajo === 1) {
      if (ac.calidad === 'd') c += cuenta[1] === 2 ? 0 : 4
      else if (cuenta[1] === 2) c += 4
      else if (cuenta[2] === 2) c += 1
    }
  }
  if (ac.especial === 'N') c += cuenta[1] === 2 ? 0 : cuenta[2] === 2 ? 2 : 6
  if (ac.tipo === 'septima' && cuenta[2] === 0) c += 2
  if (m[1] - m[0] > 19) c += 2
  if (m[1] === m[0]) c += 3
  if (m[2] === m[1] || m[3] === m[2]) c += 4
  // Zona cómoda del soprano: del Mi4 al Fa5.
  if (m[3] > 77) c += (m[3] - 77) * 0.8
  if (m[3] < 64) c += (64 - m[3]) * 0.5
  return c
}

/** Todas las disposiciones correctas de un acorde, con su coste. */
export function disposiciones(ac) {
  const out = []
  const bajos = enRango(ac.notas[ac.bajo], ...TESITURA[0])
  const cand = (voz) => ac.notas.flatMap((p, i) => enRango(p, ...TESITURA[voz]).map((q) => ({ p: q, i, m: midi(q) })))
  const T = cand(1), A = cand(2), S = cand(3)
  for (const b of bajos) {
    const mb = midi(b)
    for (const t of T) {
      if (t.m < mb || t.m - mb > 24) continue
      for (const a of A) {
        if (a.m <= t.m || a.m - t.m > 12) continue
        for (const s of S) {
          if (s.m <= a.m || s.m - a.m > 12) continue
          const v = [b, t.p, a.p, s.p]
          const idx = [ac.bajo, t.i, a.i, s.i]
          if (faltasVerticales(ac, v).some((x) => x.grave) || (ac.notas.length === 3 && ac.bajo === 2 && idx.filter((x) => x === 2).length < 2)) continue
          out.push({ v, idx, m: [mb, t.m, a.m, s.m], coste: costeVertical(ac, v, idx) })
        }
      }
    }
  }
  return out
}

// -------------------------------------------------------- Lo horizontal

const intervaloClase = (grave, agudo) => ({ semis: mod(midi(agudo) - midi(grave), 12), pasos: mod(diatonica(agudo) - diatonica(grave), 7) })
const esQuinta = (g, a) => { const i = intervaloClase(g, a); return i.semis === 7 && i.pasos === 4 }
const esOctava = (g, a) => { const i = intervaloClase(g, a); return i.semis === 0 && i.pasos === 0 }

/**
 * Faltas al pasar de una disposición a la siguiente. Cada una dice qué voces
 * la cometen y lo explica. `leve` son las que se toleran pero conviene evitar.
 */
export function faltasEnlace(a1, v1, a2, v2) {
  const f = []
  const m1 = v1.map(midi), m2 = v2.map(midi)
  const d = m1.map((x, i) => m2[i] - x)
  const idx1 = v1.map((p) => a1.notas.findIndex((q) => mismaClase(p, q)))

  // Quintas y octavas seguidas (paralelas o por movimiento contrario).
  for (let i = 0; i < 4; i++) {
    for (let j = i + 1; j < 4; j++) {
      if (d[i] === 0 || d[j] === 0) continue
      for (const [es, plural] of [[esQuinta, 'quintas'], [esOctava, 'octavas']]) {
        if (es(v1[i], v1[j]) && es(v2[i], v2[j])) {
          const contrario = Math.sign(d[i]) !== Math.sign(d[j])
          f.push({
            codigo: plural, grave: true, voces: [i, j],
            texto: contrario
              ? `El ${VOCES[i]} y el ${VOCES[j]} forman dos ${plural} seguidas por movimiento contrario.`
              : `El ${VOCES[i]} y el ${VOCES[j]} se mueven en ${plural} paralelas.`,
          })
        }
      }
    }
  }
  // Quintas y octavas directas entre las voces extremas.
  if (d[0] !== 0 && d[3] !== 0 && Math.sign(d[0]) === Math.sign(d[3]) && Math.abs(d[3]) > 2) {
    const era = esQuinta(v1[0], v1[3]) || esOctava(v1[0], v1[3])
    if (!era && esQuinta(v2[0], v2[3])) f.push({ codigo: 'directas', grave: true, voces: [0, 3], texto: 'El bajo y el soprano llegan a una quinta por movimiento directo y el soprano lo hace por salto (quinta directa).' })
    if (!era && esOctava(v2[0], v2[3])) f.push({ codigo: 'directas', grave: true, voces: [0, 3], texto: 'El bajo y el soprano llegan a una octava por movimiento directo y el soprano lo hace por salto (octava directa).' })
  }
  // Solapamientos: una voz pasa por encima de donde estaba su vecina.
  for (let i = 0; i < 3; i++) {
    if (m2[i] > m1[i + 1]) f.push({ codigo: 'solapamiento', grave: false, peso: 30, voces: [i, i + 1], texto: `El ${VOCES[i]} sube por encima de la nota que acaba de dejar el ${VOCES[i + 1]}.` })
    if (m2[i + 1] < m1[i]) f.push({ codigo: 'solapamiento', grave: false, peso: 30, voces: [i, i + 1], texto: `El ${VOCES[i + 1]} baja por debajo de la nota que acaba de dejar el ${VOCES[i]}.` })
  }
  // Intervalos melódicos de cada voz.
  for (let i = 0; i < 4; i++) {
    if (d[i] === 0) continue
    const pasos = Math.abs(diatonica(v2[i]) - diatonica(v1[i]))
    const semis = Math.abs(d[i])
    const ref = [0, 2, 4, 5, 7, 9, 11][pasos % 7] + 12 * Math.floor(pasos / 7)
    const justo = [0, 3, 4].includes(pasos % 7)
    const aumentado = pasos > 0 && semis > ref
    const disminuido = pasos > 0 && semis < ref - (justo ? 0 : 1)
    if (aumentado) f.push({ codigo: 'melodico', grave: true, voces: [i], texto: `${cap(VOCES[i])}: salto de ${pasos + 1}ª aumentada (${nombre(v1[i])} a ${nombre(v2[i])}), difícil de entonar.` })
    else if (pasos === 6) f.push({ codigo: 'melodico', grave: true, voces: [i], texto: `${cap(VOCES[i])}: salto de séptima.` })
    else if (semis > 12) f.push({ codigo: 'melodico', grave: true, voces: [i], texto: `${cap(VOCES[i])}: salto mayor que una octava.` })
    else if (disminuido && i > 0) f.push({ codigo: 'melodico-leve', grave: false, peso: 3, voces: [i], texto: '' })
  }
  // Notas con resolución obligada.
  for (const t of a1.tendencias) {
    if (t.suave) continue
    const clase = a1.notas[t.i]
    // Si el acorde siguiente conserva esa nota, sigue siendo la misma armonía:
    // la nota puede cambiar de voz.
    if (a2.notas.some((q) => mismaClase(q, clase))) continue
    for (let voz = 0; voz < 4; voz++) {
      if (idx1[voz] !== t.i) continue
      const pasos = diatonica(v2[voz]) - diatonica(v1[voz])
      if (t.dir === 'sube') {
        const meta = transportar(clase, 'm2')
        if (!a2.notas.some((q) => mismaClase(q, meta))) {
          // No hay adónde resolver: basta con que no salte.
          if (Math.abs(pasos) > 1) f.push({ codigo: 'sensible', grave: false, peso: 8, voces: [voz], texto: '' })
          continue
        }
        if (pasos === 1 && d[voz] === 1) continue
        if (pasos === 0 && d[voz] === -1) continue // descenso cromático hacia la séptima del acorde siguiente
        const interior = voz === 1 || voz === 2
        if (interior && pasos === -2 && t.que === 'sensible') {
          f.push({ codigo: 'sensible-interior', grave: false, peso: 7, voces: [voz], texto: `La sensible del ${VOCES[voz]} baja a la quinta en lugar de resolver: se tolera en una voz interior para completar el acorde.` })
          continue
        }
        f.push({ codigo: 'sensible', grave: true, voces: [voz], texto: `El ${VOCES[voz]} lleva ${t.que === 'sensible' ? 'la sensible' : 'el ' + t.que} (${nombre(v1[voz])}) y no resuelve subiendo a ${nombre(meta)}.` })
      } else {
        if (pasos === -1) continue
        if (d[voz] === 0) continue
        // Licencia clásica: en V43 → I6 la séptima puede subir en décimas con el bajo.
        const bajoSube = diatonica(v2[0]) - diatonica(v1[0]) === 1
        if (t.que === 'séptima' && pasos === 1 && bajoSube && a1.bajo === 2) {
          f.push({ codigo: 'septima-sube', grave: false, peso: 9, voces: [voz], texto: '' })
          continue
        }
        f.push({ codigo: 'septima', grave: true, voces: [voz], texto: `El ${VOCES[voz]} lleva ${t.que.startsWith('6') ? 'el ' : 'la '}${t.que} (${nombre(v1[voz])}) y no resuelve bajando por grado.` })
      }
    }
  }
  // Falsa relación cromática: una nota y su alteración en voces distintas.
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      if (i === j) continue
      const p = v1[i], q = v2[j]
      if (CL(p) !== CL(q) || p.alt === q.alt) continue
      const mismaVoz = [0, 1, 2, 3].some((k) => CL(v1[k]) === CL(p) && v1[k].alt === p.alt && CL(v2[k]) === CL(q) && v2[k].alt === q.alt)
      if (!mismaVoz && !f.some((x) => x.codigo === 'falsa-relacion')) {
        f.push({ codigo: 'falsa-relacion', grave: true, voces: [i, j], texto: `Falsa relación: ${nombre(p)} en el ${VOCES[i]} y ${nombre(q)} en el ${VOCES[j]}. El cambio cromático debe hacerlo una misma voz.` })
      }
    }
  }
  return f
}

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1)

/** Coste de un enlace: lo que se mueven las voces más el peso de sus faltas. */
function costeEnlace(a1, c1, a2, c2) {
  let c = 0
  for (const x of faltasEnlace(a1, c1.v, a2, c2.v)) c += x.grave ? GRAVE : (x.peso ?? 5)
  const d = c1.m.map((x, i) => c2.m[i] - x)
  c += Math.abs(d[3]) * 1.0 + Math.abs(d[2]) * 1.25 + Math.abs(d[1]) * 1.25
  if (Math.abs(d[3]) > 4) c += 2.5
  if (Math.abs(d[3]) > 7) c += 4
  if (Math.abs(d[2]) > 5) c += 2
  if (Math.abs(d[1]) > 5) c += 2
  if (d[3] === 0) c += 0.4
  if (d[0] !== 0 && d[3] !== 0 && Math.sign(d[0]) === Math.sign(d[3])) c += 0.6
  // Preparación de la séptima en los acordes que no son de dominante.
  if (a2.partes.includes('7') && !a2.dominante) {
    const i7 = a2.partes.indexOf('7')
    for (let voz = 1; voz < 4; voz++) {
      if (c2.idx[voz] !== i7) continue
      const pasos = Math.abs(diatonica(c2.v[voz]) - diatonica(c1.v[voz]))
      if (pasos === 1) c += 1.5
      else if (pasos > 1) c += 6
    }
  }
  return c
}

/**
 * Realiza a cuatro voces una sucesión de acordes.
 *   realizar('Am', ['i', 'iiø65', 'V7', 'i'])
 * Opciones: `soprano` (lista de notas, una por acorde, o null donde sea libre)
 * `inicio` ('R', '3' o '5': qué nota del primer acorde va en el soprano) y
 * `final` (lo mismo para el último acorde).
 * Devuelve las disposiciones y las faltas graves que no se han podido evitar.
 */
export function realizar(t, simbolos, { soprano = null, inicio = null, final = null, bajo = null } = {}) {
  t = tono(t)
  const acs = simbolos.map((s) => (typeof s === 'string' ? acorde(s, t) : s))
  const capas = acs.map((ac, k) => {
    let c = disposiciones(ac)
    if (soprano && soprano[k]) {
      const meta = midi(soprano[k])
      c = c.filter((x) => x.m[3] === meta)
    }
    if (bajo && bajo[k]) {
      const meta = midi(bajo[k])
      c = c.filter((x) => x.m[0] === meta)
    }
    if (k === 0 && inicio) c = c.filter((x) => ac.partes[x.idx[3]] === inicio)
    if (k === acs.length - 1 && final) c = c.filter((x) => ac.partes[x.idx[3]] === final)
    if (!c.length) throw new Error(`No hay disposición posible para «${ac.sym}» con esas condiciones.`)
    c.sort((x, y) => x.coste - y.coste)
    return c.slice(0, 90)
  })
  // Camino más barato (programación dinámica).
  let coste = capas[0].map((c) => c.coste)
  const desde = [capas[0].map(() => -1)]
  for (let k = 1; k < capas.length; k++) {
    const nuevo = [], atras = []
    for (const c2 of capas[k]) {
      let mejor = Infinity, quien = -1
      for (let i = 0; i < capas[k - 1].length; i++) {
        if (coste[i] >= mejor) continue
        const x = coste[i] + costeEnlace(acs[k - 1], capas[k - 1][i], acs[k], c2)
        if (x < mejor) { mejor = x; quien = i }
      }
      nuevo.push(mejor + c2.coste)
      atras.push(quien)
    }
    coste = nuevo
    desde.push(atras)
  }
  let j = coste.indexOf(Math.min(...coste))
  const total = coste[j]
  const camino = []
  for (let k = capas.length - 1; k >= 0; k--) { camino.unshift(capas[k][j]); j = desde[k][j] }
  const voces = camino.map((c) => c.v)
  return { tono: t, acordes: acs, voces, coste: total, faltas: revisar(acs, voces).filter((x) => x.grave) }
}

/** Revisa una realización completa: devuelve todas las faltas con su posición. */
export function revisar(acs, voces) {
  const out = []
  voces.forEach((v, k) => {
    for (const x of faltasVerticales(acs[k], v)) out.push({ ...x, acorde: k })
    if (k > 0) for (const x of faltasEnlace(acs[k - 1], voces[k - 1], acs[k], v)) if (x.texto) out.push({ ...x, acorde: k, enlace: true })
  })
  return out
}
