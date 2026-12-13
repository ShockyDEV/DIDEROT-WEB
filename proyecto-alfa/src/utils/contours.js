// Contour lines drawn by a formula instead of by an illustrator. They are the
// motif of the web because they read two ways at once: as the relief of a map
// and as a sound spreading out from a point.

// A small seeded generator (mulberry32): the same seed always gives the same
// drawing, so a page looks the same on every visit.
export function rng(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// A closed curve through the points (Catmull-Rom turned into Bézier segments)
function smoothClosed(pts) {
  const n = pts.length
  const f = (v) => v.toFixed(1)
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n]
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`
  }
  return d + 'Z'
}

// One hill: `rings` closed lines around (cx, cy). Every ring is the same
// wobbly shape a little larger and barely shifted, so that they never cross,
// as contour lines never do.
export function hill({ cx, cy, rings = 8, r0 = 14, step = 16, seed = 1, wobble = 0.16, squash = 1 }) {
  const rand = rng(seed)
  const waves = [2, 3, 5].map((k) => ({ k, a: (wobble * (0.45 + rand() * 0.55)) / (k * 0.55), p: rand() * Math.PI * 2 }))
  const drift = [(rand() - 0.5) * step * 0.45, (rand() - 0.5) * step * 0.45]
  const paths = []
  const N = 48
  for (let i = 0; i < rings; i++) {
    const r = r0 + i * step
    const pts = []
    for (let j = 0; j < N; j++) {
      const t = (j / N) * Math.PI * 2
      let k = 1
      for (const w of waves) k += w.a * Math.sin(w.k * t + w.p + i * 0.045)
      pts.push([cx + drift[0] * i + Math.cos(t) * r * k, cy + drift[1] * i + Math.sin(t) * r * k * squash])
    }
    paths.push(smoothClosed(pts))
  }
  return paths
}

// The heights of the bars of a "recording": louder in the middle of each
// phrase, never the same twice, always the same for a given seed.
export function waveform(count, seed = 1) {
  const rand = rng(seed)
  const phrases = 2 + Math.floor(rand() * 2)
  return Array.from({ length: count }, (_, i) => {
    const x = i / Math.max(1, count - 1)
    const envelope = 0.35 + 0.65 * Math.abs(Math.sin(x * Math.PI * phrases + seed))
    return Math.max(0.14, Math.min(1, envelope * (0.45 + rand() * 0.55)))
  })
}
