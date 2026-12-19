// Comprueba a mano una progresión: node scripts/ver.mjs Am "i iiø65 | V7 i"
// Admite modulaciones: node scripts/ver.mjs C "I vi=[G]ii65 | V7 I"
import { realizar } from '../src/music/satb.js'
import { construirProgresion } from '../src/music/progresion.js'
import { cifra } from '../src/music/pitch.js'
const [t, prog, inicio] = process.argv.slice(2)
if (!t || !prog) { console.log('Uso: node scripts/ver.mjs <tono> "<progresión>" [R|3|5]'); process.exit(1) }
try {
  const { acordes, marcas } = construirProgresion(t, prog)
  const r = realizar(t, acordes, { inicio: inicio ?? null })
  const ancho = Math.max(6, ...marcas.map((m) => m.length + 1))
  for (const voz of [3, 2, 1, 0]) console.log('SATB'[3 - voz] + '  ' + r.voces.map((v) => cifra(v[voz]).padEnd(ancho)).join(''))
  console.log('   ' + marcas.map((s) => s.padEnd(ancho)).join(''))
  console.log(r.faltas.length ? 'FALTAS:\n' + r.faltas.map((f) => `  acorde ${f.acorde + 1}: ${f.texto}`).join('\n') : 'Sin faltas.')
} catch (e) { console.log('ERROR: ' + e.message); process.exit(1) }
