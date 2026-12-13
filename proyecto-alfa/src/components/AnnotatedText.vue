<script setup>
import { computed } from 'vue'
import { getPlace } from '@/data'
import { PLACE_TYPES } from '@/data/vocabulary'

// The lyrics of a piece with their annotations (see data/pieces.js):
//   {place-id|words}   a place name: it links to the place
//   [word|note]        a word that needs explaining: numbered, explained below
// Rivers are set in italics, as the lettering of a map does.
//   pick    a place name does not open its page: it tells the parent which
//           place was chosen (the classroom view shows it on its own map)
//   active  the place that is chosen now
// The size of the lines can be set from outside with --lyrics-size.
const props = defineProps({
  stanzas: { type: Array, required: true },
  notes: { type: Boolean, default: true },
  pick: { type: Boolean, default: false },
  active: { type: String, default: null },
})
defineEmits(['place'])

const TOKEN = /\{([^|}]+)\|([^}]+)\}|\[([^|\]]+)\|([^\]]+)\]/g

const parsed = computed(() => {
  const glosses = []
  const stanzas = props.stanzas.map((lines) => lines.map((line) => {
    const tokens = []
    let last = 0
    for (const match of line.matchAll(TOKEN)) {
      if (match.index > last) tokens.push({ type: 'text', text: line.slice(last, match.index) })
      if (match[1]) tokens.push({ type: 'place', text: match[2], place: getPlace(match[1]) })
      else {
        glosses.push({ word: match[3], note: match[4] })
        tokens.push({ type: 'gloss', text: match[3], n: glosses.length })
      }
      last = match.index + match[0].length
    }
    if (last < line.length) tokens.push({ type: 'text', text: line.slice(last) })
    return tokens
  }))
  return { stanzas, glosses }
})
</script>

<template>
  <div class="lyrics">
    <div class="lyrics__text">
      <p v-for="(lines, s) in parsed.stanzas" :key="s" class="lyrics__stanza">
        <span v-for="(tokens, l) in lines" :key="l" class="lyrics__line">
          <template v-for="(token, t) in tokens" :key="t">
            <button v-if="token.type === 'place' && token.place && pick" type="button" class="lyrics__place" :class="{ 'is-water': token.place.type === 'river', 'is-active': token.place.id === active }" :aria-pressed="String(token.place.id === active)" :title="`${token.place.name} (${PLACE_TYPES[token.place.type].toLowerCase()})`" @click="$emit('place', token.place.id)">{{ token.text }}</button>
            <router-link v-else-if="token.type === 'place' && token.place" :to="{ name: 'place', params: { id: token.place.id } }" class="lyrics__place" :class="{ 'is-water': token.place.type === 'river' }" :title="`${token.place.name} (${PLACE_TYPES[token.place.type].toLowerCase()})`">{{ token.text }}</router-link>
            <span v-else-if="token.type === 'gloss'" class="lyrics__gloss">{{ token.text }}<sup v-if="notes">{{ token.n }}</sup></span>
            <template v-else>{{ token.text }}</template>
          </template>
        </span>
      </p>
    </div>
    <ol v-if="notes && parsed.glosses.length" class="lyrics__notes">
      <li v-for="(gloss, i) in parsed.glosses" :key="i"><strong>{{ gloss.word }}.</strong> {{ gloss.note }}</li>
    </ol>
  </div>
</template>

<style scoped>
.lyrics { display: flex; flex-direction: column; gap: 22px; }
.lyrics__text { display: flex; flex-direction: column; gap: 20px; }
.lyrics__stanza { font-family: var(--display); font-size: var(--lyrics-size, clamp(20px, 2vw, 25px)); line-height: 1.45; }
.lyrics__line { display: block; padding-left: 1.2em; text-indent: -1.2em; }
.lyrics__place { color: inherit; text-decoration: underline; text-decoration-color: var(--rel-mentioned); text-decoration-thickness: 2px; text-underline-offset: 5px; border-radius: 3px; transition: background-color 0.2s var(--ease); }
button.lyrics__place { padding: 0; border: none; background: none; font: inherit; cursor: pointer; }
.lyrics__place:hover, .lyrics__place.is-active { background: var(--river-tint); }
.lyrics__place.is-water { font-style: italic; }
.lyrics__gloss { border-bottom: 1.5px dotted var(--muted); }
.lyrics__gloss sup { margin-left: 2px; font: 600 11px var(--sans); color: var(--muted); }
.lyrics__notes { display: flex; flex-direction: column; gap: 8px; margin: 0; padding: 16px 0 0 22px; border-top: 1px solid var(--line); color: var(--muted); font-size: 15px; line-height: 1.5; }
.lyrics__notes li::marker { font: 600 13px var(--sans); }
.lyrics__notes strong { color: var(--ink); font-weight: 600; }
</style>
