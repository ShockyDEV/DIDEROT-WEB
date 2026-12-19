// Directiva v-aparece: el elemento entra con suavidad cuando llega a la
// pantalla. Si el navegador pide menos movimiento, el CSS lo deja quieto.
const observador = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver((entradas) => {
  for (const e of entradas) if (e.isIntersecting) { e.target.classList.add('visto'); observador.unobserve(e.target) }
}, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 })

export const aparece = {
  mounted(el, { value }) {
    el.classList.add('aparece')
    if (value) el.style.transitionDelay = `${value}ms`
    if (observador) observador.observe(el)
    else el.classList.add('visto')
  },
  unmounted(el) { observador?.unobserve(el) },
}

/** Avisa una sola vez cuando el elemento se acerca a la pantalla. */
export function alAcercarse(el, hacer) {
  if (typeof IntersectionObserver === 'undefined') { hacer(); return () => {} }
  const o = new IntersectionObserver((entradas) => {
    if (entradas.some((e) => e.isIntersecting)) { o.disconnect(); hacer() }
  }, { rootMargin: '300px 0px' })
  o.observe(el)
  return () => o.disconnect()
}
