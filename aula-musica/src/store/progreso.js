// Lo que cada persona ha hecho se guarda solo en su navegador: no hay
// registro ni servidor, y nada sale del dispositivo.
import { reactive, watch } from 'vue'

const CLAVE = 'aula-musica:v1'
const vacio = () => ({
  lecciones: {},     // id → { vista, hecha, practica: { gen: mejor % } }
  ejercicios: {},    // id de generador → { rondas, mejor, ultima, aciertos, preguntas }
  analisis: {},      // id de pieza → { mejor, fecha, intentos }
  ...(__DIAGNOSTICO__ ? { diagnostico: null } : {}), // { primero, ultimo }; apagado en vite.config.mjs
  historia: {},      // id de época → { test: mejor % }
  racha: { dias: 0, ultimo: '' },
  ajustes: { timbre: 'piano' },
})

function leer() {
  try {
    const crudo = localStorage.getItem(CLAVE)
    return crudo ? { ...vacio(), ...JSON.parse(crudo) } : vacio()
  } catch { return vacio() }
}

export const progreso = reactive(leer())

let aviso = 0
watch(progreso, () => {
  clearTimeout(aviso)
  aviso = setTimeout(() => { try { localStorage.setItem(CLAVE, JSON.stringify(progreso)) } catch { /* almacenamiento bloqueado */ } }, 150)
}, { deep: true })

const hoy = () => new Date().toISOString().slice(0, 10)

/** Cada día con actividad alarga la racha; un día en blanco la reinicia. */
function tocarRacha() {
  const h = hoy()
  if (progreso.racha.ultimo === h) return
  const ayer = new Date(Date.now() - 86400000).toISOString().slice(0, 10)
  progreso.racha.dias = progreso.racha.ultimo === ayer ? progreso.racha.dias + 1 : 1
  progreso.racha.ultimo = h
}

export function marcarLeccionVista(id) {
  progreso.lecciones[id] ??= { vista: hoy(), hecha: false, practica: {} }
}

export function marcarLeccionHecha(id, hecha = true) {
  marcarLeccionVista(id)
  progreso.lecciones[id].hecha = hecha
  if (hecha) tocarRacha()
}

export function anotarRonda(gen, aciertos, preguntas, leccion = null) {
  const pct = Math.round((aciertos / preguntas) * 100)
  const e = (progreso.ejercicios[gen] ??= { rondas: 0, mejor: 0, ultima: '', aciertos: 0, preguntas: 0 })
  e.rondas++
  e.mejor = Math.max(e.mejor, pct)
  e.ultima = hoy()
  e.aciertos += aciertos
  e.preguntas += preguntas
  if (leccion) {
    marcarLeccionVista(leccion)
    const p = progreso.lecciones[leccion].practica
    p[gen] = Math.max(p[gen] ?? 0, pct)
  }
  tocarRacha()
  return pct
}

export function anotarAnalisis(id, pct) {
  const a = (progreso.analisis[id] ??= { mejor: 0, fecha: '', intentos: 0 })
  a.intentos++
  a.mejor = Math.max(a.mejor, pct)
  a.fecha = hoy()
  tocarRacha()
}

export function anotarHistoria(id, pct) {
  const a = (progreso.historia[id] ??= { test: 0 })
  a.test = Math.max(a.test, pct)
  tocarRacha()
}

export function borrarTodo() {
  Object.assign(progreso, vacio())
}

export const leccionHecha = (id) => !!progreso.lecciones[id]?.hecha
