import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  // This web lives inside the DIDEROT site, at diderot.usal.es/proyecto-alfa.
  // The address has no trailing slash there (Next.js removes it), so the
  // files must be asked for by their full path: a relative one would be
  // looked up at the root of the site.
  base: '/proyecto-alfa/',
  build: {
    // Straight into the public folder of the DIDEROT site, which serves it.
    outDir: '../public/proyecto-alfa',
    emptyOutDir: true,
  },
  // This web has no PostCSS of its own. Said here so that Vite does not go up
  // the folders looking for one and find the DIDEROT site's (Tailwind).
  css: { postcss: { plugins: [] } },
  server: { port: 8090, strictPort: true },
  test: { include: ['tests/**/*.test.js'] },
})
