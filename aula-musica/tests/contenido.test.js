// Revisión automática de las lecciones: todo lo que nombran existe y todos
// sus ejemplos se pueden escribir sin faltas de conducción.
import { describe, it, expect } from 'vitest'
import abcjs from 'abcjs'
import { CURSOS, LECCIONES } from '../src/content/itinerario/index.js'
import { GENERADORES } from '../src/exercises/index.js'
import { acorde, leerCifrado } from '../src/music/chords.js'
import { realizar } from '../src/music/satb.js'
import { construirProgresion } from '../src/music/progresion.js'
import { notas } from '../src/music/pitch.js'
import { tono } from '../src/music/keys.js'
import { compasesMalMedidos } from '../src/music/compases.js'

const TIPOS = ['p', 'h2', 'h3', 'lista', 'nota', 'tabla', 'definiciones', 'ejemplo', 'acordes', 'escala', 'notas', 'partitura', 'teclado', 'pregunta', 'practica', 'cita']
const NOTAS = ['clave', 'ojo', 'historia', 'truco', 'ejemplo', 'resumen']
const avisosAbc = (abc) => (abcjs.parseOnly(abc)[0].warnings ?? []).map((w) => w.replace(/<[^>]+>/g, ''))
const textoDe = (b) => JSON.stringify(b)
/** Solo los textos de un bloque, sin las llaves propias de los datos. */
const textos = (x) => (typeof x === 'string' ? x : x && typeof x === 'object' ? Object.values(x).map(textos).join('\n') : '')

function cifradosEnTexto(s) {
  return [...(s ?? '').matchAll(/\{([^{}\s]+)\}/g)].map((m) => m[1])
}

describe('itinerario', () => {
  it('cada curso tiene lecciones y los identificadores no se repiten', () => {
    const ids = LECCIONES.map((l) => l.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const c of CURSOS) expect(c.lecciones.length, c.id).toBeGreaterThan(0)
  })

  for (const l of LECCIONES) {
    describe(l.id, () => {
      it('tiene lo básico', () => {
        expect(l.id).toMatch(/^[a-z0-9-]+$/)
        expect(l.titulo.length).toBeGreaterThan(3)
        expect(l.resumen.length).toBeGreaterThan(20)
        expect(l.minutos).toBeGreaterThan(0)
        expect(l.bloques.length).toBeGreaterThan(5)
        expect(textoDe(l), 'sin punto medio').not.toMatch(/·/)
      })
      it('bloques bien formados', () => {
        for (const b of l.bloques) {
          expect(TIPOS, `tipo de bloque «${b.t}»`).toContain(b.t)
          if (['p', 'h2', 'h3'].includes(b.t)) expect(typeof b.h).toBe('string')
          if (b.t === 'nota') expect(NOTAS).toContain(b.tipo ?? 'clave')
          if (b.t === 'lista') expect(b.items.length).toBeGreaterThan(0)
          if (b.t === 'tabla') for (const f of b.filas) expect(f.length).toBe(b.cabecera ? b.cabecera.length : f.length)
          // Todo cifrado escrito entre llaves debe ser legible.
          for (const s of cifradosEnTexto(textos({ ...b, prog: '' }))) expect(() => leerCifrado(s), `cifrado {${s}}`).not.toThrow()
        }
      })
      it('ejemplos sin faltas', () => {
        for (const b of l.bloques) {
          if (b.t === 'ejemplo') {
            const { acordes } = construirProgresion(b.tono, b.prog, b.compas ?? '4/4')
            const r = realizar(b.tono, acordes, { inicio: b.inicio ?? null, final: b.final ?? null, soprano: b.soprano ? notas(b.soprano) : null })
            expect(r.faltas.map((f) => `${b.prog} → ${f.texto}`), `${b.tono}: ${b.prog}`).toEqual([])
          }
          if (b.t === 'acordes') for (const s of b.acordes) expect(() => acorde(s, b.tono), `${s} en ${b.tono}`).not.toThrow()
          if (b.t === 'escala') expect(() => tono(b.tono)).not.toThrow()
          if (b.t === 'notas') expect(() => notas(b.notas.replace(/[\[\]]/g, ' ').replace(/\bz\b/g, ' ').trim())).not.toThrow()
          if (b.t === 'partitura') {
            expect(avisosAbc(b.abc), 'partitura sin avisos').toEqual([])
            expect(compasesMalMedidos(b.abc), 'compases bien medidos').toEqual([])
            expect(b.abc, 'sin título ni Q: en la partitura').not.toMatch(/^[TQ]:/m)
          }
          if (b.t === 'teclado' && typeof b.notas === 'string' && b.notas.trim()) expect(() => notas(b.notas)).not.toThrow()
        }
      })
      it('preguntas y prácticas', () => {
        for (const b of l.bloques) {
          if (b.t === 'pregunta') {
            expect(b.q.opciones, 'la correcta está entre las opciones').toContain(b.q.correcta)
            expect(new Set(b.q.opciones).size).toBe(b.q.opciones.length)
            expect(b.q.explicacion.length).toBeGreaterThan(10)
          }
          if (b.t === 'practica') {
            expect(GENERADORES[b.gen], `generador «${b.gen}»`).toBeTruthy()
            if (b.nivel) expect(GENERADORES[b.gen].niveles.map((n) => n.id)).toContain(b.nivel)
          }
        }
        for (const p of l.practica ?? []) {
          expect(GENERADORES[p.gen], `generador «${p.gen}»`).toBeTruthy()
          if (p.nivel) expect(GENERADORES[p.gen].niveles.map((n) => n.id)).toContain(p.nivel)
        }
      })
    })
  }
})
