<script setup>
import { MARKS } from '@/utils/marks'

// The symbol of a relation (see utils/marks.js). Decorative by default: the
// name of the relation is always written next to it or given with `label`.
defineProps({
  relation: { type: String, required: true },
  size: { type: Number, default: 12 },
  label: { type: String, default: '' },
})
</script>

<template>
  <!-- eslint-disable-next-line vue/no-v-html -- a fixed string of ours, never user content -->
  <svg class="cs-mark" :width="size" :height="size" viewBox="0 0 12 12" :style="{ color: `var(--rel-${relation})` }" :role="label ? 'img' : undefined" :aria-label="label || undefined" :aria-hidden="label ? undefined : 'true'" v-html="MARKS[relation]" />
</template>

<style>
.cs-mark { display: inline-block; flex-shrink: 0; vertical-align: -1px; }
</style>
