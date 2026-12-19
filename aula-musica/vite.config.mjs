import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Esta web vive dentro de la de DIDEROT, en diderot.usal.es/recursos/aula-de-musica.
// Allí la dirección no lleva barra final (Next.js la quita), así que los
// archivos se piden por su ruta completa: una relativa se buscaría en la
// carpeta de arriba.
const DIRECCION = '/recursos/aula-de-musica/'

export default defineConfig(({ command, mode }) => ({
  plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  // «--mode suelta» genera una copia con rutas relativas en dist/, que
  // funciona en cualquier carpeta de cualquier servidor. La navegación va por
  // «#»: en ningún caso hay que configurar nada más.
  base: mode === 'suelta' ? './' : command === 'build' ? DIRECCION : '/',
  build: {
    // Directamente a la carpeta pública de la web de DIDEROT, que la sirve.
    outDir: mode === 'suelta' ? 'dist' : '../public/recursos/aula-de-musica',
    emptyOutDir: true,
    chunkSizeWarningLimit: 900,
  },
  // Sin PostCSS propio: se dice aquí para que Vite no suba carpetas y
  // encuentre el de la web de DIDEROT (Tailwind).
  css: { postcss: { plugins: [] } },
  server: { port: 8091, strictPort: true },
  test: { include: ['tests/**/*.test.js'] },
}))
