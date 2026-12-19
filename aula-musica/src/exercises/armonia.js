// Ejercicios de armonía. Las realizaciones a cuatro voces las hace el motor
// de conducción de voces, de modo que cada ejemplo es distinto y está bien
// escrito; las faltas de los ejercicios de corrección se provocan a propósito.
import { nombre, midi } from '@/music/pitch.js'
import { tono, nombreTono, tonalidades, vecinas, grado } from '@/music/keys.js'
import { acorde, deletrear, describir, textoCifrado, triadasDiatonicas, septimasDiatonicas, dominantesSecundarias, mismoAcorde, americano } from '@/music/chords.js'
import { realizar, disposiciones, faltasEnlace, faltasVerticales, TESITURA } from '@/music/satb.js'
import { satbAbc } from '@/music/abc.js'
import { azar, elegir, barajar, conDistractores, muestra } from '@/utils.js'
import { apilar, abcAcordes, explicarAcorde, estadoDe, sonidoRealizacion, midis } from './ayudas.js'

const ORD = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']
const cifras = (lista) => lista.map((s) => ({ id: s, cifra: s }))
const textos = (lista) => lista.map((s) => ({ id: s, texto: s }))
const tonoAlAzar = (modos, max = 3) => elegir(tonalidades({ max, modos }))

function gradoDe(ac) {
  return `${ORD[ac.grado - 1]} grado`
}

// ------------------------------------------------------------------ Cifrar

export const cifrar = {
  id: 'cifrar',
  titulo: 'Cifrar acordes',
  area: 'armonia',
  resumen: 'Dada la tonalidad, pon el número romano y la inversión de cada acorde.',
  niveles: [
    { id: 'mayor', nombre: 'Tríadas en mayor', detalle: 'Estado fundamental' },
    { id: 'menor', nombre: 'Tríadas en menor', detalle: 'Con la sensible en V y viiº' },
    { id: 'inversiones', nombre: 'Con inversiones', detalle: 'Acordes de sexta y de cuarta y sexta' },
    { id: 'septimas', nombre: 'Acordes de séptima', detalle: 'V7 y sus inversiones, ii7, viiø7…' },
    { id: 'voces', nombre: 'A cuatro voces', detalle: 'Como en un coral' },
  ],
  crear(nivel) {
    const modo = nivel === 'mayor' ? 'M' : nivel === 'menor' ? 'm' : elegir(['M', 'm'])
    const t = tonoAlAzar([modo])
    let vocabulario = triadasDiatonicas(t)
    if (nivel === 'inversiones' || nivel === 'voces') vocabulario = vocabulario.flatMap((s) => [s, s + '6', ...(/^(I|i|IV|iv|V)$/.test(s) ? [s + '64'] : [])])
    if (nivel === 'septimas' || nivel === 'voces') {
      const sept = septimasDiatonicas(t)
      const dom = ['V7', 'V65', 'V43', 'V42']
      const otras = sept.filter((s) => s !== 'V7').flatMap((s) => [s, s.replace(/7$/, '65')])
      vocabulario = nivel === 'septimas' ? [...dom, ...dom, ...otras] : [...vocabulario, ...dom]
    }
    const sym = elegir(vocabulario)
    const ac = acorde(sym, t)
    let abc
    if (nivel === 'voces') {
      const d = elegir(disposiciones(ac).filter((x) => x.coste <= 4))
      abc = satbAbc({ t, voces: [d.v], duraciones: [4], tempo: 60 })
    } else abc = abcAcordes(t, [apilar(ac, modo === 'M' ? 60 : 57)])
    const distractores = [...new Set(vocabulario)].filter((s) => s !== sym && !mismoAcorde(acorde(s, t), ac))
    return {
      tipo: 'opciones',
      enunciado: `Estamos en <em>${nombreTono(t)}</em>. ¿Cómo se cifra este acorde?`,
      partitura: { abc, anchoMaximo: nivel === 'voces' ? 300 : 280, descripcion: 'Un acorde' },
      opciones: cifras(conDistractores(sym, distractores, 4)),
      correcta: sym,
      explicacion: `${explicarAcorde(ac)}, el ${gradoDe(ac)} de ${nombreTono(t)}, ${estadoDe(ac)}. Se cifra <strong>${textoCifrado(sym)}</strong>.`,
      huella: nombreTono(t) + sym,
    }
  },
}

