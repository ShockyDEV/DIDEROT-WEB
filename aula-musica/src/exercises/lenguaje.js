// Ejercicios de lenguaje musical: lectura, figuras, armaduras, intervalos,
// escalas y acordes. Cada generador crea preguntas nuevas cada vez.
import { nota, midi, nombre, transportar, entre, nombreIntervalo, desdeQuintas, NOMBRES, intervalo } from '@/music/pitch.js'
import { tono, nombreTono, armadura, escala, alteracionesArmadura, tonalidades, relativa, grado } from '@/music/keys.js'
import { lineaAbc, armaduraAbc, duracionAbc } from '@/music/abc.js'
import { azar, elegir, barajar, conDistractores, capital } from '@/utils.js'
import { lugarEnPentagrama, GRADOS, ordinal, porEncima } from './ayudas.js'

const op = (lista) => lista.map((x) => (typeof x === 'string' ? { id: x, texto: x } : x))

// ------------------------------------------------------------ Leer notas

const notaEn = (clave, pos) => {
  const d = (clave === 'fa' ? 2 * 7 + 4 : 4 * 7 + 2) + pos
  return { step: ((d % 7) + 7) % 7, alt: 0, oct: Math.floor(d / 7) }
}

export const leerNotas = {
  id: 'leer-notas',
  titulo: 'Leer notas',
  area: 'lenguaje',
  resumen: 'Reconoce las notas en el pentagrama, en clave de sol y en clave de fa.',
  niveles: [
    { id: 'sol', nombre: 'Clave de sol', detalle: 'Líneas y espacios del pentagrama' },
    { id: 'sol-adicionales', nombre: 'Sol con líneas adicionales', detalle: 'Del La grave al Do agudo' },
    { id: 'fa', nombre: 'Clave de fa', detalle: 'Líneas y espacios del pentagrama' },
    { id: 'mezcla', nombre: 'Las dos claves', detalle: 'Con líneas adicionales' },
  ],
  crear(nivel) {
    const clave = nivel === 'fa' ? 'fa' : nivel === 'mezcla' ? elegir(['sol', 'fa']) : 'sol'
    const [min, max] = nivel === 'sol' || nivel === 'fa' ? [0, 8] : [-4, 12]
    const p = notaEn(clave, min + azar(max - min + 1))
    const regla = clave === 'sol'
      ? 'En clave de sol las líneas son Mi, Sol, Si, Re, Fa y los espacios Fa, La, Do, Mi.'
      : 'En clave de fa las líneas son Sol, Si, Re, Fa, La y los espacios La, Do, Mi, Sol.'
    return {
      tipo: 'opciones',
      enunciado: '¿Qué nota es?',
      partitura: { abc: lineaAbc({ clave, sinCompas: true, elementos: [{ n: p, d: 4 }] }), anchoMaximo: 260, descripcion: `Una nota en clave de ${clave}` },
      opciones: op(NOMBRES),
      correcta: NOMBRES[p.step],
      explicacion: `Es un <strong>${NOMBRES[p.step]}</strong>: está ${lugarEnPentagrama(p, clave)}. ${regla}`,
      huella: clave + midi(p),
    }
  },
}

// ----------------------------------------------------------------- Figuras

const FIGURAS = [
  { n: 'redonda', d: 4, t: '4' }, { n: 'blanca', d: 2, t: '2' }, { n: 'negra', d: 1, t: '1' },
  { n: 'corchea', d: 0.5, t: '1/2' }, { n: 'semicorchea', d: 0.25, t: '1/4' },
  { n: 'blanca con puntillo', d: 3, t: '3' }, { n: 'negra con puntillo', d: 1.5, t: '1 y 1/2' }, { n: 'corchea con puntillo', d: 0.75, t: '3/4' },
]

