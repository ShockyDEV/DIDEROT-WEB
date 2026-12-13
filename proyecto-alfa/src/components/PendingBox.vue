<script setup>
// The place of something the project has not produced yet (a score, a
// photograph). It keeps the room and says what will go there.
defineProps({
  label: { type: String, required: true },
  staff: { type: Boolean, default: false },
})
</script>

<template>
  <div class="pending" :class="{ 'pending--staff': staff }">
    <div v-if="staff" class="pending__staff" aria-hidden="true"><i v-for="n in 5" :key="n"></i></div>
    <slot />
    <span class="cs-label pending__label">{{ label }}</span>
  </div>
</template>

<style scoped>
.pending { position: relative; display: flex; align-items: flex-end; justify-content: flex-start; min-height: 150px; padding: 16px 18px; overflow: hidden; border: 1.5px dashed var(--line); border-radius: var(--radius); background: var(--soft); color: var(--muted); }
.pending__staff { position: absolute; left: 18px; right: 18px; top: 34px; display: flex; flex-direction: column; gap: 11px; }
.pending__staff i { display: block; height: 1px; background: var(--muted); opacity: 0.45; }
.pending__label { position: relative; padding: 2px 8px; border-radius: 3px; background: var(--paper); font-size: 15.5px; }
</style>
