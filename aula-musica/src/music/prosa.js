// En los textos de las lecciones un cifrado se escribe entre llaves, {V65/V},
// y aquí se convierte en el mismo cifrado compuesto que se ve bajo las
// partituras, pero dentro de la línea de texto.
import { partesCifrado, textoCifrado } from './chords.js'

export function cifradoEnLinea(sym) {
  let p
  try { p = partesCifrado(sym) } catch { return sym }
  const pila = p.cifras.length > 1
    ? `<span class="ci__pila">${p.cifras.map((c) => `<span>${c}</span>`).join('')}</span>`
    : p.cifras.length ? `<sup>${p.cifras[0]}</sup>` : ''
  return `<span class="ci" title="${textoCifrado(sym)}">${p.pre ?? ''}${p.num}${p.signo ? `<sup>${p.signo}</sup>` : ''}${pila}${p.destino ? '/' + p.destino : ''}</span>`
}

/** Sustituye cada {cifrado} del texto. Lo que no sea un cifrado se deja como está. */
export const prosa = (html) => (html ?? '').replace(/\{([^{}\s]+)\}/g, (todo, sym) => cifradoEnLinea(sym))
