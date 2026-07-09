import { defineConfig } from 'vite'
import { resolve } from 'path'
import { readdirSync, statSync } from 'fs'

// Multi-page setup. Each directory with an index.html becomes a build input.
const pages = {
  main: resolve(__dirname, 'index.html'),
  site01: resolve(__dirname, 'site-01/index.html'),
  site02: resolve(__dirname, 'site-02/index.html'),
  site03: resolve(__dirname, 'site-03/index.html'),
  site04: resolve(__dirname, 'site-04/index.html'),
  site05: resolve(__dirname, 'site-05/index.html'),
  guide: resolve(__dirname, 'guide/index.html')
}

export default defineConfig({
  root: '.',
  base: './',
  server: {
    port: 3000,
    strictPort: false,
    open: false
  },
  preview: {
    port: 3000
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: pages
    }
  }
})
