<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { mdiClose, mdiMenu, mdiWeatherNight, mdiWhiteBalanceSunny } from '@mdi/js'
import AppIcon from './AppIcon.vue'
import BrandMark from './BrandMark.vue'
import ModeSwitch from './ModeSwitch.vue'
import WaveRule from './WaveRule.vue'
import { SECTIONS, sectionOf } from '@/utils/sections'
import { useTheme } from '@/utils/theme'

const route = useRoute()
const open = ref(false)
const section = computed(() => sectionOf(route))
const { theme, toggle: toggleTheme } = useTheme()
const themeLabel = computed(() => (theme.value === 'dark' ? 'Cambiar al tema claro' : 'Cambiar al tema oscuro'))

const items = [
  { key: 'map', label: 'Mapa', to: { name: 'map' } },
  { key: 'songbook', label: 'Cancionero', to: { name: 'songbook' } },
  { key: 'route', label: 'Ruta', to: { name: 'route' } },
  { key: 'classroom', label: 'Aula', to: { name: 'classroom' } },
  { key: 'project', label: 'El proyecto', to: { name: 'project' } },
].map((item, i) => ({ ...item, color: SECTIONS[item.key].text, seed: i + 2 }))

watch(() => route.fullPath, () => { open.value = false })
</script>

<template>
  <header class="header">
    <div class="header__bar">
      <router-link :to="{ name: 'home' }" class="brand" aria-label="Cartografía sonora, inicio">
        <BrandMark :size="30" />
        <span class="brand__name">Cartografía <em>sonora</em></span>
      </router-link>

      <nav class="nav" aria-label="Principal">
        <router-link v-for="item in items" :key="item.key" :to="item.to" class="nav__link cs-hover" :class="{ 'is-active': section === item.key }" :style="{ '--c': item.color }">
          <span class="nav__label"><i class="nav__ring" aria-hidden="true"></i>{{ item.label }}</span>
          <WaveRule mode="hover" :width="item.label.length * 8 + 22" :height="9" :seed="item.seed" color="var(--c)" />
        </router-link>
      </nav>

      <div class="header__actions">
        <ModeSwitch class="header__mode" />
        <button type="button" class="icon-button header__theme" :aria-label="themeLabel" :title="themeLabel" @click="toggleTheme">
          <AppIcon :path="theme === 'dark' ? mdiWhiteBalanceSunny : mdiWeatherNight" :size="20" />
        </button>
        <button type="button" class="icon-button menu-toggle" :aria-expanded="String(open)" aria-controls="mobile-menu" @click="open = !open">
          <AppIcon :path="open ? mdiClose : mdiMenu" :size="24" />
          <span class="cs-sr">Menú</span>
        </button>
      </div>
    </div>

    <div v-show="open" id="mobile-menu" class="mobile">
      <router-link v-for="item in items" :key="item.key" :to="item.to" class="mobile__link" :class="{ 'is-active': section === item.key }" :style="{ '--c': item.color }">
        <i class="nav__ring" aria-hidden="true"></i>{{ item.label }}
      </router-link>
      <div class="mobile__mode"><span class="cs-label">Modo</span><ModeSwitch /></div>
      <button type="button" class="mobile__theme" @click="toggleTheme">
        <AppIcon :path="theme === 'dark' ? mdiWhiteBalanceSunny : mdiWeatherNight" :size="20" />{{ themeLabel }}
      </button>
    </div>
  </header>
</template>

<style scoped>
.header { position: sticky; top: 0; z-index: 100; background: color-mix(in srgb, var(--paper) 92%, transparent); backdrop-filter: blur(10px); border-bottom: 1px solid var(--line); }
.header__bar { display: flex; align-items: center; gap: 16px 32px; padding: 10px var(--gutter); min-height: 64px; }
.brand { display: flex; align-items: center; gap: 10px; color: var(--ink); text-decoration: none; }
.brand__name { font-family: var(--display); font-size: 23px; font-weight: 600; letter-spacing: -0.02em; line-height: 1; white-space: nowrap; }
.brand__name em { font-weight: 400; }
.brand :deep(.cs-brandmark) { transition: transform 0.35s var(--spring); }
.brand:hover :deep(.cs-brandmark) { transform: rotate(-14deg) scale(1.06); }

.nav { display: flex; align-items: flex-start; gap: 28px; padding-top: 9px; }
.nav__link { display: flex; flex-direction: column; gap: 3px; color: var(--ink); font-size: 15.5px; font-weight: 500; text-decoration: none; }
.nav__label { display: flex; align-items: center; gap: 8px; white-space: nowrap; }
/* an empty ring that fills when its section is the one open: a place on the map, visited */
.nav__ring { display: inline-block; flex-shrink: 0; width: 10px; height: 10px; border: 2px solid var(--c); border-radius: 50%; transition: background-color 0.25s var(--ease), box-shadow 0.25s var(--ease); }
.nav__link:hover .nav__ring, .is-active .nav__ring { background: var(--c); }
.is-active .nav__ring { box-shadow: 0 0 0 3px color-mix(in srgb, var(--c) 22%, transparent); }
.nav__link.is-active { font-weight: 700; }

.header__actions { margin-left: auto; display: flex; align-items: center; gap: 10px; }
.icon-button { display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; border: none; border-radius: var(--radius); background: transparent; color: var(--ink); cursor: pointer; transition: background-color 0.2s var(--ease); }
.icon-button:hover { background: var(--soft); }
.menu-toggle { display: none; }
.mobile { display: flex; flex-direction: column; gap: 2px; padding: 8px var(--gutter) 20px; border-top: 1px solid var(--line); }
.mobile__link { display: flex; align-items: center; gap: 12px; padding: 13px 4px; color: var(--ink); font: 600 18px var(--sans); text-decoration: none; }
.mobile__mode { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 10px; padding-top: 16px; border-top: 1px solid var(--line); color: var(--muted); }
.mobile__theme { display: flex; align-items: center; gap: 10px; margin-top: 12px; padding: 10px 0; border: none; background: none; color: var(--ink); font: 500 16px var(--sans); cursor: pointer; }

@media (max-width: 1040px) {
  .nav, .header__mode, .header__theme { display: none; }
  .menu-toggle { display: inline-flex; }
}
@media (min-width: 1041px) {
  .mobile { display: none !important; }
}
</style>