// ---------------------------------------------------------------- Funciones

const FUNCION = { T: 'Tónica', S: 'Subdominante', D: 'Dominante' }

export const funciones = {
  id: 'funciones',
  titulo: 'Funciones tonales',
  area: 'armonia',
  resumen: 'Tónica, subdominante o dominante: qué papel hace cada acorde en la tonalidad.',
  niveles: [{ id: 'unico', nombre: 'Tríadas y V7', detalle: 'En mayor y en menor' }],
  crear() {
    const t = tonoAlAzar(['M', 'm'])
    const sym = elegir([...triadasDiatonicas(t).filter((s) => !/^(iii|III)$/.test(s)), 'V7', t.modo === 'M' ? 'ii6' : 'iio6'])
    const ac = acorde(sym, t)
    const porque = {
      T: 'Los acordes de tónica (I y vi) dan reposo: comparten con el I dos de sus tres notas.',
      S: 'Los acordes de subdominante (IV y ii) alejan de la tónica y preparan la dominante: contienen el 4.º grado.',
      D: 'Los acordes de dominante (V y viiº) contienen la sensible y piden resolver en la tónica.',
    }[ac.funcion]
    return {
      tipo: 'opciones',
      enunciado: `En <em>${nombreTono(t)}</em>, ¿qué función tiene el acorde ${textoCifrado(sym)} (${deletrear(ac)})?`,
      opciones: textos(Object.values(FUNCION)),
      correcta: FUNCION[ac.funcion],
      explicacion: `<strong>${FUNCION[ac.funcion]}</strong>. ${porque}`,
      huella: nombreTono(t) + sym,
    }
  },
}

// ---------------------------------------------------------------- Cadencias

const CADENCIAS = {
  CAP: { nombre: 'Auténtica perfecta', porque: 'V–I con los dos acordes en estado fundamental y la tónica en el soprano: es el cierre más conclusivo.' },
  CAI: { nombre: 'Auténtica imperfecta', porque: 'Dominante que resuelve en tónica, pero el soprano no termina en la tónica o alguno de los acordes está invertido: cierra con menos fuerza.' },
  SC: { nombre: 'Semicadencia', porque: 'La frase se detiene en la dominante: queda abierta, como una coma.' },
  CP: { nombre: 'Plagal', porque: 'IV–I: la subdominante resuelve directamente en la tónica (el «amén»).' },
  CR: { nombre: 'Rota', porque: 'La dominante no resuelve en el I, sino en el vi (VI en menor): el final esperado se rompe.' },
}

function progresionCadencia(tipo, menor) {
  const pre = menor ? elegir([['i'], ['i', 'iv'], ['i', 'iio6'], ['i', 'VI', 'iv']]) : elegir([['I'], ['I', 'IV'], ['I', 'ii6'], ['I', 'vi', 'IV'], ['I', 'vi', 'ii6']])
  const I = menor ? 'i' : 'I'
  const V = elegir(['V', 'V7'])
  if (tipo === 'CAP') return { prog: [...pre, V, I], final: 'R' }
  if (tipo === 'CAI') return azar(2) ? { prog: [...pre, V, I], final: elegir(['3', '5']) } : { prog: [...pre.slice(0, 1), menor ? 'iv' : 'IV', elegir(['V6', 'viio6']), I], final: null }
  if (tipo === 'SC') return { prog: [...(pre.length > 1 ? pre : [I, menor ? 'iv' : 'IV']), 'V'], final: null }
  if (tipo === 'CP') return { prog: [I, 'V', I, menor ? 'iv' : 'IV', I], final: null }
  return { prog: [...pre, V, menor ? 'VI' : 'vi'], final: null }
}

