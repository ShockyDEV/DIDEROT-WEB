import { createRouter, createWebHashHistory } from 'vue-router'

// Addresses are in Spanish because people will read them: on a sign, under a
// QR, in a worksheet. /lugar/<id> is what the QR of a listening point opens,
// so the ids of the places must not change once the signs are printed.
// The same goes for /aula/<id> once a situation is handed out to schools.
const routes = [
  { path: '/', name: 'home', component: () => import('@/views/HomeView.vue'), meta: { section: 'home' } },
  { path: '/mapa', name: 'map', component: () => import('@/views/MapView.vue'), meta: { section: 'map', title: 'Mapa', bare: true } },
  { path: '/cancionero', name: 'songbook', component: () => import('@/views/SongbookView.vue'), meta: { section: 'songbook', title: 'Cancionero' } },
  { path: '/pieza/:code', name: 'piece', component: () => import('@/views/PieceView.vue'), meta: { section: 'songbook' } },
  { path: '/ruta', name: 'route', component: () => import('@/views/RouteView.vue'), meta: { section: 'route', title: 'Ruta' } },
  { path: '/lugar/:id', name: 'place', component: () => import('@/views/PlaceView.vue'), meta: { section: 'route' } },
  // the piece on the classroom screen: big, with its lyrics and its map
  { path: '/pieza/:code/clase', name: 'piece-class', component: () => import('@/views/PieceClassView.vue'), meta: { section: 'classroom', bare: true } },
  { path: '/aula', name: 'classroom', component: () => import('@/views/ClassroomView.vue'), meta: { section: 'classroom', title: 'Aula' } },
  // a learning situation has two faces: what the class does, and the whole of it for the teacher
  { path: '/aula/:id', name: 'situation', component: () => import('@/views/SituationView.vue'), meta: { section: 'classroom' } },
  { path: '/aula/:id/profesorado', name: 'situation-teacher', component: () => import('@/views/SituationTeacherView.vue'), meta: { section: 'classroom' } },
  { path: '/proyecto', name: 'project', component: () => import('@/views/ProjectView.vue'), meta: { section: 'project', title: 'El proyecto' } },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  routes,
  history: createWebHashHistory(),
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    // a link to a part of a page (#/proyecto#calendario), clear of the header
    if (to.hash) return { el: to.hash, top: 96, behavior: 'smooth' }
    // the map keeps its own state in the query: do not jump on every click
    if (to.name === from.name && to.name === 'map') return false
    // nor the classroom view of a piece, which keeps its panel there
    if (to.name === from.name && to.name === 'piece-class' && to.params.code === from.params.code) return false
    // a new page starts at its top at once: gliding up from where the last
    // one was left (html scrolls smoothly) would show it from the bottom
    return { top: 0, behavior: 'instant' }
  },
})

// Pages with a title of their own (a piece, a place, a situation) set it
// later. A change of ?query or #part inside the same page must not undo it.
router.afterEach((to, from) => {
  if (to.meta.title) document.title = `${to.meta.title} · Cartografía sonora`
  else if (to.path !== from.path) document.title = 'Cartografía sonora'
})

export default router
