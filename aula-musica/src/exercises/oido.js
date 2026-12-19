// Ejercicios de oído: se escucha y se elige. Todo el sonido se genera en el
// navegador, así que cada pregunta es distinta.
import { nota, midi, nombre, transportar, nombreIntervalo, intervalo } from '@/music/pitch.js'
import { tono, nombreTono, tonalidades, escala } from '@/music/keys.js'
import { textoCifrado } from '@/music/chords.js'
import { realizar } from '@/music/satb.js'
import { lineaAbc, duracionAbc } from '@/music/abc.js'
import { azar, elegir, barajar, capital, muestra } from '@/utils.js'
import { sonidoRealizacion } from './ayudas.js'

const textos = (lista) => lista.map((s) => ({ id: s, texto: s }))

// -------------------------------------------------------- Intervalos de oído

// Canciones que empiezan con cada intervalo ascendente: una ayuda clásica.
const PISTA = {
  m2: 'el tema de «Tiburón»', M2: '«Cumpleaños feliz» (cum-ple-a…)', m3: 'la «Canción de cuna» de Brahms', M3: '«La primavera» de Vivaldi',
  P4: 'la «Marcha nupcial» de Wagner', A4: 'la sintonía de «Los Simpson»', P5: '«Campanita del lugar» o «La guerra de las galaxias»',
  m6: 'el tema de «Love Story»', M6: '«My Bonnie»', m7: '«Somewhere», de «West Side Story»', M7: 'el estribillo de «Take on Me»', P8: '«Over the Rainbow»',
}
const NIVELES_IV = {
  basico: ['m3', 'M3', 'P4', 'P5', 'P8'],
  medio: ['m2', 'M2', 'm3', 'M3', 'P4', 'P5', 'm6', 'M6', 'P8'],
  todos: ['m2', 'M2', 'm3', 'M3', 'P4', 'A4', 'P5', 'm6', 'M6', 'm7', 'M7', 'P8'],
}

export const intervalosOido = {
  id: 'intervalos-oido',
  titulo: 'Intervalos de oído',
  area: 'oido',
  resumen: 'Dos notas, una tras otra y después juntas. ¿Qué intervalo forman?',
  niveles: [
    { id: 'basico', nombre: 'Básico', detalle: 'Terceras, cuarta, quinta y octava' },
    { id: 'medio', nombre: 'Medio', detalle: 'Con segundas y sextas' },
    { id: 'todos', nombre: 'Todos', detalle: 'Hasta la octava, con el tritono' },
    { id: 'descendentes', nombre: 'Descendentes', detalle: 'Los mismos, hacia abajo' },
  ],
  crear(nivel) {
    const lista = NIVELES_IV[nivel] ?? NIVELES_IV.todos
    const cod = elegir(lista)
    const grave = 55 + azar(12)
    const agudo = grave + intervalo(cod).semis
    const [a, b] = nivel === 'descendentes' ? [agudo, grave] : [grave, agudo]
    const buena = capital(nombreIntervalo(cod))
    return {
      tipo: 'opciones',
      enunciado: nivel === 'descendentes' ? 'Escucha las dos notas: la segunda es más grave. ¿Qué intervalo forman?' : 'Escucha las dos notas. ¿Qué intervalo forman?',
      escucha: { eventos: [{ t: 0, notas: [a], dur: 0.8 }, { t: 0.85, notas: [b], dur: 0.9 }, { t: 2.1, notas: [a, b], dur: 1.6 }] },
      opciones: textos(lista.map((c) => capital(nombreIntervalo(c)))),
      correcta: buena,
      explicacion: `Era una <strong>${nombreIntervalo(cod)}</strong> (${intervalo(cod).semis} semitonos).${nivel === 'descendentes' ? '' : ` Para recordarla hacia arriba: ${PISTA[cod]}.`}`,
      huella: cod + a,
    }
  },
}

