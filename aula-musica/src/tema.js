import { ref } from 'vue'

// Claro u oscuro. Comparte la preferencia con la web del grupo DIDEROT (la
// misma clave del navegador), para que quien la lee de noche encuentre esta
// también de noche. Una línea de index.html lo aplica antes de pintar nada.
const CLAVE = 'diderot-theme'
const actual = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
export const tema = ref(actual())

export function alternarTema() {
  tema.value = tema.value === 'dark' ? 'light' : 'dark'
  if (tema.value === 'dark') document.documentElement.dataset.theme = 'dark'
  else delete document.documentElement.dataset.theme
  try { localStorage.setItem(CLAVE, tema.value) } catch { /* almacenamiento bloqueado */ }
}
