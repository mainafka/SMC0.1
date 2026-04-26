import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/SMC0.1/',
  build: {
    outDir: 'dist',
    sourcemap: false
  }
})
