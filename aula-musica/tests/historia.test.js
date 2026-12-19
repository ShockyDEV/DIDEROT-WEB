// Revisión automática de los capítulos de historia.
import { describe, it, expect } from 'vitest'
import { EPOCAS } from '../src/content/historia/index.js'

describe('historia de la música', () => {
  it('épocas en orden y sin repetir', () => {
    const ids = EPOCAS.map((e) => e.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
  for (const e of EPOCAS) {
    it(e.id, () => {
      expect(e.id).toMatch(/^[a-z0-9-]+$/)
      expect(e.nombre.length).toBeGreaterThan(3)
      expect(Number.isFinite(e.desde) && Number.isFinite(e.hasta) && e.desde < e.hasta).toBe(true)
      expect(e.lema.length).toBeGreaterThan(10)
      expect(e.lema.length).toBeLessThanOrEqual(110)
      expect(e.resumen.length).toBeGreaterThan(80)
      expect(e.contexto.length).toBeGreaterThanOrEqual(2)
      expect(e.rasgos.length).toBeGreaterThanOrEqual(4)
      for (const r of e.rasgos) expect(r.length).toBe(2)
      expect(e.generos.length).toBeGreaterThanOrEqual(3)
      for (const g of e.generos) { expect(g.nombre).toBeTruthy(); expect(g.texto.length).toBeGreaterThan(20) }
      expect(e.compositores.length).toBeGreaterThanOrEqual(4)
      for (const c of e.compositores) { expect(c.nombre).toBeTruthy(); expect(c.texto.length).toBeGreaterThan(20); expect(Array.isArray(c.obras)).toBe(true) }
      expect(e.espana.length).toBeGreaterThanOrEqual(1)
      expect(e.escucha.length).toBeGreaterThanOrEqual(3)
      for (const x of e.escucha) { expect(x.obra).toBeTruthy(); expect(x.fijate.length).toBeGreaterThan(15) }
      expect(e.hitos.length).toBeGreaterThanOrEqual(4)
      const anios = e.hitos.map((h) => h.anio)
      expect([...anios].sort((a, b) => a - b)).toEqual(anios)
      expect(e.test.length).toBeGreaterThanOrEqual(8)
      for (const q of e.test) {
        expect(q.opciones.length).toBe(4)
        expect(new Set(q.opciones).size).toBe(4)
        expect(q.opciones).toContain(q.correcta)
        expect(q.explicacion.length).toBeGreaterThan(15)
      }
      expect(JSON.stringify(e), 'sin punto medio').not.toMatch(/·/)
    })
  }
})
