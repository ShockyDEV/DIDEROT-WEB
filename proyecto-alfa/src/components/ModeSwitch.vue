<script setup>
import { mdiSchoolOutline, mdiWalk } from '@mdi/js'
import AppIcon from './AppIcon.vue'
import { useMode } from '@/composables/useMode'

// The switch between the two ways of using the web (composables/useMode.js)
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
  <div class="mode" :class="{ 'mode--deep': onDeep, 'is-classroom': mode === 'classroom' }" role="radiogroup" aria-label="Modo de uso" @keydown="onKey">
    <span class="mode__thumb" aria-hidden="true"></span>
    <button v-for="option in options" :key="option.key" type="button" role="radio" class="mode__option" :aria-checked="String(mode === option.key)" :tabindex="mode === option.key ? 0 : -1" @click="setMode(option.key)">
      <AppIcon :path="option.icon" :size="17" />{{ option.label }}
    </button>
  </div>
</template>

<style scoped>
.mode { position: relative; display: inline-grid; grid-template-columns: 1fr 1fr; padding: 4px; border: 1px solid var(--line); border-radius: 999px; background: var(--surface); }
.mode__thumb { position: absolute; top: 4px; bottom: 4px; left: 4px; width: calc(50% - 4px); border-radius: 999px; background: var(--ink); transition: transform 0.35s var(--spring), background-color 0.35s var(--ease); }
.is-classroom .mode__thumb { transform: translateX(100%); background: var(--heather); }
.mode__option { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 7px; padding: 8px 15px; border: none; border-radius: 999px; background: none; color: var(--muted); font: 600 14px var(--sans); white-space: nowrap; cursor: pointer; transition: color 0.25s var(--ease); }
.mode__option[aria-checked='true'] { color: var(--paper); }
.mode--deep { border-color: var(--deep-line); background: transparent; }
.mode--deep .mode__thumb { background: var(--on-deep); }
.mode--deep.is-classroom .mode__thumb { background: var(--on-deep); }
.mode--deep .mode__option { color: var(--on-deep-muted); }
.mode--deep .mode__option[aria-checked='true'] { color: var(--deep); }
</style>
