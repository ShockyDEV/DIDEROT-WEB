import { createRouter, createWebHashHistory } from 'vue-router'
import { SITIO } from './config.js'

// Navegación con «#»: la web funciona en cualquier carpeta de cualquier
// servidor sin que haya que configurar nada en él.
const rutas = [
  { path: '/', name: 'inicio', component: () => import('./views/InicioView.vue'), meta: { titulo: '' } },
  { path: '/itinerario', name: 'itinerario', component: () => import('./views/ItinerarioView.vue'), meta: { titulo: 'Itinerario' } },
  { path: '/leccion/:id', name: 'leccion', component: () => import('./views/LeccionView.vue'), props: true, meta: { titulo: 'Lección' } },
  { path: '/practica', name: 'practica', component: () => import('./views/PracticaView.vue'), meta: { titulo: 'Práctica' } },
  { path: '/practica/:id/:nivel?', name: 'ejercicio', component: () => import('./views/EjercicioView.vue'), props: true, meta: { titulo: 'Práctica' } },
  { path: '/analisis', name: 'analisis', component: () => import('./views/AnalisisView.vue'), meta: { titulo: 'Análisis' } },
  { path: '/analisis/:id', name: 'pieza', component: () => import('./views/PiezaView.vue'), props: true, meta: { titulo: 'Análisis' } },
  { path: '/historia', name: 'historia', component: () => import('./views/HistoriaView.vue'), meta: { titulo: 'Historia de la música' } },
  { path: '/historia/:id', name: 'epoca', component: () => import('./views/EpocaView.vue'), props: true, meta: { titulo: 'Historia de la música' } },
  ...(__DIAGNOSTICO__ ? [{ path: '/diagnostico', name: 'diagnostico', component: () => import('./views/DiagnosticoView.vue'), meta: { titulo: 'Diagnóstico' } }] : []),
  { path: '/cuaderno', name: 'cuaderno', component: () => import('./views/CuadernoView.vue'), meta: { titulo: 'Cuaderno de ejercicios' } },
  { path: '/progreso', name: 'progreso', component: () => import('./views/ProgresoView.vue'), meta: { titulo: 'Mi progreso' } },
  { path: '/glosario', name: 'glosario', component: () => import('./views/GlosarioView.vue'), meta: { titulo: 'Glosario' } },
  { path: '/acerca', name: 'acerca', component: () => import('./views/AcercaView.vue'), meta: { titulo: 'Acerca de esta web' } },
  { path: '/:resto(.*)*', name: 'perdido', component: () => import('./views/PerdidoView.vue'), meta: { titulo: 'Página no encontrada' } },
]

export const router = createRouter({
  history: createWebHashHistory(),
  routes: rutas,
  scrollBehavior(a, de, guardada) {
    if (guardada) return guardada
    if (a.path === de.path) return undefined
    return { top: 0 }
  },
})

/** Las vistas llaman a esto cuando conocen su título concreto (una lección, una pieza). */
export function ponerTitulo(texto) {
  document.title = texto ? `${texto} | ${SITIO.nombre}` : `${SITIO.nombre} | DIDEROT`
}
router.afterEach((a) => ponerTitulo(a.meta.titulo))
