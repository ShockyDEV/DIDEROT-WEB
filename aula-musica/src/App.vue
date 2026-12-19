<script setup>
import { ref, watch, computed } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import Icono from './components/Icono.vue'
import { SITIO } from './config.js'
import { tema, alternarTema } from './tema.js'
import { progreso } from './store/progreso.js'
import { callar } from './music/audio.js'

const ruta = useRoute()
const menu = ref(false)
const ENLACES = [
  { a: '/itinerario', texto: 'Itinerario', activa: ['itinerario', 'leccion'] },
  { a: '/practica', texto: 'Práctica', activa: ['practica', 'ejercicio'] },
  { a: '/analisis', texto: 'Análisis', activa: ['analisis', 'pieza'] },
  { a: '/historia', texto: 'Historia', activa: ['historia', 'epoca'] },
  ...(__DIAGNOSTICO__ ? [{ a: '/diagnostico', texto: 'Diagnóstico', activa: ['diagnostico'] }] : []),
]
// Al cambiar de página se cierra el menú y se calla lo que estuviera sonando.
watch(() => ruta.fullPath, () => { menu.value = false; callar() })
const racha = computed(() => progreso.racha.dias)
// Las imágenes se piden relativas a donde esté publicada la web.
const base = import.meta.env.BASE_URL
</script>

<template>
  <a class="saltar" href="#contenido" @click.prevent="$refs.contenido.focus()">Saltar al contenido</a>
  <div class="anfitrion no-imprimir">
    <div class="contenedor"><a :href="SITIO.vuelta"><Icono n="atras" />Web del grupo DIDEROT</a></div>
  </div>
  <header class="cabecera no-imprimir">
    <div class="contenedor cabecera__fila">
      <RouterLink to="/" class="marca-sitio" :aria-label="`${SITIO.nombre}, inicio`">
        <svg class="marca-sitio__signo" viewBox="0 0 34 34" aria-hidden="true">
          <path d="M17 3h11a3 3 0 0 1 3 3v11c0 7.7-6.3 14-14 14S3 24.7 3 17 9.3 3 17 3Z" fill="var(--oro)" />
          <path d="M11.5 14.5h11M11.5 18h11M11.5 21.5h11" stroke="#1b1840" stroke-width="1.3" stroke-linecap="round" opacity=".55" />
          <ellipse cx="15.3" cy="19.8" rx="3.1" ry="2.3" transform="rotate(-20 15.3 19.8)" fill="#1b1840" />
          <path d="M18.1 19V9.6" stroke="#1b1840" stroke-width="1.5" stroke-linecap="round" />
        </svg>
        <span class="marca-sitio__nombre">Aula <em>de música</em></span>
      </RouterLink>

      <nav class="navegacion" aria-label="Secciones">
        <RouterLink v-for="e in ENLACES" :key="e.a" :to="e.a" class="navegacion__enlace" :class="{ activa: e.activa.includes(ruta.name) }">{{ e.texto }}</RouterLink>
      </nav>

      <div class="cabecera__lado">
        <RouterLink to="/progreso" class="cabecera__progreso" :class="{ activa: ruta.name === 'progreso' }">
          <span>Mi progreso</span>
          <span v-if="racha > 1" class="cabecera__racha" :title="`${racha} días seguidos`">{{ racha }}</span>
        </RouterLink>
        <button type="button" class="boton-icono" :aria-label="tema === 'dark' ? 'Cambiar al tema claro' : 'Cambiar al tema oscuro'" @click="alternarTema">
          <Icono :n="tema === 'dark' ? 'sol' : 'luna'" />
        </button>
        <button type="button" class="boton-icono cabecera__menu" :aria-expanded="menu" aria-controls="menu-movil" :aria-label="menu ? 'Cerrar el menú' : 'Abrir el menú'" @click="menu = !menu">
          <Icono :n="menu ? 'cerrar' : 'menu'" />
        </button>
      </div>
    </div>
    <nav v-show="menu" id="menu-movil" class="menu-movil" aria-label="Secciones">
      <div class="contenedor">
        <RouterLink v-for="e in ENLACES" :key="e.a" :to="e.a" :class="{ activa: e.activa.includes(ruta.name) }">{{ e.texto }}</RouterLink>
        <RouterLink to="/progreso" :class="{ activa: ruta.name === 'progreso' }">Mi progreso</RouterLink>
        <RouterLink to="/glosario" :class="{ activa: ruta.name === 'glosario' }">Glosario</RouterLink>
      </div>
    </nav>
  </header>

  <main id="contenido" ref="contenido" tabindex="-1">
    <RouterView v-slot="{ Component }">
      <component :is="Component" :key="ruta.path" />
    </RouterView>
  </main>

  <footer class="pie no-imprimir">
    <div class="contenedor pie__fila">
      <div class="pie__identidad">
        <p class="marca-sitio__nombre pie__nombre">Aula <em>de música</em></p>
        <p>{{ SITIO.lema }}, con ejercicios que suenan y se corrigen solos.</p>
        <p class="nota-menor">Sin registro: lo que haces se guarda solo en este dispositivo.</p>
      </div>
      <nav class="pie__enlaces" aria-label="Más páginas">
        <RouterLink to="/itinerario">Itinerario</RouterLink>
        <RouterLink to="/practica">Práctica</RouterLink>
        <RouterLink to="/analisis">Análisis</RouterLink>
        <RouterLink to="/historia">Historia</RouterLink>
        <RouterLink to="/glosario">Glosario</RouterLink>
        <RouterLink to="/cuaderno">Cuaderno imprimible</RouterLink>
        <RouterLink to="/acerca">Créditos y fuentes</RouterLink>
      </nav>
      <a class="pie__grupo" :href="SITIO.webGrupo" rel="noopener">
        <img :src="base + 'img/diderot-logo-white.png'" alt="DIDEROT, grupo de investigación" width="150" height="38" loading="lazy" />
        <span>{{ SITIO.universidad }}</span>
      </a>
    </div>
  </footer>
