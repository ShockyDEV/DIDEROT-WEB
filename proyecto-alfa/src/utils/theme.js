import { ref } from 'vue'

// Light or dark. This web is a part of the DIDEROT site and shares its
// choice: the same key of the browser's storage, so that whoever reads the
// group's site at night finds this one at night too, and the other way round.
// The page is already painted in the right theme when this runs: a line in
// index.html sets it before anything is drawn.
const KEY = 'diderot-theme'

const current = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
const theme = ref(current())

export function useTheme() {
  function toggle() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme.value
    // Storage can be blocked (private windows): the page still changes.
    try { localStorage.setItem(KEY, theme.value) } catch { /* nothing to do */ }
  }
  return { theme, toggle }
}
