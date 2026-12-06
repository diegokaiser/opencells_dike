import { defineConfig } from 'vite';

export default defineConfig({
  // Conserva las rutas de los JSON que Iconsax resuelve dede su propio modulo,
  optimizeDeps: {
    exclude: ['iconsax'],
  }
})
