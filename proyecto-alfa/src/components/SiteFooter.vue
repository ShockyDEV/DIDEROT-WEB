<script setup>
import BrandMark from './BrandMark.vue'
import ContourField from './ContourField.vue'
import ModeSwitch from './ModeSwitch.vue'
import { HOST } from '@/utils/host'

const hills = [
  { cx: 760, cy: 190, rings: 15, r0: 14, step: 21, seed: 41, wobble: 0.24 },
  { cx: 330, cy: 60, rings: 9, r0: 18, step: 24, seed: 9, wobble: 0.2, squash: 0.75 },
]
</script>

<template>
  <footer class="footer">
    <div class="footer__relief" aria-hidden="true"><ContourField :hills="hills" :width="1000" :height="360" /></div>
    <div class="footer__inner">
      <div class="footer__top">
        <div class="footer__brand">
          <BrandMark :size="44" />
          <p class="cs-display footer__name">Cartografía <em>sonora</em></p>
          <p class="footer__claim">La música de tradición oral de la provincia de Salamanca, documentada y situada en su territorio.</p>
        </div>
        <nav class="footer__links" aria-label="Pie de página">
          <div>
            <h2 class="cs-label">Escuchar</h2>
            <router-link :to="{ name: 'map' }">Mapa</router-link>
            <router-link :to="{ name: 'songbook' }">Cancionero</router-link>
            <router-link :to="{ name: 'route' }">Ruta piloto</router-link>
          </div>
          <div>
            <h2 class="cs-label">Enseñar</h2>
            <router-link :to="{ name: 'classroom' }">Situaciones de aprendizaje</router-link>
            <router-link :to="{ name: 'project', hash: '#modelo' }">Cómo se sitúa una pieza</router-link>
          </div>
          <div>
            <h2 class="cs-label">Proyecto</h2>
            <router-link :to="{ name: 'project' }">Qué es</router-link>
            <router-link :to="{ name: 'project', hash: '#calendario' }">Calendario</router-link>
            <a :href="HOST.url">Web del grupo {{ HOST.name }}</a>
          </div>
        </nav>
      </div>

      <div class="footer__mode">
        <span class="cs-label">Estás usando la web en modo</span>
        <ModeSwitch on-deep />
      </div>

      <div class="footer__bottom">
        <p>Un proyecto del grupo <a :href="HOST.url" class="cs-link"><strong>DIDEROT</strong></a>, de la Universidad de Salamanca. Los logotipos del grupo y de la financiación se añadirán aquí.</p>
        <p class="cs-label">Provincia de Salamanca, 2027</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer { position: relative; margin-top: auto; overflow: hidden; background: var(--deep); color: var(--on-deep); }
.footer__relief { position: absolute; inset: 0; color: var(--on-deep); opacity: 0.1; }
.footer__inner { position: relative; display: flex; flex-direction: column; gap: 40px; padding: 64px var(--gutter) 32px; }
.footer__top { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 40px 56px; }
.footer__brand { display: flex; flex-direction: column; gap: 14px; max-width: 26em; }
.footer__name { font-size: clamp(38px, 4.4vw, 60px); }
.footer__claim { color: var(--on-deep-muted); font-size: 17px; }
.footer__links { display: flex; flex-wrap: wrap; gap: 32px 64px; }
.footer__links div { display: flex; flex-direction: column; gap: 10px; }
.footer__links h2 { margin-bottom: 4px; color: var(--on-deep-muted); }
.footer__links a { color: var(--on-deep); font-size: 16px; text-decoration: none; }
.footer__links a:hover { text-decoration: underline; text-underline-offset: 4px; }
.footer__mode { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 18px; padding-top: 28px; border-top: 1px solid var(--deep-line); color: var(--on-deep-muted); }
.footer__bottom { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 12px 32px; padding-top: 24px; border-top: 1px solid var(--deep-line); color: var(--on-deep-muted); font-size: 14px; }
.footer__bottom p:first-child { max-width: 60ch; }
.footer__bottom strong { color: var(--on-deep); font-weight: 600; }
</style>
