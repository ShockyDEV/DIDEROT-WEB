// Revisión automática del glosario.
import { describe, it, expect } from 'vitest'

const modulos = import.meta.glob('../src/content/glosario.js', { eager: true })
const GLOSARIO = Object.values(modulos)[0]?.default ?? []

describe('glosario', () => {
  it('términos únicos, en orden y bien formados', () => {
    const nombres = GLOSARIO.map((x) => x.t.toLowerCase())
    expect(new Set(nombres).size).toBe(nombres.length)
    const orden = [...GLOSARIO].sort((a, b) => a.t.localeCompare(b.t, 'es'))
    expect(GLOSARIO.map((x) => x.t)).toEqual(orden.map((x) => x.t))
    for (const x of GLOSARIO) {
      expect(x.d.length, x.t).toBeGreaterThan(20)
      expect(['lenguaje', 'armonia', 'forma', 'historia']).toContain(x.area)
      expect(x.t + x.d, 'sin punto medio').not.toMatch(/·/)
    }
  })
})