export const figuras = {
  id: 'figuras',
  titulo: 'Figuras y silencios',
  area: 'lenguaje',
  resumen: 'Cuánto dura cada figura y cada silencio, con la negra como unidad.',
  niveles: [
    { id: 'basicas', nombre: 'Figuras', detalle: 'De la redonda a la semicorchea' },
    { id: 'puntillo', nombre: 'Con puntillo', detalle: 'El puntillo añade la mitad' },
    { id: 'silencios', nombre: 'Silencios', detalle: 'Los silencios de cada figura' },
  ],
  crear(nivel) {
    const lista = nivel === 'basicas' ? FIGURAS.slice(0, 5) : nivel === 'puntillo' ? FIGURAS : FIGURAS.slice(0, 5)
    const f = elegir(lista)
    const silencio = nivel === 'silencios'
    const abc = ['X:1', 'M:none', 'L:1/4', '%%stretchlast 0', 'K:C clef=treble', (silencio ? 'z' : 'B') + duracionAbc(f.d) + ' |'].join('\n')
    const tiempos = nivel === 'puntillo' ? ['4', '3', '2', '1 y 1/2', '1', '3/4', '1/2', '1/4'] : ['4', '2', '1', '1/2', '1/4']
    const puntillo = f.n.includes('puntillo') ? ' El puntillo le suma la mitad de su valor.' : ''
    return {
      tipo: 'opciones',
      enunciado: silencio ? '¿Cuántos tiempos dura este silencio, con la negra como unidad?' : '¿Cuántos tiempos dura esta figura, con la negra como unidad?',
      partitura: { abc, anchoMaximo: 220, sonido: false, descripcion: silencio ? 'Un silencio' : 'Una figura' },
      opciones: op(tiempos),
      correcta: f.t,
      explicacion: `Es ${silencio ? 'el silencio de' : 'una'} <strong>${f.n}</strong>: dura ${f.t} ${f.d === 1 ? 'tiempo' : 'tiempos'}.${puntillo}`,
      huella: (silencio ? 's' : 'f') + f.n,
    }
  },
}

// --------------------------------------------------------------- Armaduras

export const armaduras = {
  id: 'armaduras',
  titulo: 'Armaduras y tonalidades',
  area: 'lenguaje',
  resumen: 'De la armadura a la tonalidad, mayor o menor, y al revés.',
  niveles: [
    { id: 'mayores', nombre: 'Tonalidades mayores', detalle: 'Hasta cuatro alteraciones' },
    { id: 'menores', nombre: 'Tonalidades menores', detalle: 'Hasta cuatro alteraciones' },
    { id: 'todas', nombre: 'Todas', detalle: 'Hasta siete alteraciones, mayores y menores' },
  ],
  crear(nivel) {
    const max = nivel === 'todas' ? 7 : 4
    const modo = nivel === 'mayores' ? 'M' : nivel === 'menores' ? 'm' : elegir(['M', 'm'])
    const todas = tonalidades({ max, modos: [modo] })
    const t = elegir(todas)
    const n = armadura(t)
    const alts = alteracionesArmadura(t).map((p) => nombre(p)).join(', ')
    const regla = n === 0
      ? 'Sin alteraciones: Do mayor o su relativo, La menor.'
      : n > 0
        ? `Con sostenidos, la tónica mayor está un semitono por encima del último sostenido (${nombre(desdeQuintas(5 + n))}).`
        : n === -1
          ? 'Con un solo bemol, la tonalidad mayor es Fa.'
          : `Con bemoles, la tónica mayor es el penúltimo bemol (${nombre(desdeQuintas(n))}).`
    const reglaLimpia = regla
    const menor = modo === 'm' ? ` La menor relativa está una tercera menor por debajo: ${nombreTono(t)}.` : ''
    if (azar(3) === 0) {
      // Al revés: de la tonalidad al número de alteraciones.
      const texto = (k) => (k === 0 ? 'Ninguna' : `${Math.abs(k)} ${k > 0 ? 'sostenido' : 'bemol'}${Math.abs(k) > 1 ? (k > 0 ? 's' : 'es') : ''}`)
      const candidatos = [n, -n, n + 1, n - 1, n + 2, n - 2].filter((k) => Math.abs(k) <= 7)
      return {
        tipo: 'opciones',
        enunciado: `¿Qué armadura tiene <em>${nombreTono(t)}</em>?`,
        opciones: op(conDistractores(texto(n), candidatos.map(texto), 4)),
        correcta: texto(n),
        explicacion: `${nombreTono(t)} lleva ${texto(n).toLowerCase()}${n ? ` (${alts})` : ''}.${modo === 'm' ? ` Es la misma armadura que su relativo mayor, ${nombreTono(relativa(t))}.` : ''}`,
        huella: 'inv' + nombreTono(t),
      }
    }
    return {
      tipo: 'opciones',
      enunciado: `¿Qué tonalidad ${modo === 'M' ? 'mayor' : 'menor'} tiene esta armadura?`,
      partitura: { abc: armaduraAbc(t), anchoMaximo: 240, sonido: false, descripcion: 'Una armadura' },
      opciones: op(conDistractores(nombreTono(t), todas.map(nombreTono), 4)),
      correcta: nombreTono(t),
      explicacion: `${n === 0 ? '' : `Las alteraciones son ${alts}. `}${reglaLimpia}${menor}`,
      huella: 'arm' + nombreTono(t),
    }
  },
}

