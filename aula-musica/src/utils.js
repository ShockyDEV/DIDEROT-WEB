// Utilidades pequeñas que usan los ejercicios.
export const azar = (n) => Math.floor(Math.random() * n)
export const elegir = (lista) => lista[azar(lista.length)]
export function barajar(lista) {
  const a = [...lista]
  for (let i = a.length - 1; i > 0; i--) { const j = azar(i + 1); [a[i], a[j]] = [a[j], a[i]] }
  return a
}
/** `n` elementos distintos de la lista, al azar. */
export const muestra = (lista, n) => barajar(lista).slice(0, n)
/** La respuesta buena más distractores, barajados y sin repetir. */
export function conDistractores(buena, candidatos, n = 4, clave = (x) => x) {
  const vistos = new Set([clave(buena)])
  const otros = []
  for (const c of barajar(candidatos)) {
    if (vistos.has(clave(c))) continue
    vistos.add(clave(c))
    otros.push(c)
    if (otros.length >= n - 1) break
  }
  return barajar([buena, ...otros])
}
export const capital = (s) => s.charAt(0).toUpperCase() + s.slice(1)