export const cadencias = {
  id: 'cadencias',
  titulo: 'Cadencias',
  area: 'armonia',
  resumen: 'Reconoce cómo termina una frase: cadencia auténtica, plagal, rota o semicadencia.',
  niveles: [
    { id: 'ver', nombre: 'Viendo y oyendo', detalle: 'Con la partitura a cuatro voces' },
    { id: 'oir', nombre: 'Solo de oído', detalle: 'Sin partitura' },
  ],
  crear(nivel) {
    for (let intento = 0; intento < 20; intento++) {
      const tipo = elegir(Object.keys(CADENCIAS))
      const t = tonoAlAzar(['M', 'm'], 2)
      const { prog, final } = progresionCadencia(tipo, t.modo === 'm')
      let r
      try { r = realizar(t, prog, { final }) } catch { continue }
      if (r.faltas.length) continue
      const eventos = sonidoRealizacion(r.voces, 1.05)
      const base = {
        tipo: 'opciones',
        opciones: textos(Object.values(CADENCIAS).map((c) => c.nombre)),
        correcta: CADENCIAS[tipo].nombre,
        explicacion: `Termina con ${prog.slice(-2).map(textoCifrado).join(' – ')}: cadencia <strong>${CADENCIAS[tipo].nombre.toLowerCase()}</strong>. ${CADENCIAS[tipo].porque}`,
        huella: tipo + nombreTono(t) + prog.join(''),
      }
      if (nivel === 'oir') return { ...base, enunciado: 'Escucha la frase. ¿Con qué cadencia termina?', escucha: { eventos } }
      return {
        ...base,
        enunciado: `Frase en <em>${nombreTono(t)}</em>. ¿Con qué cadencia termina?`,
        partitura: { abc: satbAbc({ t, voces: r.voces, marcas: prog, tempo: 66 }), ocultarMarcas: true, anchoMaximo: 560, descripcion: 'Una frase a cuatro voces' },
      }
    }
    throw new Error('No se pudo generar la cadencia')
  },
}

// ------------------------------------------------------------------ Errores

const FALTAS = {
  quintas: 'Quintas paralelas',
  octavas: 'Octavas paralelas',
  sensible: 'La sensible no resuelve',
  septima: 'La séptima no resuelve',
  duplicacion: 'La sensible está duplicada',
  ninguna: 'No hay ninguna falta',
}
const PARES_M = [['I', 'V'], ['IV', 'V'], ['I', 'IV'], ['V7', 'I'], ['ii', 'V'], ['V', 'vi'], ['I', 'vi'], ['vi', 'IV'], ['IV', 'I'], ['ii6', 'V'], ['V65', 'I'], ['I', 'ii'], ['V7', 'vi'], ['I6', 'IV']]
const PARES_m = [['i', 'V'], ['iv', 'V'], ['i', 'iv'], ['V7', 'i'], ['V', 'VI'], ['i', 'VI'], ['VI', 'iv'], ['iv', 'i'], ['iio6', 'V'], ['V65', 'i'], ['V7', 'VI']]

/** Busca una disposición del segundo acorde que cometa solo la falta pedida. */
function provocar(a1, v1, a2, falta) {
  const candidatas = barajar(disposiciones(a2))
  for (const c of candidatas) {
    const f = faltasEnlace(a1, v1, a2, c.v).filter((x) => x.grave)
    if (!f.length) continue
    const codigos = new Set(f.map((x) => x.codigo))
    if (codigos.size === 1 && codigos.has(falta) && f.length <= 2) return { v: c.v, faltas: f }
  }
  return null
}

/** Un V con la sensible duplicada (a propósito) que enlaza bien con lo anterior. */
function duplicarSensible(a1, v1, a2) {
  for (const c of barajar(disposiciones(a2))) {
    const sensible = a2.tendencias.find((x) => x.que === 'sensible')
    if (!sensible) return null
    for (const voz of [1, 2, 3]) {
      if (c.idx[voz] !== 0) continue // solo se cambia una fundamental duplicada
      for (const o of [c.v[voz].oct - 1, c.v[voz].oct, c.v[voz].oct + 1]) {
        const p = { ...a2.notas[sensible.i], oct: o }
        const v = [...c.v]
        v[voz] = p
        const m = v.map(midi)
        if (m[voz] < TESITURA[voz][0] || m[voz] > TESITURA[voz][1]) continue
        if (!(m[0] < m[1] && m[1] < m[2] && m[2] < m[3])) continue
        const vert = faltasVerticales(a2, v)
        if (vert.length !== 1 || vert[0].codigo !== 'duplicacion') continue
        if (faltasEnlace(a1, v1, a2, v).some((x) => x.grave)) continue
        return { v, faltas: vert }
      }
    }
  }
  return null
}

