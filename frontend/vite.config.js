import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Alles wat met /api begint, stuurt Vite door naar de API
      '/api': {
        target: 'http://localhost:5281',
        changeOrigin: true,
        // Haalt het /api-voorvoegsel weg: /api/projecten wordt /projecten
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})