// Piezas para analizar. Una pieza trae su partitura con el análisis escrito en
// marcas («~V7», «~c:SC», «~f:a»); aquí se separan esas marcas para poder
// convertirlas en huecos, y se generan las partituras de los corales, que se
// escriben solo con su cifrado.
import { realizar } from './satb.js'
import { construirProgresion } from './progresion.js'
import { satbAbc } from './abc.js'
import { TEMPO_VOCES } from './tempos.js'

export const NOMBRE_CADENCIA = { CAP: 'Auténtica perfecta', CAI: 'Auténtica imperfecta', CA: 'Auténtica', SC: 'Semicadencia', CP: 'Plagal', CR: 'Rota' }

/** La partitura (ABC) de una pieza, tenga la forma que tenga. */
export function abcDePieza(p) {
  if (p.abc) return p.abc
  const { acordes, marcas, duraciones } = construirProgresion(p.coral.tono, p.coral.prog, p.coral.compas ?? '4/4')
  const r = realizar(p.coral.tono, acordes, { inicio: p.coral.inicio ?? null, final: p.coral.final ?? null })
  const debajo = {}, encima = {}
  for (const [k, c] of Object.entries(p.coral.cadencias ?? {})) debajo[k] = 'c:' + c
  for (const [k, f] of Object.entries(p.coral.frases ?? {})) encima[k] = 'f:' + f
  const dadas = new Set(p.coral.dados ?? [])
  return satbAbc({
    t: p.coral.tono, compas: p.coral.compas ?? '4/4', voces: r.voces, duraciones, tempo: p.tempo ?? TEMPO_VOCES,
    marcas: marcas.map((m, k) => (dadas.has(k) ? '=' + m : m)), debajo, encima,
  })
}

/** Las marcas de una partitura, en el orden en que aparecen (el mismo que usa la partitura). */
export function marcasDe(abc) {
  const out = []
  const re = /"([_^]?)~([^"]*)"/g
  let m
  while ((m = re.exec(abc))) {
    const fija = m[2].startsWith('=')
    const carga = m[2].replace(/^=/, '')
    const t = /^([cftkn]):(.*)$/.exec(carga)
    const tipo = t ? { c: 'cadencia', f: 'frase', t: 'texto', k: 'tono', n: 'nota' }[t[1]] : /^[pm]:/.test(carga) ? 'pivote' : 'cifra'
    out.push({ k: out.length, tipo, valor: t ? t[2] : carga, fija })
  }
  return out
}

/** Los huecos que se preguntan: cifrados, cadencias y frases que no se dan hechos. */
export const huecosDe = (abc) => marcasDe(abc).filter((m) => !m.fija && ['cifra', 'cadencia', 'frase'].includes(m.tipo))

const ORDEN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']
const pesoCifra = (s) => {
  const g = /(VII|VI|IV|V|III|II|I)/i.exec(s.replace(/^[b#]/, ''))
  return (g ? ORDEN.indexOf(g[1].toUpperCase()) : 9) * 100 + (s.includes('/') ? 50 : 0) + s.length
}

/** Las opciones que se ofrecen en cada tipo de hueco. */
export function paletasDe(p, abc) {
  const huecos = huecosDe(abc)
  const unicos = (tipo) => [...new Set(huecos.filter((h) => h.tipo === tipo).map((h) => h.valor))]
  const cifras = [...new Set([...unicos('cifra'), ...(p.distractores ?? [])])].sort((a, b) => pesoCifra(a) - pesoCifra(b))
  return {
    cifra: p.paleta ?? cifras,
    cadencia: p.cadencias ?? [...new Set([...unicos('cadencia'), 'SC', 'CA', 'CP', 'CR'])].filter((c) => !(c === 'CA' && unicos('cadencia').some((x) => x === 'CAP' || x === 'CAI'))),
    frase: p.frases ?? [...new Set([...unicos('frase'), 'a', 'b', "a'", 'c'])],
  }
}