export const errores = {
  id: 'errores',
  titulo: 'Caza de errores',
  area: 'armonia',
  resumen: 'Dos acordes a cuatro voces y, a veces, una falta de conducción escondida. Encuéntrala.',
  niveles: [
    { id: 'paralelas', nombre: 'Quintas y octavas', detalle: 'Los movimientos paralelos prohibidos' },
    { id: 'todas', nombre: 'Todas las faltas', detalle: 'También sensible, séptima y duplicaciones' },
  ],
  crear(nivel) {
    const tipos = nivel === 'paralelas' ? ['quintas', 'octavas', 'ninguna'] : ['quintas', 'octavas', 'sensible', 'septima', 'duplicacion', 'ninguna']
    for (let intento = 0; intento < 40; intento++) {
      const falta = elegir(tipos)
      const t = tonoAlAzar(['M', 'm'], 2)
      let par = elegir(t.modo === 'M' ? PARES_M : PARES_m)
      if (falta === 'septima') par = t.modo === 'M' ? elegir([['V7', 'I'], ['V65', 'I'], ['V7', 'vi']]) : elegir([['V7', 'i'], ['V65', 'i'], ['V7', 'VI']])
      if (falta === 'sensible') par = t.modo === 'M' ? elegir([['V', 'I'], ['V7', 'I'], ['V', 'vi']]) : elegir([['V', 'i'], ['V7', 'i']])
      if (falta === 'duplicacion') par = t.modo === 'M' ? elegir([['I', 'V'], ['IV', 'V'], ['ii', 'V']]) : elegir([['i', 'V'], ['iv', 'V']])
      let r
      try { r = realizar(t, par, { inicio: elegir(['R', '3', '5']) }) } catch { continue }
      if (r.faltas.length) continue
      let voces = r.voces
      let detalle = 'Las cuatro voces se mueven sin quintas ni octavas seguidas y las notas con resolución obligada la cumplen.'
      if (falta !== 'ninguna') {
        const mala = falta === 'duplicacion' ? duplicarSensible(r.acordes[0], r.voces[0], r.acordes[1]) : provocar(r.acordes[0], r.voces[0], r.acordes[1], falta)
        if (!mala) continue
        voces = [r.voces[0], mala.v]
        detalle = mala.faltas[0].texto
      }
      return {
        tipo: 'opciones',
        enunciado: `Enlace en <em>${nombreTono(t)}</em>. ¿Tiene alguna falta?`,
        partitura: { abc: satbAbc({ t, voces, marcas: par, tempo: 60 }), anchoMaximo: 380, descripcion: 'Dos acordes a cuatro voces' },
        opciones: textos(tipos.map((k) => FALTAS[k])),
        correcta: FALTAS[falta],
        explicacion: `<strong>${FALTAS[falta]}.</strong> ${detalle}`,
        huella: falta + nombreTono(t) + par.join('') + voces.flat().map(midi).join(''),
      }
    }
    throw new Error('No se pudo generar el ejercicio')
  },
}

// ------------------------------------------------------ Elegir la resolución

const RESOLUCIONES = {
  dominante: { M: [['V7', 'I'], ['V65', 'I'], ['V43', 'I'], ['V42', 'I6'], ['V7', 'vi']], m: [['V7', 'i'], ['V65', 'i'], ['V42', 'i6'], ['V7', 'VI']] },
  sensible: { M: [['viiø7', 'I'], ['viio6', 'I'], ['viiø65', 'I6']], m: [['viio7', 'i'], ['viio65', 'i6'], ['viio43', 'i6']] },
  secundarias: { M: [['V7/V', 'V'], ['V65/V', 'V'], ['V7/ii', 'ii'], ['V65/IV', 'IV'], ['V7/vi', 'vi']], m: [['V7/iv', 'iv'], ['V65/V', 'V'], ['V7/III', 'III']] },
}

