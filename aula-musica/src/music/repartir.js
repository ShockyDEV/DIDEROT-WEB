// Reparte los compases de una partitura ABC en líneas de `n` compases, con una
// o varias voces. Se hace aquí, y no en el motor de notación, para que todas
// las voces corten en el mismo sitio y la pieza quepa en cualquier pantalla.

/** Separa una línea de música en compases, sin confundir la «|» de las marcas entre comillas. */
export function partirCompases(texto) {
  const out = []
  let actual = '', comillas = false
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i]
    if (c === '"') comillas = !comillas
    if (!comillas && c === '|') {
      let barra = '|'
      while (i + 1 < texto.length && /[|\]:]/.test(texto[i + 1])) barra += texto[++i]
      out.push(actual.trim() + ' ' + barra)
      actual = ''
      continue
    }
    actual += c
  }
  if (actual.trim()) out.push(actual.trim())
  return out.filter((x) => x.trim() && x.trim() !== '|')
}

/** Con `anacrusa`, el compás incompleto del principio no cuenta: la primera línea lleva uno más. */
export function repartir(abc, n, anacrusa = false) {
  if (/^w:/m.test(abc)) return abc // con letra, el corte lo decide quien la escribió
  const lineas = abc.split('\n')
  const iK = lineas.findIndex((l) => /^K:/.test(l))
  if (iK < 0) return abc
  const cabecera = lineas.slice(0, iK + 1)
  const voces = new Map()
  for (const l of lineas.slice(iK + 1)) {
    if (!l.trim()) continue
    if (/^(V:|%%|%)/.test(l)) { cabecera.push(l); continue }
    const m = /^\[V:\s*([^\]\s]+)[^\]]*\](.*)$/.exec(l)
    const voz = m ? m[1] : ''
    if (!voces.has(voz)) voces.set(voz, [])
    voces.get(voz).push(...partirCompases(m ? m[2] : l))
  }
  const total = Math.max(0, ...[...voces.values()].map((v) => v.length))
  // Una última línea de un solo compás queda coja: se reparte con la anterior.
  const cortes = []
  let i = 0
  while (i < total) {
    let k = Math.min(n + (i === 0 && anacrusa ? 1 : 0), total - i)
    if (total - i - k === 1 && k > 2) k -= 1
    cortes.push([i, i + k])
    i += k
  }
  const cuerpo = []
  for (const [a, b] of cortes) for (const [voz, compases] of voces) cuerpo.push((voz ? `[V:${voz}] ` : '') + compases.slice(a, b).join(' '))
  return [...cabecera, ...cuerpo].join('\n')
}
