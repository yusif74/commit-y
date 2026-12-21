import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // GitHub Pages serves this project site under /commit-y/, so production
  // builds need that base for assets and routing. Local dev stays at root.
  base: command === 'build' ? '/commit-y/' : '/',
  plugins: [react()],
}))
