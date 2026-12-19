import { describe, it, expect } from 'vitest'
import abcjs from 'abcjs'
import { GENERADORES, CATALOGO } from '../src/exercises/index.js'

const avisos = (abc) => {
  const t = abcjs.parseOnly(abc)[0]
  return (t.warnings ?? []).map((w) => w.replace(/<[^>]+>/g, ''))
}

describe('generadores de ejercicios', () => {
  it('el catálogo solo nombra ejercicios que existen', () => {
    for (const g of CATALOGO) for (const id of g.ejercicios) expect(GENERADORES[id], id).toBeTruthy()
    const enCatalogo = new Set(CATALOGO.flatMap((g) => g.ejercicios))
    for (const id of Object.keys(GENERADORES)) expect(enCatalogo.has(id), `${id} no está en el catálogo`).toBe(true)
  })
  for (const g of Object.values(GENERADORES)) {
    for (const nivel of g.niveles) {
      it(`${g.id} / ${nivel.id}`, () => {
        for (let i = 0; i < 25; i++) {
          const q = g.crear(nivel.id)
          expect(q.enunciado).toBeTruthy()
          expect(q.explicacion).toBeTruthy()
          expect(q.explicacion).not.toMatch(/undefined|NaN|\[object/)
          expect(q.enunciado).not.toMatch(/undefined|NaN|\[object/)
          if (q.tipo === 'opciones') {
            const ids = q.opciones.map((o) => o.id)
            expect(ids, 'la correcta está entre las opciones').toContain(q.correcta)
            expect(new Set(ids).size, 'opciones sin repetir').toBe(ids.length)
            expect(ids.length).toBeGreaterThanOrEqual(2)
            for (const o of q.opciones) if (o.abc) expect(avisos(o.abc)).toEqual([])
          }
          if (q.tipo === 'pentagrama') expect(q.respuesta.length).toBeGreaterThan(0)
          if (q.partitura) expect(avisos(q.partitura.abc)).toEqual([])
          if (q.escucha) {
            const ev = typeof q.escucha.eventos === 'function' ? q.escucha.eventos() : q.escucha.eventos
            expect(ev.length).toBeGreaterThan(0)
            for (const e of ev) { expect(Number.isFinite(e.t)).toBe(true); for (const n of e.notas) expect(Number.isFinite(typeof n === 'number' ? n : n.m)).toBe(true) }
          }
        }
      })
    }
  }
})
