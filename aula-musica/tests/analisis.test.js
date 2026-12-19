// Revisión automática de las piezas de análisis: el acompañamiento escrito
// tiene que ser de verdad el acorde que dice su cifrado.
import { describe, it, expect } from 'vitest'
import abcjs from 'abcjs'
import { PIEZAS } from '../src/content/analisis/index.js'
import { abcDePieza, marcasDe, huecosDe, paletasDe, NOMBRE_CADENCIA } from '../src/music/analisis.js'
import { acorde } from '../src/music/chords.js'
import { croma } from '../src/music/pitch.js'
import { realizar } from '../src/music/satb.js'
import { construirProgresion } from '../src/music/progresion.js'
import { compasesMalMedidos } from '../src/music/compases.js'

const NOTAS = ['Do', 'Do♯', 'Re', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'La♭', 'La', 'Si♭', 'Si']

/** Compara cada cifrado con las notas que suenan bajo él hasta el cifrado siguiente. */
function desajustes(abc, tono) {
  const tune = abcjs.parseOnly(abc)[0]
  tune.setUpAudio()
  const malos = []
  for (const linea of tune.lines ?? []) for (const pauta of linea.staff ?? []) for (const voz of pauta.voices ?? []) {
    voz._notas ??= []
  }
  // Se juntan las notas de cada voz a lo largo de todas las líneas.
  const voces = {}
  for (const linea of tune.lines ?? []) (linea.staff ?? []).forEach((pauta, s) => (pauta.voices ?? []).forEach((voz, v) => {
    const lista = (voces[`${s}:${v}`] ??= [])
    for (const el of voz) if (el.el_type === 'note' && el.midiPitches) lista.push(el)
  }))
  for (const lista of Object.values(voces)) {
    // Dos marcas en la misma nota llegan unidas con un salto de línea.
    const marcas = lista.map((el, i) => ({ i, el, sym: (el.chord ?? []).flatMap((c) => c.name.split('\n')).find((n) => /^~=?[^:]+$/.test(n)) })).filter((x) => x.sym)
    marcas.forEach((m, j) => {
      const sym = m.sym.replace(/^~=?/, '')
      const ac = acorde(sym, tono)
      const pcs = new Set(ac.notas.map(croma))
      const hasta = marcas[j + 1]?.i ?? lista.length
      const sonando = lista.slice(m.i, hasta).flatMap((el) => el.midiPitches.map((p) => p.pitch))
      const bajo = Math.min(...m.el.midiPitches.map((p) => p.pitch))
      if (bajo % 12 !== croma(ac.notas[ac.bajo])) malos.push(`«${sym}»: el bajo es ${NOTAS[bajo % 12]} y debería ser ${NOTAS[croma(ac.notas[ac.bajo])]}`)
      for (const p of new Set(sonando)) if (!pcs.has(p % 12)) malos.push(`«${sym}»: suena ${NOTAS[p % 12]}, que no es del acorde`)
    })
  }
  return malos
}

/** Notas de la melodía que chocan con la alteración de una nota del acorde que suena debajo. */
function choques(abc, tono) {
  const tune = abcjs.parseOnly(abc)[0]
  tune.setUpAudio()
  const acordes = [], notas = []
  for (const linea of tune.lines ?? []) for (const pauta of linea.staff ?? []) for (const voz of pauta.voices ?? []) for (const el of voz) {
    if (el.el_type !== 'note' || !el.midiPitches) continue
    const sym = (el.chord ?? []).flatMap((c) => c.name.split('\n')).find((n) => /^~=?[^:]+$/.test(n))
    const ini = el.midiPitches[0].start
    if (sym) acordes.push({ ini, ac: acorde(sym.replace(/^~=?/, ''), tono), sym })
    el.pitches?.forEach((p, i) => notas.push({ ini, step: ((p.pitch % 7) + 7) % 7, pc: el.midiPitches[i]?.pitch % 12 }))
  }
  acordes.sort((a, b) => a.ini - b.ini)
  const malos = []
  for (const n of notas) {
    const a = [...acordes].reverse().find((x) => x.ini <= n.ini + 1e-6)
    const del = a?.ac.notas.find((q) => q.step === n.step)
    if (del && croma(del) !== n.pc) malos.push(`«${a.sym}»: suena ${NOTAS[n.pc]} y el acorde lleva ${NOTAS[croma(del)]}`)
  }
  return malos
}

describe('piezas de análisis', () => {
  it('hay piezas y no se repiten', () => {
    expect(PIEZAS.length).toBeGreaterThan(0)
    expect(new Set(PIEZAS.map((p) => p.id)).size).toBe(PIEZAS.length)
  })
  for (const p of PIEZAS) {
    describe(p.id, () => {
      const abc = abcDePieza(p)
      it('datos básicos', () => {
        expect(p.titulo && p.autor && p.intro && p.comentario).toBeTruthy()
        expect([1, 2, 3]).toContain(p.nivel)
        expect(JSON.stringify(p)).not.toMatch(/·/)
        for (const q of p.preguntas ?? []) { expect(q.opciones).toContain(q.correcta); expect(new Set(q.opciones).size).toBe(q.opciones.length) }
      })
      it('partitura correcta', () => {
        const avisos = (abcjs.parseOnly(abc)[0].warnings ?? []).map((w) => w.replace(/<[^>]+>/g, ''))
        expect(avisos).toEqual([])
        expect(compasesMalMedidos(abc)).toEqual([])
      })
      it('los cifrados coinciden con lo que suena', () => {
        if (p.coral) {
          const { acordes } = construirProgresion(p.coral.tono, p.coral.prog, p.coral.compas ?? '4/4')
          const r = realizar(p.coral.tono, acordes, { inicio: p.coral.inicio ?? null, final: p.coral.final ?? null })
          expect(r.faltas.map((f) => `acorde ${f.acorde + 1}: ${f.texto}`)).toEqual([])
        } else {
          expect(desajustes(abc, p.tono)).toEqual([])
          expect(choques(abc, p.tono)).toEqual([])
        }
      })
      it('huecos y paletas', () => {
        const huecos = huecosDe(abc)
        expect(huecos.length).toBeGreaterThan(4)
        const paletas = paletasDe(p, abc)
        for (const h of huecos) expect(paletas[h.tipo], `${h.tipo} «${h.valor}» está en la paleta`).toContain(h.valor)
        for (const c of paletas.cadencia) expect(NOMBRE_CADENCIA[c], c).toBeTruthy()
      })
    })
  }
})
