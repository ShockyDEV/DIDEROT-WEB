<script setup>
import { mdiSchoolOutline, mdiWalk } from '@mdi/js'
import AppIcon from './AppIcon.vue'
import { useMode } from '@/composables/useMode'

// The switch between the two ways of using the web (composables/useMode.js).
// Two words and a line under the one that is on: it reads as what it is, a
// choice between two, with no box around it.
defineProps({ onDeep: { type: Boolean, default: false } })

const { mode, setMode } = useMode()
const options = [
  { key: 'visitor', label: 'Visitante', icon: mdiWalk },
  { key: 'classroom', label: 'Aula', icon: mdiSchoolOutline },
]

// Left and right move between the two, as in any group of radio buttons
function onKey(event) {
  if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return
  event.preventDefault()
  setMode(mode.value === 'visitor' ? 'classroom' : 'visitor')
  event.currentTarget.querySelector('[aria-checked="true"]')?.focus()
}
</script>

<template>
  <div class="mode" :class="{ 'mode--deep': onDeep }" role="radiogroup" aria-label="Modo de uso" @keydown="onKey">
    <template v-for="(option, i) in options" :key="option.key">
      <span v-if="i" class="mode__or" aria-hidden="true">/</span>
      <button type="button" role="radio" class="mode__option" :class="`mode__option--${option.key}`" :aria-checked="String(mode === option.key)" :tabindex="mode === option.key ? 0 : -1" @click="setMode(option.key)">
        <AppIcon :path="option.icon" :size="17" />{{ option.label }}
      </button>
    </template>
  </div>
</template>

<style scoped>
.mode { display: inline-flex; align-items: center; gap: 10px; }
.mode__or { color: var(--line); }
.mode__option { display: inline-flex; align-items: center; gap: 6px; padding: 7px 1px 5px; border: none; border-bottom: 2px solid transparent; background: none; color: var(--muted); font: 500 15px var(--sans); white-space: nowrap; cursor: pointer; transition: color 0.2s var(--ease), border-color 0.2s var(--ease); }
.mode__option:hover { color: var(--ink); }
.mode__option[aria-checked='true'] { border-bottom-color: var(--ink); color: var(--ink); font-weight: 700; }
/* the classroom mode has the colour of its section */
.mode__option--classroom[aria-checked='true'] { border-bottom-color: var(--heather); }
.mode--deep .mode__or { color: var(--deep-line); }
.mode--deep .mode__option { color: var(--on-deep-muted); }
.mode--deep .mode__option:hover, .mode--deep .mode__option[aria-checked='true'] { color: var(--on-deep); }
.mode--deep .mode__option[aria-checked='true'] { border-bottom-color: var(--on-deep); }
</style>
