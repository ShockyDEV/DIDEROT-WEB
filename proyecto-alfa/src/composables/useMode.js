import { ref, watch } from 'vue'

// The two ways of using the web that the project asks for:
//   visitor    someone walking the route, phone in hand: listen first
//   classroom  a teacher or a pupil: the text, the analysis and the activity
// It is one switch for the whole web, kept between visits. A link (or a QR in
// a worksheet) can fix it with ?modo=aula or ?modo=visitante.
const KEY = 'cs-mode'
const VALID = ['visitor', 'classroom']
const FROM_QUERY = { aula: 'classroom', visitante: 'visitor' }

function stored() {
  // Storage can be blocked (private windows, strict settings): the web must
  // work the same without it.
  try {
    const value = localStorage.getItem(KEY)
    return VALID.includes(value) ? value : null
  } catch {
    return null
  }
}

const mode = ref(stored() || 'visitor')

watch(mode, (value) => {
  try { localStorage.setItem(KEY, value) } catch { /* nothing to do */ }
})

export function useMode() {
  const setMode = (value) => { if (VALID.includes(value)) mode.value = value }
  const setFromQuery = (query) => { if (query && FROM_QUERY[query.modo]) mode.value = FROM_QUERY[query.modo] }
  return { mode, setMode, setFromQuery }
}