// -------------------------------------------------------------- Intervalos

const IV_NUMERO = ['M2', 'M3', 'P4', 'P5', 'M6', 'M7', 'P8', 'm2', 'm3', 'm6', 'm7']
const IV_ESPECIE = ['m2', 'M2', 'm3', 'M3', 'P4', 'A4', 'd5', 'P5', 'm6', 'M6', 'm7', 'M7', 'P8']
const IV_TODOS = [...IV_ESPECIE, 'A2', 'd3', 'd4', 'A5', 'A6', 'd7', 'd8']
const BASES = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B3']
const BASES_ALT = [...BASES, 'Eb4', 'Bb3', 'F#4', 'C#4', 'Ab4']

function contarNotas(a, b) {
  const lista = []
  let d = a.oct * 7 + a.step
  const fin = b.oct * 7 + b.step
  for (; d <= fin; d++) lista.push(NOMBRES[((d % 7) + 7) % 7])
  return lista.join(', ')
}

export const intervalos = {
  id: 'intervalos',
  titulo: 'Intervalos en el pentagrama',
  area: 'lenguaje',
  resumen: 'Mide la distancia entre dos notas: primero el número y después la especie.',
  niveles: [
    { id: 'numero', nombre: 'El número', detalle: 'De 2ª a 8ª, contando notas' },
    { id: 'especie', nombre: 'Número y especie', detalle: 'Mayores, menores y justos' },
    { id: 'todos', nombre: 'Con aumentados y disminuidos', detalle: 'Cualquier intervalo dentro de la octava' },
  ],
  crear(nivel) {
    const lista = nivel === 'numero' ? IV_NUMERO : nivel === 'especie' ? IV_ESPECIE : IV_TODOS
    let a, b, cod
    for (;;) {
      cod = elegir(lista)
      a = nota(elegir(nivel === 'numero' ? BASES : BASES_ALT))
      try { b = transportar(a, cod) } catch { continue }
      if (Math.abs(b.alt) <= (nivel === 'todos' ? 1 : 1) && midi(b) <= 84) break
    }
    const it = entre(a, b)
    const armonico = azar(2) === 0
    const abc = lineaAbc({ sinCompas: true, elementos: armonico ? [{ n: [a, b], d: 4 }] : [{ n: a, d: 2 }, { n: b, d: 2 }] })
    const conteo = `De ${nombre(a)} a ${nombre(b)} se cuentan ${it.num} notas (${contarNotas(a, b)}): es una ${it.num}ª.`
    if (nivel === 'numero') {
      const nums = ['2ª', '3ª', '4ª', '5ª', '6ª', '7ª', '8ª']
      return {
        tipo: 'opciones', enunciado: '¿Qué intervalo forman estas dos notas?',
        partitura: { abc, anchoMaximo: 280, descripcion: 'Dos notas' },
        opciones: op(nums), correcta: `${it.num}ª`,
        explicacion: `${conteo} Se cuentan las dos notas, la de salida y la de llegada.`,
        huella: 'n' + midi(a) + cod,
      }
    }
    const buena = capital(nombreIntervalo(cod))
    const candidatos = lista.map((c) => capital(nombreIntervalo(c)))
    // Los distractores más útiles: mismo número con otra especie.
    const mismoNumero = lista.filter((c) => intervalo(c).pasos === it.pasos && c !== cod).map((c) => capital(nombreIntervalo(c)))
    const opciones = barajar([...new Set([buena, ...mismoNumero.slice(0, 2), ...barajar(candidatos)])].slice(0, 5))
    return {
      tipo: 'opciones', enunciado: '¿Qué intervalo forman estas dos notas?',
      partitura: { abc, anchoMaximo: 280, descripcion: 'Dos notas' },
      opciones: op(opciones), correcta: buena,
      explicacion: `${conteo} Entre las dos hay ${it.semis} semitono${it.semis === 1 ? '' : 's'}: <strong>${nombreIntervalo(cod)}</strong>.`,
      huella: 'e' + midi(a) + cod,
    }
  },
}

