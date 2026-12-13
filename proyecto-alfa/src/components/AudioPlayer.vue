<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { mdiPause, mdiPlay } from '@mdi/js'
import AppIcon from './AppIcon.vue'
import { waveform } from '@/utils/contours'

// The recording of a piece. Without a file it stays in place, switched off
// and saying so: the layout of the page does not depend on what is ready.
const props = defineProps({
  src: { type: String, default: null },
  seed: { type: Number, default: 1 },
  large: { type: Boolean, default: false },
})

const audio = ref(null)
const playing = ref(false)
const current = ref(0)
const duration = ref(0)
const bars = computed(() => waveform(56, props.seed))
const progress = computed(() => (duration.value ? current.value / duration.value : 0))

const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

function toggle() {
  if (!audio.value) return
  if (audio.value.paused) audio.value.play().catch(() => {})
  else audio.value.pause()
}
function seek(event) {
  if (!audio.value || !duration.value) return
  const box = event.currentTarget.getBoundingClientRect()
  audio.value.currentTime = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width)) * duration.value
}

watch(() => props.src, () => {
  playing.value = false
  current.value = 0
  duration.value = 0
})
onBeforeUnmount(() => audio.value?.pause())
</script>

<template>
  <div class="player" :class="{ 'is-empty': !src, 'player--large': large }">
    <button type="button" class="player__button" :disabled="!src" :aria-label="playing ? 'Pausar' : 'Escuchar'" @click="toggle">
      <AppIcon :path="playing ? mdiPause : mdiPlay" :size="large ? 34 : 26" />
    </button>
    <div class="player__body">
      <div class="player__wave" aria-hidden="true" @click="seek">
        <i v-for="(h, i) in bars" :key="i" :class="{ 'is-played': (i + 0.5) / bars.length <= progress }" :style="{ height: `${h * 100}%` }"></i>
      </div>
      <div class="cs-data player__meta">
        <template v-if="src"><span>{{ clock(current) }}</span><span>{{ duration ? clock(duration) : '–:––' }}</span></template>
        <span v-else>Grabación pendiente</span>
      </div>
    </div>
    <audio v-if="src" ref="audio" :src="src" preload="metadata" @play="playing = true" @pause="playing = false" @ended="playing = false" @timeupdate="current = $event.target.currentTime" @loadedmetadata="duration = $event.target.duration"></audio>
  </div>
</template>

<style scoped>
.player { display: flex; align-items: center; gap: 16px; padding: 14px 18px 14px 14px; border-radius: var(--radius); background: var(--deep); color: var(--on-deep); }
.player--large { padding: 18px 26px 18px 18px; gap: 20px; }
.player__button { display: flex; align-items: center; justify-content: center; flex-shrink: 0; width: 52px; height: 52px; border: none; border-radius: 50%; background: var(--stone-fill); color: var(--on-fill-dark); cursor: pointer; transition: transform 0.2s var(--spring); }
.player--large .player__button { width: 68px; height: 68px; }
.player__button:not(:disabled):hover { transform: scale(1.07); }
.player__body { display: flex; flex-direction: column; gap: 6px; flex: 1; min-width: 0; }
.player__wave { display: flex; align-items: center; gap: 2px; height: 34px; cursor: pointer; }
.player--large .player__wave { height: 44px; }
.player__wave i { flex: 1; min-width: 2px; border-radius: 2px; background: var(--on-deep-muted); opacity: 0.5; transition: background-color 0.15s, opacity 0.15s; }
.player__wave i.is-played { background: var(--stone-fill); opacity: 1; }
.player__meta { display: flex; justify-content: space-between; color: var(--on-deep-muted); font-size: 13px; }
.is-empty { background: var(--soft); color: var(--muted); }
.is-empty .player__button { background: var(--line); color: var(--muted); cursor: not-allowed; }
.is-empty .player__wave { cursor: default; }
.is-empty .player__wave i { background: var(--muted); opacity: 0.28; }
.is-empty .player__meta { color: var(--muted); }
</style>
