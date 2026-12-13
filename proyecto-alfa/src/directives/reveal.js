// v-reveal: the element fades and slides in when it scrolls into view (the
// same directive DigiFolk uses).
//   v-reveal          slides up
//   v-reveal="120"    waits 120 ms (to stagger a row of cards)
//   v-reveal.left     slides in from the left
//   v-reveal.scale    grows slightly
// Nothing is hidden when there is no IntersectionObserver or the visitor
// asked for reduced motion.
const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

let observer = null

function getObserver() {
  if (!observer && typeof IntersectionObserver !== 'undefined') {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px' },
    )
  }
  return observer
}

export default {
  mounted(el, binding) {
    const obs = getObserver()
    if (!obs || reducedMotion()) return
    el.classList.add('cs-reveal')
    if (binding.modifiers.left) el.classList.add('cs-reveal--left')
    if (binding.modifiers.scale) el.classList.add('cs-reveal--scale')
    if (binding.value) el.style.setProperty('--d', `${Number(binding.value)}ms`)
    obs.observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}
