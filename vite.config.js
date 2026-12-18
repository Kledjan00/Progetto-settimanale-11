import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // i test girano in un finto browser (jsdom)
  test: {
    environment: 'jsdom',
    setupFiles: './src/prove/preparazione.js',
  },
})
