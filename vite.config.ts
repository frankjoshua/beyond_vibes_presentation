import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    host: '0.0.0.0',
    allowedHosts: ['josh-office.stork-spica.ts.net'],
  },
})