// ------------------------------------------------------ Progresiones de oído

const PROGS = {
  mayor: ['I IV V I', 'I V vi IV', 'I vi IV V', 'I ii6 V I', 'I IV I V', 'I vi ii6 V', 'I V vi iii'],
  menor: ['i iv V i', 'i VI iv V', 'i iio6 V i', 'i VII VI V', 'i iv i V', 'i VI III VII'],
}
const COMENTARIO = {
  'I IV V I': 'Tónica, subdominante, dominante y tónica: la cadencia completa.',
  'I V vi IV': 'La progresión de innumerables canciones pop: tras la dominante llega el vi en lugar del I.',
  'I vi IV V': 'La progresión «de los años cincuenta»: el bajo baja por terceras y sube a la dominante.',
  'I ii6 V I': 'La subdominante es aquí el ii en primera inversión: el bajo hace 1–4–5–1.',
  'I IV I V': 'Va y vuelve de la subdominante y se detiene en la dominante: semicadencia.',
  'I vi ii6 V': 'Cada acorde prepara al siguiente hasta detenerse en la dominante.',
  'I V vi iii': 'El comienzo del canon de Pachelbel.',
  'i iv V i': 'La cadencia completa en modo menor.',
  'i VI iv V': 'El bajo desciende por terceras y la frase se detiene en la dominante.',
  'i iio6 V i': 'El ii disminuido en primera inversión hace de subdominante.',
  'i VII VI V': 'La cadencia andaluza: el bajo desciende por grados de la tónica a la dominante.',
  'i iv i V': 'Va a la subdominante, vuelve y se queda en la dominante.',
  'i VI III VII': 'Sin sensible: suena a modo menor natural, muy frecuente en la música popular.',
}
const bonito = (p) => p.split(' ').map(textoCifrado).join(' – ')

export const progresionesOido = {
  id: 'progresiones-oido',
  titulo: 'Progresiones de oído',
  area: 'oido',
  resumen: 'Cuatro acordes seguidos. Reconoce la progresión por su bajo y por su color.',
  niveles: [
    { id: 'mayor', nombre: 'En modo mayor', detalle: 'Las progresiones más frecuentes' },
    { id: 'menor', nombre: 'En modo menor', detalle: 'Incluida la cadencia andaluza' },
  ],
  crear(nivel) {
    const lista = PROGS[nivel] ?? PROGS.mayor
    for (;;) {
      const p = elegir(lista)
      const t = elegir(tonalidades({ max: 2, modos: [nivel === 'menor' ? 'm' : 'M'] }))
      let r
      try { r = realizar(t, p.split(' ')) } catch { continue }
      const opciones = barajar([p, ...muestra(lista.filter((x) => x !== p), 3)])
      return {
        tipo: 'opciones',
        enunciado: 'Escucha los cuatro acordes. ¿Qué progresión es?',
        escucha: { eventos: sonidoRealizacion(r.voces, 1.15) },
        opciones: opciones.map((x) => ({ id: x, texto: bonito(x) })),
        correcta: p,
        explicacion: `Era <strong>${bonito(p)}</strong>, en ${nombreTono(t)}. ${COMENTARIO[p] ?? ''}`,
        huella: p + nombreTono(t),
      }
    }
  },
}

// ------------------------------------------------------------------- Ritmos

// Células de un tiempo (o de dos) con las que se arma un compás de 4/4.
const CELULAS = [[1], [0.5, 0.5], [0.25, 0.25, 0.25, 0.25], [0.75, 0.25], [0.5, 0.25, 0.25], [0.25, 0.25, 0.5], [2], [1.5, 0.5], [-1]]

