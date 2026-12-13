<script setup>
import RelationMark from './RelationMark.vue'
import { CERTAINTY, RELATIONS } from '@/data/vocabulary'

// What ties a piece to one place: one line per relation. `full` adds what the
// classroom needs (why, and how sure the identification is).
defineProps({
  anchors: { type: Array, required: true },
  full: { type: Boolean, default: false },
})
</script>

<template>
  <ul class="ties">
    <li v-for="anchor in anchors" :key="anchor.relation" class="tie">
      <RelationMark :relation="anchor.relation" :size="13" />
      <div>
        <span>{{ RELATIONS[anchor.relation].here }}<template v-if="anchor.form"> como «{{ anchor.form }}»</template></span>
        <template v-if="full">
          <span class="tie__why">{{ anchor.reason }}</span>
          <span class="cs-mono tie__sure" :title="CERTAINTY[anchor.certainty].note">Identificación {{ CERTAINTY[anchor.certainty].label.toLowerCase() }}</span>
        </template>
      </div>
    </li>
  </ul>
</template>

<style scoped>
.ties { display: flex; flex-direction: column; gap: 10px; margin: 0; padding: 0; list-style: none; }
.tie { display: grid; grid-template-columns: 14px minmax(0, 1fr); gap: 10px; align-items: start; font-size: 16px; line-height: 1.4; }
.tie :deep(svg) { margin-top: 5px; }
.tie > div { display: flex; flex-direction: column; gap: 3px; }
.tie__why { color: var(--muted); font-size: 15px; }
.tie__sure { color: var(--muted); font-size: 10.5px; }
</style>
