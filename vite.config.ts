import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Build em dois modos:
// - `npm run build`        → SPA com URLs limpas (exige fallback para index.html no servidor)
// - `npm run build:static` → hash router + base relativa, para hospedagem estática simples
export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes('node_modules/three') || id.includes('@react-three')) return 'three'
          if (id.includes('node_modules/gsap') || id.includes('node_modules/lenis')) return 'motion'
          if (id.includes('node_modules/react')) return 'react'
        },
      },
    },
  },
})