// ------------------------------------------------------------------ Escalas

const FORMAS = [
  { id: 'Mayor', modo: 'M', forma: 'natural', pista: 'Semitonos entre los grados 3–4 y 7–8.' },
  { id: 'Menor natural', modo: 'm', forma: 'natural', pista: 'Semitonos entre los grados 2–3 y 5–6; el 7.º queda a un tono de la tónica.' },
  { id: 'Menor armónica', modo: 'm', forma: 'armonica', pista: 'El 7.º grado sube un semitono: aparece una 2ª aumentada entre el 6.º y el 7.º.' },
  { id: 'Menor melódica', modo: 'm', forma: 'melodica', pista: 'Al subir, el 6.º y el 7.º grados están elevados: la mitad de arriba suena como la escala mayor.' },
]

export const escalas = {
  id: 'escalas',
  titulo: 'Escalas mayores y menores',
  area: 'lenguaje',
  resumen: 'Distingue la escala mayor de las tres formas de la menor, viéndolas y oyéndolas.',
  niveles: [
    { id: 'ver', nombre: 'Viendo y oyendo', detalle: 'Con la partitura delante' },
    { id: 'oir', nombre: 'Solo de oído', detalle: 'Sin partitura' },
  ],
  crear(nivel) {
    const f = elegir(FORMAS)
    const t = elegir(tonalidades({ max: 3, modos: [f.modo] }))
    const clases = escala(t, f.forma)
    const notas = [{ ...clases[0], oct: clases[0].step >= 5 ? 3 : 4 }]
    for (let i = 1; i < 7; i++) notas.push(porEncima(clases[i], notas[i - 1]))
    notas.push(porEncima(clases[0], notas[6]))
    const abc = lineaAbc({ sinCompas: true, elementos: notas.map((n) => ({ n, d: 1 })), armaduraVisible: false })
    const eventos = notas.map((n, i) => ({ t: i * 0.42, notas: [midi(n)], dur: i === 7 ? 1 : 0.4 }))
    const base = {
      tipo: 'opciones',
      opciones: op(FORMAS.map((x) => x.id)), correcta: f.id,
      explicacion: `Es la escala de <strong>${nombreTono(t)}</strong>${f.modo === 'm' ? ` en su forma ${f.forma === 'natural' ? 'natural' : f.forma === 'armonica' ? 'armónica' : 'melódica'}` : ''}. ${f.pista}`,
      huella: f.id + nombreTono(t),
    }
    if (nivel === 'oir') return { ...base, enunciado: 'Escucha la escala. ¿De qué tipo es?', escucha: { eventos } }
    return { ...base, enunciado: '¿Qué tipo de escala es?', partitura: { abc, anchoMaximo: 520, descripcion: 'Una escala de ocho notas' } }
  },
}

// ------------------------------------------------------------------- Grados