</template>

<style>
.saltar { position: absolute; left: 1rem; top: -4rem; z-index: 60; padding: 0.6rem 1rem; background: var(--marca); color: var(--sobre-marca); border-radius: var(--radio); transition: top 0.2s; }
.saltar:focus { top: 0.6rem; }

.anfitrion { background: var(--tinte); border-bottom: 1px solid var(--linea); }
.anfitrion a { display: inline-flex; align-items: center; gap: 0.45rem; min-height: 2rem; color: var(--suave); font-size: 0.86rem; font-weight: 500; text-decoration: none; }
.anfitrion a:hover { color: var(--tinta); text-decoration: underline; text-underline-offset: 0.25em; }
.anfitrion svg { transition: transform 0.2s var(--suavizado); }
.anfitrion a:hover svg { transform: translateX(-3px); }

.cabecera { position: sticky; top: 0; z-index: 40; background: color-mix(in srgb, var(--papel) 88%, transparent); backdrop-filter: blur(12px); border-bottom: 1px solid var(--linea); }
.cabecera__fila { display: flex; align-items: center; gap: 1.5rem; min-height: 4.1rem; }
.marca-sitio { display: inline-flex; align-items: center; gap: 0.6rem; text-decoration: none; color: var(--tinta); flex: none; }
.marca-sitio__signo { width: 2.05rem; height: 2.05rem; }
.marca-sitio__nombre { font-family: var(--serif); font-size: 1.55rem; line-height: 1; letter-spacing: -0.01em; white-space: nowrap; }
.marca-sitio__nombre em { font-style: italic; color: var(--acento); }

.navegacion { display: flex; gap: 1.5rem; margin-left: auto; }
.navegacion__enlace { position: relative; padding: 0.45rem 0; color: var(--texto); font-weight: 600; font-size: 0.98rem; text-decoration: none; }
.navegacion__enlace::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: var(--oro); transform: scaleX(0); transform-origin: left; transition: transform 0.25s var(--suavizado); }
.navegacion__enlace:hover::after, .navegacion__enlace.activa::after { transform: scaleX(1); }
.navegacion__enlace.activa { color: var(--tinta); }

.cabecera__lado { display: flex; align-items: center; gap: 0.3rem; }
.cabecera__progreso { display: inline-flex; align-items: center; gap: 0.45rem; margin-right: 0.5rem; padding-left: 1.3rem; border-left: 1px solid var(--linea); color: var(--texto); font-weight: 600; font-size: 0.98rem; text-decoration: none; }
.cabecera__progreso:hover, .cabecera__progreso.activa { color: var(--acento); }
.cabecera__racha { display: inline-grid; place-items: center; min-width: 1.5rem; height: 1.5rem; padding: 0 0.3rem; background: var(--oro); color: #1b1840; border-radius: 9px 2px 9px 9px; font-size: 0.8rem; font-weight: 700; }
.cabecera__menu { display: none; }
.menu-movil { border-top: 1px solid var(--linea); background: var(--papel); padding: 0.4rem 0 0.9rem; }
.menu-movil a { display: block; padding: 0.72rem 0; border-bottom: 1px solid var(--linea); color: var(--tinta); font-weight: 600; text-decoration: none; }
.menu-movil a.activa { color: var(--acento); }

@media (max-width: 940px) {
  .navegacion, .cabecera__progreso { display: none; }
  .cabecera__lado { margin-left: auto; }
  .cabecera__menu { display: inline-grid; }
}
@media (min-width: 941px) { .menu-movil { display: none !important; } }

main { min-height: 62vh; outline: none; }

.pie { margin-top: 5rem; background: #14122e; color: #c9c5e6; }
:root[data-theme='dark'] .pie { background: #0a0918; border-top: 1px solid var(--linea); }
.pie__fila { display: grid; grid-template-columns: 1.5fr 1fr auto; gap: 2.5rem; padding-block: 3rem; align-items: start; }
.pie__identidad p { margin: 0 0 0.5rem; max-width: 26rem; font-size: 0.97rem; }
.pie__identidad .nota-menor { color: #9793b8; }
.pie__identidad .pie__nombre { color: #fff; font-size: 1.55rem; margin-bottom: 0.8rem; }
.pie__nombre em { color: var(--oro); }
.pie__enlaces { display: grid; grid-template-columns: repeat(2, max-content); gap: 0.45rem 2.2rem; font-size: 0.97rem; }
.pie__enlaces a { color: #e7e4f7; text-decoration: none; }
.pie__enlaces a:hover { text-decoration: underline; text-underline-offset: 0.25em; }
.pie__grupo { display: grid; gap: 0.6rem; justify-items: end; color: #9793b8; font-size: 0.88rem; text-decoration: none; }
.pie__grupo img { height: 38px; width: auto; }
@media (max-width: 820px) {
  .pie__fila { grid-template-columns: 1fr; gap: 1.8rem; }
  .pie__grupo { justify-items: start; }
}
</style>
