// Sonido: un sintetizador pequeño hecho con Web Audio. No carga muestras ni
// pide nada a otros servidores; el timbre recuerda a un piano eléctrico suave,
// suficiente para oír con claridad acordes, intervalos y melodías.

let ctx = null
let salida = null
let vivos = new Set()
let relojes = new Set()
let volumen = 0.9

export const haySonido = () => typeof window !== 'undefined' && !!(window.AudioContext || window.webkitAudioContext)

/** El contexto de audio se crea con el primer gesto del usuario. */
export function contexto() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext
    ctx = new AC()
    const comp = ctx.createDynamicsCompressor()
    comp.threshold.value = -16
    comp.knee.value = 24
    comp.ratio.value = 5
    comp.attack.value = 0.004
    comp.release.value = 0.2
    salida = ctx.createGain()
    salida.gain.value = volumen
    salida.connect(comp)
    comp.connect(ctx.destination)
  }
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

export function ponerVolumen(v) {
  volumen = v
  if (salida) salida.gain.setTargetAtTime(v, ctx.currentTime, 0.02)
}

const hz = (m) => 440 * Math.pow(2, (m - 69) / 12)

/**
 * Programa una nota. `cuando` y `dur` van en segundos (cuando, desde ahora).
 * `timbre`: 'piano' (decae, por defecto) u 'organo' (se sostiene: mejor para
 * comparar acordes largos).
 */
export function tocarNota(m, cuando = 0, dur = 0.8, { vol = 0.3, timbre = 'piano' } = {}) {
  const c = contexto()
  const t0 = c.currentTime + Math.max(0, cuando) + 0.03
  const f = hz(m)
  // Las notas graves pesan más: se atenúan un poco, y las agudas se abren menos.
  const peso = Math.min(1.25, Math.max(0.55, 1.15 - (m - 48) / 90))
  const g = c.createGain()
  const filtro = c.createBiquadFilter()
  filtro.type = 'lowpass'
  filtro.Q.value = 0.6
  const pico = vol * peso
  const fin = t0 + dur
  if (timbre === 'organo') {
    g.gain.setValueAtTime(0, t0)
    g.gain.linearRampToValueAtTime(pico * 0.8, t0 + 0.03)
    g.gain.setValueAtTime(pico * 0.8, fin - 0.04)
    g.gain.linearRampToValueAtTime(0, fin + 0.06)
    filtro.frequency.setValueAtTime(Math.min(9000, f * 5), t0)
  } else {
    g.gain.setValueAtTime(0, t0)
    g.gain.linearRampToValueAtTime(pico, t0 + 0.006)
    g.gain.exponentialRampToValueAtTime(Math.max(0.0001, pico * 0.42), t0 + 0.28)
    g.gain.exponentialRampToValueAtTime(Math.max(0.0001, pico * 0.16), t0 + Math.max(0.5, dur))
    g.gain.setValueAtTime(Math.max(0.0001, pico * (dur < 0.5 ? 0.42 : 0.16)), fin)
    g.gain.exponentialRampToValueAtTime(0.0001, fin + 0.22)
    filtro.frequency.setValueAtTime(Math.min(11000, f * 7), t0)
    filtro.frequency.exponentialRampToValueAtTime(Math.min(6000, Math.max(500, f * 2.2)), t0 + 0.45)
  }
  const parciales = timbre === 'organo'
    ? [['sine', 1, 0.7], ['sine', 2, 0.35], ['triangle', 3, 0.12], ['sine', 4, 0.08]]
    : [['triangle', 1, 0.9], ['sine', 2, 0.22], ['sine', 3, 0.07], ['sine', 1.003, 0.18]]
  const nodos = []
  for (const [tipo, mult, nivel] of parciales) {
    const o = c.createOscillator()
    o.type = tipo
    o.frequency.value = f * mult
    const gp = c.createGain()
    gp.gain.value = nivel
    o.connect(gp)
    gp.connect(filtro)
    o.start(t0)
    o.stop(fin + 0.35)
    nodos.push(o)
  }
  filtro.connect(g)
  g.connect(salida)
  const voz = { g, nodos }
  vivos.add(voz)
  nodos[0].onended = () => { vivos.delete(voz); try { g.disconnect() } catch { /* ya estaba */ } }
  return voz
}

