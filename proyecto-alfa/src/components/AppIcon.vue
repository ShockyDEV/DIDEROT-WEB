<script setup>
// One icon of Material Design Icons, drawn from its path (@mdi/js): only the
// icons that are imported end up in the bundle, with no icon font to download.
defineProps({
  path: { type: String, required: true },
  size: { type: Number, default: 20 },
})
</script>

<template>
  <svg class="cs-icon" :width="size" :height="size" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path :d="path" /></svg>
</template>

<style>
.cs-icon { display: block; flex-shrink: 0; }
</style>