export const grados = {
  id: 'grados',
  titulo: 'Grados de la escala',
  area: 'lenguaje',
  resumen: 'Cada nota de la escala tiene un número y un nombre: tónica, dominante, sensible…',
  niveles: [
    { id: 'mayor', nombre: 'En modo mayor', detalle: 'Hasta tres alteraciones' },
    { id: 'menor', nombre: 'En modo menor', detalle: 'Con la sensible de la escala armónica' },
  ],
  crear(nivel) {
    const t = elegir(tonalidades({ max: 3, modos: [nivel === 'menor' ? 'm' : 'M'] }))
    const g = 1 + azar(7)
    const forma = nivel === 'menor' ? 'armonica' : 'natural'
    const esc = escala(t, forma)
    const p = esc[g - 1]
    const nombreGrado = GRADOS[g - 1]
    if (azar(2) === 0) {
      return {
        tipo: 'opciones',
        enunciado: `En <em>${nombreTono(t)}</em>, ¿qué nota es la ${nombreGrado} (${ordinal(g)} grado)?`,
        opciones: op(conDistractores(nombre(p), esc.map((x) => nombre(x)), 4)),
        correcta: nombre(p),
        explicacion: `La escala de ${nombreTono(t)}${nivel === 'menor' ? ' armónica' : ''} es ${esc.map((x) => nombre(x)).join(', ')}. El ${ordinal(g)} grado es <strong>${nombre(p)}</strong>.`,
        huella: 'g' + nombreTono(t) + g,
      }
    }
    return {
      tipo: 'opciones',
      enunciado: `En <em>${nombreTono(t)}</em>, ¿qué grado es la nota ${nombre(p)}?`,
      opciones: op(conDistractores(capital(nombreGrado), GRADOS.map(capital), 4)),
      correcta: capital(nombreGrado),
      explicacion: `La escala de ${nombreTono(t)}${nivel === 'menor' ? ' armónica' : ''} es ${esc.map((x) => nombre(x)).join(', ')}: ${nombre(p)} es el ${ordinal(g)} grado, la <strong>${nombreGrado}</strong>.`,
      huella: 'n' + nombreTono(t) + g,
    }
  },
}

// ------------------------------------------------------------------ Tríadas

const TRIADAS = [
  { id: 'Mayor', ivs: ['M3', 'P5'], pista: '3ª mayor y 5ª justa' },
  { id: 'Menor', ivs: ['m3', 'P5'], pista: '3ª menor y 5ª justa' },
  { id: 'Disminuida', ivs: ['m3', 'd5'], pista: '3ª menor y 5ª disminuida' },
  { id: 'Aumentada', ivs: ['M3', 'A5'], pista: '3ª mayor y 5ª aumentada' },
]
const ESTADOS = ['Estado fundamental', 'Primera inversión', 'Segunda inversión']
const RAICES = ['C4', 'D4', 'E4', 'F4', 'G4', 'A3', 'B3', 'Eb4', 'Bb3', 'F#4', 'Ab3']

function triada() {
  for (;;) {
    const tipo = elegir(TRIADAS)
    const r = nota(elegir(RAICES))
    const notas = [r, transportar(r, tipo.ivs[0]), transportar(r, tipo.ivs[1])]
    if (notas.every((p) => Math.abs(p.alt) <= 1)) return { tipo, notas }
  }
}