export const resoluciones = {
  id: 'resoluciones',
  titulo: 'Elige la resolución',
  area: 'armonia',
  resumen: 'Un acorde con notas de resolución obligada y tres continuaciones: solo una está bien escrita.',
  niveles: [
    { id: 'dominante', nombre: 'Séptima de dominante', detalle: 'V7 y sus inversiones' },
    { id: 'sensible', nombre: 'Séptimas de sensible', detalle: 'viiø7 y viiº7' },
    { id: 'secundarias', nombre: 'Dominantes secundarias', detalle: 'V7 de otros grados' },
  ],
  crear(nivel) {
    for (let intento = 0; intento < 40; intento++) {
      const t = tonoAlAzar(['M', 'm'], 2)
      const par = elegir(RESOLUCIONES[nivel][t.modo])
      let r
      try { r = realizar(t, par, { inicio: elegir(['R', '3', '5', '7']) }) } catch { try { r = realizar(t, par) } catch { continue } }
      if (r.faltas.length) continue
      const malas = []
      for (const falta of barajar(['septima', 'sensible', 'quintas', 'octavas', 'melodico'])) {
        const m = provocar(r.acordes[0], r.voces[0], r.acordes[1], falta)
        if (m && !malas.some((x) => x.v.map(midi).join() === m.v.map(midi).join())) malas.push(m)
        if (malas.length === 2) break
      }
      if (malas.length < 2) continue
      const abcDe = (v2) => satbAbc({ t, voces: [r.voces[0], v2], tempo: 60 })
      const opciones = barajar([{ id: 'buena', abc: abcDe(r.voces[1]) }, { id: 'mala1', abc: abcDe(malas[0].v) }, { id: 'mala2', abc: abcDe(malas[1].v) }])
      return {
        tipo: 'opciones',
        enunciado: `En <em>${nombreTono(t)}</em>, ${textoCifrado(par[0])} resuelve en ${textoCifrado(par[1])}. ¿Cuál de las tres realizaciones es correcta?`,
        opciones, correcta: 'buena',
        explicacion: `En las otras dos: ${malas.map((m) => m.faltas[0].texto).join(' ')}`,
        huella: nombreTono(t) + par.join('') + r.voces[0].map(midi).join(''),
      }
    }
    throw new Error('No se pudo generar el ejercicio')
  },
}

// ----------------------------------------------------- Especies de séptima

const SEPTIMAS = [
  { id: 'De dominante', sym: 'V7', tono: 'M', pista: 'tríada mayor con 7ª menor' },
  { id: 'Mayor', sym: 'I7', tono: 'M', pista: 'tríada mayor con 7ª mayor' },
  { id: 'Menor', sym: 'ii7', tono: 'M', pista: 'tríada menor con 7ª menor' },
  { id: 'Semidisminuida', sym: 'viiø7', tono: 'M', pista: 'tríada disminuida con 7ª menor' },
  { id: 'Disminuida', sym: 'viio7', tono: 'm', pista: 'tríada disminuida con 7ª disminuida' },
]