function compasRitmico(dificil) {
  const disponibles = dificil ? CELULAS : [CELULAS[0], CELULAS[1], CELULAS[6], CELULAS[8], CELULAS[0], CELULAS[1]]
  for (;;) {
    const celdas = []
    let suma = 0
    while (suma < 4) {
      const c = elegir(disponibles)
      const d = c.reduce((a, b) => a + Math.abs(b), 0)
      if (suma + d > 4) continue
      if (suma === 0 && c[0] < 0) continue
      celdas.push(c)
      suma += d
    }
    if (celdas.length >= 2) return celdas
  }
}
const abcRitmo = (celdas) => ['X:1', 'M:4/4', 'L:1/4', '%%stretchlast 0', 'K:C clef=perc stafflines=1', celdas.map((c) => c.map((d) => (d < 0 ? 'z' : 'B') + duracionAbc(Math.abs(d))).join('')).join(' ') + ' |]'].join('\n')

function sonidoRitmo(celdas, bpm = 84) {
  const pulso = 60 / bpm
  const ev = []
  for (let i = 0; i < 4; i++) ev.push({ t: i * pulso, notas: [i === 0 ? 96 : 91], dur: 0.05, vol: 0.12 })
  let t = 4 * pulso
  for (const d of celdas.flat()) {
    if (d > 0) ev.push({ t, notas: [71], dur: Math.min(0.5, d * pulso * 0.9) })
    t += Math.abs(d) * pulso
  }
  return ev
}

export const ritmos = {
  id: 'ritmos',
  titulo: 'Dictado rítmico',
  area: 'oido',
  resumen: 'Tras cuatro pulsos de preparación suena un compás. Elige cómo se escribe.',
  niveles: [
    { id: 'basico', nombre: 'Negras, corcheas y blancas', detalle: 'Con algún silencio' },
    { id: 'avanzado', nombre: 'Con semicorcheas y puntillos', detalle: 'Células de un tiempo' },
  ],
  crear(nivel) {
    const dificil = nivel === 'avanzado'
    const bueno = compasRitmico(dificil)
    const clave = (c) => c.flat().join(',')
    const opciones = [bueno]
    let seguro = 0
    while (opciones.length < 3 && seguro++ < 200) {
      // Distractores: el mismo compás con una célula cambiada o con dos intercambiadas.
      const otro = bueno.map((c) => [...c])
      if (azar(2) && otro.length > 1) {
        const i = azar(otro.length - 1)
        ;[otro[i], otro[i + 1]] = [otro[i + 1], otro[i]]
      } else {
        const i = azar(otro.length)
        const dur = otro[i].reduce((a, b) => a + Math.abs(b), 0)
        const mismas = (dificil ? CELULAS : [CELULAS[0], CELULAS[1], CELULAS[6], CELULAS[8]]).filter((c) => c.reduce((a, b) => a + Math.abs(b), 0) === dur)
        otro[i] = elegir(mismas)
      }
      if (otro[0][0] < 0) continue
      if (!opciones.some((o) => clave(o) === clave(otro))) opciones.push(otro)
    }
    if (opciones.length < 3) return this.crear(nivel)
    return {
      tipo: 'opciones',
      enunciado: 'Escucha el ritmo después de los cuatro pulsos. ¿Cuál es?',
      escucha: { eventos: sonidoRitmo(bueno) },
      opciones: barajar(opciones).map((o) => ({ id: clave(o), abc: abcRitmo(o), ancho: 250, descripcion: 'Un compás rítmico' })),
      correcta: clave(bueno),
      explicacion: 'Cuenta los cuatro tiempos mientras escuchas y fíjate en qué tiempo cae cada grupo de notas rápidas o cada silencio.',
      huella: clave(bueno),
    }
  },
}

// ----------------------------------------------------------- Dictado melódico

