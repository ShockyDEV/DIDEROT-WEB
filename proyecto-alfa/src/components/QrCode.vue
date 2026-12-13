<script setup>
import { ref, watchEffect } from 'vue'
import QRCode from 'qrcode'

// The QR of an address, drawn here in the browser: nothing is sent anywhere.
const props = defineProps({
  text: { type: String, required: true },
  size: { type: Number, default: 148 },
})

const svg = ref('')
watchEffect(async () => {
  try {
    svg.value = await QRCode.toString(props.text, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#211c17', light: '#0000' } })
  } catch {
    svg.value = ''
  }
})
</script>

<template>
  <!-- eslint-disable-next-line vue/no-v-html -- drawn by the library from an address of ours -->
  <div class="qr" :style="{ width: `${size}px`, height: `${size}px` }" role="img" :aria-label="`Código QR de ${text}`" v-html="svg" />
</template>

<style scoped>
.qr { padding: 10px; border-radius: 12px; background: #ffffff; border: 1px solid var(--line); }
.qr :deep(svg) { display: block; width: 100%; height: 100%; }
</style>