export const triadas = {
  id: 'triadas',
  titulo: 'Tríadas: especie e inversión',
  area: 'lenguaje',
  resumen: 'Mayor, menor, disminuida o aumentada, y cuál de sus notas queda en el bajo.',
  niveles: [
    { id: 'especie', nombre: 'La especie', detalle: 'En estado fundamental' },
    { id: 'inversion', nombre: 'El estado', detalle: 'Fundamental, primera o segunda inversión' },
    { id: 'oido', nombre: 'De oído', detalle: 'Mayor, menor, disminuida o aumentada' },
  ],
  crear(nivel) {
    const { tipo, notas } = triada()
    if (nivel === 'oido') {
      return {
        tipo: 'opciones', enunciado: 'Escucha el acorde. ¿De qué especie es?',
        escucha: { eventos: [{ t: 0, notas: notas.map(midi), dur: 1 }, ...notas.map((n, i) => ({ t: 1.1 + i * 0.28, notas: [midi(n)], dur: 0.35 })), { t: 2.05, notas: notas.map(midi), dur: 1.5 }] },
        opciones: op(TRIADAS.map((x) => x.id)), correcta: tipo.id,
        explicacion: `Era ${notas.map((n) => nombre(n)).join(', ')}: tríada <strong>${tipo.id.toLowerCase()}</strong> (${tipo.pista}).`,
        huella: 'o' + tipo.id + midi(notas[0]),
      }
    }
    if (nivel === 'especie') {
      return {
        tipo: 'opciones', enunciado: '¿De qué especie es esta tríada?',
        partitura: { abc: lineaAbc({ sinCompas: true, elementos: [{ n: notas, d: 4 }] }), anchoMaximo: 260, descripcion: 'Un acorde de tres notas' },
        opciones: op(TRIADAS.map((x) => x.id)), correcta: tipo.id,
        explicacion: `${notas.map((n) => nombre(n)).join(', ')}: ${tipo.pista}. Es una tríada <strong>${tipo.id.toLowerCase()}</strong>.`,
        huella: 'e' + tipo.id + midi(notas[0]),
      }
    }
    const inv = azar(3)
    const giradas = [...notas.slice(inv), ...notas.slice(0, inv).map((p) => ({ ...p, oct: p.oct + 1 }))]
    const queEs = ['la fundamental', 'la tercera', 'la quinta'][inv]
    return {
      tipo: 'opciones', enunciado: '¿En qué estado está este acorde?',
      partitura: { abc: lineaAbc({ sinCompas: true, elementos: [{ n: giradas, d: 4 }] }), anchoMaximo: 260, descripcion: 'Un acorde de tres notas' },
      opciones: op(ESTADOS), correcta: ESTADOS[inv],
      explicacion: `Ordenado por terceras el acorde es ${notas.map((n) => nombre(n)).join(', ')}, con ${nombre(notas[0])} de fundamental. En el bajo está ${nombre(giradas[0])}, ${queEs}: <strong>${ESTADOS[inv].toLowerCase()}</strong>.`,
      huella: 'i' + tipo.id + midi(notas[0]) + inv,
    }
  },
}

// --------------------------------------------------------- Escribir en pauta

export const escribirIntervalo = {
  id: 'escribir-intervalo',
  titulo: 'Escribe el intervalo',
  area: 'lenguaje',
  resumen: 'Dada una nota, coloca en el pentagrama la que forma con ella el intervalo pedido.',
  niveles: [
    { id: 'naturales', nombre: 'Mayores, menores y justos', detalle: 'Desde notas naturales' },
    { id: 'todos', nombre: 'Con aumentados y disminuidos', detalle: 'Desde cualquier nota' },
  ],
  crear(nivel) {
    const lista = nivel === 'naturales' ? IV_ESPECIE.filter((c) => !['A4', 'd5'].includes(c)) : IV_TODOS
    let a, b, cod
    for (;;) {
      cod = elegir(lista)
      a = nota(elegir(nivel === 'naturales' ? BASES : BASES_ALT))
      try { b = transportar(a, cod) } catch { continue }
      if (Math.abs(b.alt) <= 1 && midi(b) <= 81) break
    }
    return {
      tipo: 'pentagrama',
      enunciado: `Escribe una <em>${nombreIntervalo(cod)}</em> ascendente desde ${nombre(a)}.`,
      fijas: [a], respuesta: [b], maximo: 1,
      explicacion: `Desde ${nombre(a)}, una ${intervalo(cod).pasos + 1}ª llega a la letra ${NOMBRES[b.step]}; para que tenga ${intervalo(cod).semis} semitonos tiene que ser <strong>${nombre(b)}</strong>.`,
      huella: 'w' + midi(a) + cod,
    }
  },
}

export const escribirTriada = {
  id: 'escribir-triada',
  titulo: 'Escribe la tríada',
  area: 'lenguaje',
  resumen: 'Construye en el pentagrama la tríada que se pide, sobre la nota dada.',
  niveles: [{ id: 'unico', nombre: 'Las cuatro especies', detalle: 'En estado fundamental' }],
  crear() {
    const { tipo, notas } = triada()
    return {
      tipo: 'pentagrama',
      enunciado: `Completa una tríada <em>${tipo.id.toLowerCase()}</em> sobre ${nombre(notas[0])}.`,
      fijas: [notas[0]], respuesta: notas.slice(1), maximo: 2,
      explicacion: `Tríada ${tipo.id.toLowerCase()}: ${tipo.pista}. Sobre ${nombre(notas[0])} son <strong>${nombre(notas[1])}</strong> y <strong>${nombre(notas[2])}</strong>.`,
      huella: 't' + tipo.id + midi(notas[0]),
    }
  },
}