export const septimas = {
  id: 'septimas',
  titulo: 'Especies de séptima',
  area: 'armonia',
  resumen: 'De dominante, mayor, menor, semidisminuida o disminuida: los cinco acordes de séptima básicos.',
  niveles: [
    { id: 'ver', nombre: 'En el pentagrama', detalle: 'En estado fundamental' },
    { id: 'oir', nombre: 'De oído', detalle: 'Sin partitura' },
  ],
  crear(nivel) {
    const s = elegir(SEPTIMAS)
    const t = tonoAlAzar([s.tono], 3)
    const ac = acorde(s.sym, t)
    const notas = apilar(ac, 58)
    const base = {
      tipo: 'opciones',
      opciones: textos(SEPTIMAS.map((x) => x.id)), correcta: s.id,
      explicacion: `${deletrear(ac)}: ${s.pista}. Es una séptima <strong>${s.id.toLowerCase()}</strong> (${americano(ac)}).`,
      huella: s.id + nombre(ac.raiz),
    }
    if (nivel === 'oir') {
      const m = midis(notas)
      return { ...base, enunciado: 'Escucha el acorde de séptima. ¿De qué especie es?', escucha: { eventos: [{ t: 0, notas: m, dur: 1.6 }, ...m.map((x, i) => ({ t: 1.9 + i * 0.42, notas: [x], dur: 0.5 })), { t: 3.8, notas: m, dur: 1.8 }] } }
    }
    return { ...base, enunciado: '¿De qué especie es este acorde de séptima?', partitura: { abc: abcAcordes('C', [notas], { armadura: false }), anchoMaximo: 260, descripcion: 'Un acorde de cuatro notas' } }
  },
}

// -------------------------------------------------- Dominantes secundarias

export const secundarias = {
  id: 'dominantes-secundarias',
  titulo: 'Dominantes secundarias',
  area: 'armonia',
  resumen: 'El V7 de cualquier grado: constrúyelo, reconócelo en la partitura y di adónde va.',
  niveles: [
    { id: 'notas', nombre: 'Sus notas', detalle: 'Qué notas forman cada V7 secundario' },
    { id: 'reconocer', nombre: 'En el pentagrama', detalle: 'Cuál es, viendo sus alteraciones' },
  ],
  crear(nivel) {
    const t = tonoAlAzar(['M', 'm'], 3)
    const lista = dominantesSecundarias(t)
    const sym = elegir(lista)
    const ac = acorde(sym, t)
    const destino = acorde(sym.split('/')[1], t)
    const alteradas = ac.notas.filter((p) => !Array.from({ length: 7 }, (_, i) => grado(t, i + 1)).some((q) => q.step === p.step && q.alt === p.alt)).map((p) => nombre(p))
    const porque = `${textoCifrado(sym)} es la séptima de dominante de ${nombre(destino.raiz)} (${textoCifrado(sym.split('/')[1])}): ${deletrear(ac)}.${alteradas.length ? ` Nota${alteradas.length > 1 ? 's' : ''} ajena${alteradas.length > 1 ? 's' : ''} a la tonalidad: ${alteradas.join(', ')}.` : ' En este caso no necesita alteraciones.'}`
    if (nivel === 'notas') {
      return {
        tipo: 'opciones',
        enunciado: `En <em>${nombreTono(t)}</em>, ¿qué notas forman el ${textoCifrado(sym)}?`,
        opciones: textos(conDistractores(deletrear(ac), [...lista.map((s) => deletrear(acorde(s, t))), deletrear(acorde('V7', t)), deletrear(acorde(sym.replace('V7/', 'viio7/'), t))], 4)),
        correcta: deletrear(ac), explicacion: porque, huella: nombreTono(t) + sym,
      }
    }
    return {
      tipo: 'opciones',
      enunciado: `Estamos en <em>${nombreTono(t)}</em>. ¿Qué dominante secundaria es?`,
      partitura: { abc: abcAcordes(t, [apilar(ac, 58)]), anchoMaximo: 280, descripcion: 'Un acorde de séptima con alteraciones' },
      opciones: cifras(conDistractores(sym, lista, 4)), correcta: sym, explicacion: porque, huella: 'r' + nombreTono(t) + sym,
    }
  },
}

// ---------------------------------------------------------------- Vecinas

