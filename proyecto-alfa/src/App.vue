<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import HostBar from '@/components/HostBar.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import SiteHeader from '@/components/SiteHeader.vue'
import { useMode } from '@/composables/useMode'
import { SECTIONS, sectionOf } from '@/utils/sections'

const route = useRoute()
const main = ref(null)
const { setFromQuery } = useMode()

// The whole page takes the colour of the section being visited
watch(() => sectionOf(route), (key) => {
  const section = SECTIONS[key]
  const style = document.documentElement.style
  style.setProperty('--section', section.color)
  style.setProperty('--on-section', section.on)
  style.setProperty('--section-text', section.text)
  style.setProperty('--section-tint', section.tint)
}, { immediate: true })

// ?modo=aula in a link (a worksheet, a QR for the classroom) sets the mode
watch(() => route.query.modo, () => setFromQuery(route.query), { immediate: true })

// The addresses of this web live after the #, so a plain link to #main would
// be read as a page. The skip link moves the focus by hand instead.
function skip() {
  main.value?.focus()
  main.value?.scrollIntoView()
}
</script>

<template>
  <a href="#" class="skip cs-screen" @click.prevent="skip">Saltar al contenido</a>
  <HostBar class="cs-screen" />
  <SiteHeader class="cs-screen" />
  <main id="main" ref="main" class="main" tabindex="-1">
    <router-view />
  </main>
  <SiteFooter v-if="!route.meta.bare" class="cs-screen" />
</template>

<style>
#app { display: flex; flex-direction: column; min-height: 100vh; min-height: 100dvh; overflow-x: clip; }
.main { display: flex; flex-direction: column; flex: 1; min-width: 0; outline: none; }
.main > * { min-width: 0; }
.skip { position: absolute; left: 16px; top: -60px; z-index: 200; padding: 10px 16px; border-radius: var(--radius); background: var(--ink); color: var(--paper); font-weight: 700; text-decoration: none; }
.skip:focus { top: 12px; }
</style>