/** Golpe de metrónomo. */
export function clic(cuando = 0, acento = false, vol = 0.22) {
  const c = contexto()
  const t0 = c.currentTime + Math.max(0, cuando) + 0.03
  const o = c.createOscillator()
  const g = c.createGain()
  o.type = 'square'
  o.frequency.value = acento ? 1500 : 1000
  g.gain.setValueAtTime(vol, t0)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.05)
  o.connect(g)
  g.connect(salida)
  o.start(t0)
  o.stop(t0 + 0.07)
  const voz = { g, nodos: [o] }
  vivos.add(voz)
  o.onended = () => vivos.delete(voz)
}

/** Calla todo lo que suena y lo que estaba programado. */
export function callar() {
  for (const r of relojes) r.cancelar()
  relojes.clear()
  if (!ctx) return
  const t = ctx.currentTime
  for (const v of vivos) {
    try {
      v.g.gain.cancelScheduledValues(t)
      v.g.gain.setTargetAtTime(0, t, 0.015)
      for (const o of v.nodos) o.stop(t + 0.08)
    } catch { /* la nota ya había terminado */ }
  }
  vivos.clear()
}

/**
 * Toca una lista de eventos { t, notas: [midi], dur } (segundos) y avisa de
 * cada uno a la vez que suena, para mover el cursor de la partitura.
 * Devuelve { parar() }. Solo suena una cosa a la vez: empezar otra calla la anterior.
 */
export function tocar(eventos, { timbre = 'piano', vol = 0.28, alSonar = null, alTerminar = null } = {}) {
  callar()
  const c = contexto()
  const inicio = c.currentTime
  // Cada nota puede traer su propia duración ({ m, dur }) o usar la del evento.
  const durDe = (ev, n) => (typeof n === 'number' ? ev.dur : n.dur)
  for (const ev of eventos) for (const n of ev.notas ?? []) tocarNota(typeof n === 'number' ? n : n.m, ev.t, durDe(ev, n), { vol: ev.vol ?? vol, timbre })
  let siguiente = 0
  let marco = 0
  let activo = true
  const total = eventos.reduce((mx, ev) => Math.max(mx, ev.t + Math.max(ev.dur ?? 0, ...(ev.notas ?? []).map((n) => (typeof n === 'number' ? 0 : n.dur)))), 0)
  const paso = () => {
    if (!activo) return
    const ahora = c.currentTime - inicio - 0.03
    while (siguiente < eventos.length && eventos[siguiente].t <= ahora) {
      if (alSonar) alSonar(eventos[siguiente], siguiente)
      siguiente++
    }
    if (ahora >= total) { terminar(true); return }
    marco = requestAnimationFrame(paso)
  }
  const terminar = (natural) => {
    if (!activo) return
    activo = false
    cancelAnimationFrame(marco)
    relojes.delete(reloj)
    if (alTerminar) alTerminar(natural)
  }
  const reloj = { cancelar: () => terminar(false) }
  relojes.add(reloj)
  marco = requestAnimationFrame(paso)
  return { parar: () => { callar() } }
}

// ------------------------------------------------- Atajos para los ejercicios

/** Un acorde de golpe (o arpegiado). `notas` en MIDI. */
export function tocarAcorde(notas, { dur = 1.6, arpegio = 0, timbre = 'piano', vol = 0.26 } = {}) {
  return tocar(arpegio
    ? [...notas.map((m, i) => ({ t: i * arpegio, notas: [m], dur: dur + (notas.length - i) * arpegio }))]
    : [{ t: 0, notas, dur }], { timbre, vol })
}

/** Una melodía: notas MIDI (o null para silencio) con la misma duración. */
export function tocarMelodia(notas, { paso = 0.5, timbre = 'piano', vol = 0.3, alSonar = null, alTerminar = null } = {}) {
  return tocar(notas.map((m, i) => ({ t: i * paso, notas: m === null ? [] : [m], dur: paso * 0.95 })), { timbre, vol, alSonar, alTerminar })
}

/** Una sucesión de acordes (cada uno, una lista MIDI). */
export function tocarProgresion(acordes, { paso = 1.1, timbre = 'piano', vol = 0.24, alSonar = null, alTerminar = null } = {}) {
  return tocar(acordes.map((notas, i) => ({ t: i * paso, notas, dur: paso * (i === acordes.length - 1 ? 1.8 : 0.98) })), { timbre, vol, alSonar, alTerminar })
}