export const tonosVecinos = {
  id: 'tonos-vecinos',
  titulo: 'Tonos vecinos y acordes pivote',
  area: 'armonia',
  resumen: 'A qué tonalidades se modula con más naturalidad y qué acordes sirven de puente.',
  niveles: [
    { id: 'vecinas', nombre: 'Tonalidades vecinas', detalle: 'Las cinco de cada tonalidad' },
    { id: 'pivote', nombre: 'El acorde pivote', detalle: 'Un mismo acorde, dos cifrados' },
  ],
  crear(nivel) {
    const t = tonoAlAzar(['M', 'm'], 3)
    const vec = vecinas(t)
    if (nivel === 'vecinas') {
      const buena = elegir(vec)
      const nombres = new Set(vec.map((v) => nombreTono(v.tono)))
      const lejanas = tonalidades({ max: 6 }).map(nombreTono).filter((n) => !nombres.has(n) && n !== nombreTono(t))
      return {
        tipo: 'opciones',
        enunciado: `¿Cuál de estas tonalidades es vecina de <em>${nombreTono(t)}</em>?`,
        opciones: textos(barajar([nombreTono(buena.tono), ...muestra(lejanas, 3)])),
        correcta: nombreTono(buena.tono),
        explicacion: `Las vecinas de ${nombreTono(t)} son las de sus grados ${vec.map((v) => v.grado).join(', ')}: ${vec.map((v) => nombreTono(v.tono)).join(', ')}. Todas tienen la misma armadura o una sola alteración de diferencia.`,
        huella: 'v' + nombreTono(t) + nombreTono(buena.tono),
      }
    }
    for (;;) {
      const destino = elegir(vec).tono
      const comunes = []
      for (const a of triadasDiatonicas(t)) for (const b of triadasDiatonicas(destino)) {
        if (mismoAcorde(acorde(a, t), acorde(b, destino)) && !/o/.test(a)) comunes.push([a, b])
      }
      if (!comunes.length) continue
      const [a, b] = elegir(comunes)
      const ac = acorde(a, t)
      return {
        tipo: 'opciones',
        enunciado: `Modulamos de <em>${nombreTono(t)}</em> a <em>${nombreTono(destino)}</em>. El acorde ${textoCifrado(a)} de la primera (${deletrear(ac)}), ¿qué grado es en la segunda?`,
        opciones: cifras(conDistractores(b, triadasDiatonicas(destino), 4)), correcta: b,
        explicacion: `${deletrear(ac)} es ${textoCifrado(a)} en ${nombreTono(t)} y <strong>${textoCifrado(b)}</strong> en ${nombreTono(destino)}: sirve de acorde pivote, se entra por un cifrado y se sale por el otro.`,
        huella: 'p' + nombreTono(t) + nombreTono(destino) + a,
      }
    }
  },
}

// ------------------------------------------------------ Acordes cromáticos

export const cromaticos = {
  id: 'acordes-cromaticos',
  titulo: 'Napolitana y sextas aumentadas',
  area: 'armonia',
  resumen: 'Reconoce los acordes cromáticos que preparan la dominante.',
  niveles: [{ id: 'unico', nombre: 'En el pentagrama', detalle: 'N6, italiana, francesa y alemana' }],
  crear() {
    const t = tonoAlAzar(['m', 'm', 'M'], 3)
    const menor = t.modo === 'm'
    const lista = ['N6', 'It+6', 'Fr+6', 'Al+6', menor ? 'iv6' : 'IV6', 'viio7/V']
    const sym = elegir(lista)
    const ac = acorde(sym, t)
    const pista = {
      N6: 'Tríada mayor sobre el 2.º grado rebajado, en primera inversión: el bajo es el 4.º grado.',
      'It+6': 'Tres notas: 6.º grado rebajado en el bajo, tónica y 4.º grado elevado.',
      'Fr+6': 'Como la italiana, más el 2.º grado: contiene dos tritonos.',
      'Al+6': 'Como la italiana, más el 3.er grado menor: suena igual que una séptima de dominante.',
    }[sym] ?? 'No es un acorde cromático de este grupo: fíjate en que no forma sexta aumentada con el bajo.'
    return {
      tipo: 'opciones',
      enunciado: `Estamos en <em>${nombreTono(t)}</em>. ¿Qué acorde es?`,
      partitura: { abc: abcAcordes(t, [apilar(ac, 55)]), anchoMaximo: 280, descripcion: 'Un acorde con alteraciones' },
      opciones: cifras(barajar(lista).slice(0, 6)), correcta: sym,
      explicacion: `${deletrear(ac)}. ${pista}`,
      huella: nombreTono(t) + sym,
    }
  },
}