export const dictado = {
  id: 'dictado-melodico',
  titulo: 'Dictado melódico',
  area: 'oido',
  resumen: 'Una melodía corta y tres maneras de escribirla. Solo una coincide con lo que suena.',
  niveles: [
    { id: 'grados', nombre: 'Por grados conjuntos', detalle: 'Do mayor, cinco notas' },
    { id: 'saltos', nombre: 'Con saltos', detalle: 'Terceras, cuartas y quintas' },
  ],
  crear(nivel) {
    const t = elegir(['C', 'G', 'F'])
    const esc = escala(t)
    const base = { ...esc[0], oct: 4 }
    // Se trabaja con grados (0 = tónica) y luego se pasan a notas.
    const pasos = nivel === 'saltos' ? [-3, -2, -1, -1, 1, 1, 2, 3, 4] : [-1, -1, 1, 1, 1]
    const hacer = () => {
      const g = [elegir([0, 2, 4])]
      while (g.length < 5) {
        const s = g[g.length - 1] + elegir(pasos)
        if (s < -1 || s > 8) continue
        g.push(s)
      }
      return g
    }
    const aNota = (g) => {
      const clase = esc[((g % 7) + 7) % 7]
      let oct = base.oct + Math.floor(g / 7)
      if (clase.step < base.step) oct += 1
      return { ...clase, oct }
    }
    const buena = hacer()
    const clave = (g) => g.join(',')
    const opciones = [buena]
    let seguro = 0
    while (opciones.length < 3 && seguro++ < 200) {
      const otra = [...buena]
      const i = 1 + azar(4)
      otra[i] += elegir([-1, 1, 2, -2])
      if (otra[i] < -1 || otra[i] > 8) continue
      if (!opciones.some((o) => clave(o) === clave(otra))) opciones.push(otra)
    }
    const abc = (g) => lineaAbc({ t, sinCompas: true, elementos: g.map((x, i) => ({ n: aNota(x), d: i === 4 ? 2 : 1 })) })
    return {
      tipo: 'opciones',
      enunciado: 'Escucha la melodía. ¿Cuál de las tres partituras es?',
      escucha: { eventos: buena.map((g, i) => ({ t: i * 0.55, notas: [midi(aNota(g))], dur: i === 4 ? 1.1 : 0.52 })) },
      opciones: barajar(opciones).map((o) => ({ id: clave(o), abc: abc(o), ancho: 290, descripcion: 'Melodía de cinco notas' })),
      correcta: clave(buena),
      explicacion: `La melodía era ${buena.map((g) => nombre(aNota(g))).join(', ')}. Compara dónde sube y dónde baja cada versión: se diferencian en una sola nota.`,
      huella: t + clave(buena),
    }
  },
}

// ------------------------------------------------------------ Pulso y compás

export const compasOido = {
  id: 'compas-oido',
  titulo: 'Pulso y compás',
  area: 'oido',
  resumen: 'Escucha los acentos y decide si los pulsos se agrupan de dos en dos, de tres en tres o de cuatro en cuatro.',
  niveles: [{ id: 'unico', nombre: 'Binario, ternario o cuaternario', detalle: 'Por los acentos' }],
  crear() {
    const n = elegir([2, 3, 4])
    const pulso = 60 / (88 + azar(40))
    const ev = []
    for (let i = 0; i < n * 4; i++) {
      const fuerte = i % n === 0
      ev.push({ t: i * pulso, notas: [fuerte ? 60 : 67], dur: 0.16, vol: fuerte ? 0.42 : 0.16 })
    }
    const nombres = { 2: 'Binario (de dos en dos)', 3: 'Ternario (de tres en tres)', 4: 'Cuaternario (de cuatro en cuatro)' }
    return {
      tipo: 'opciones',
      enunciado: 'Escucha los pulsos y sus acentos. ¿Cómo se agrupan?',
      escucha: { eventos: ev },
      opciones: textos(Object.values(nombres)),
      correcta: nombres[n],
      explicacion: `Cada ${n} pulsos suena uno más fuerte y más grave: el compás es <strong>${nombres[n].split(' ')[0].toLowerCase()}</strong>, como un ${n}/4.`,
      huella: 'c' + n + pulso.toFixed(2),
    }
  },
}
