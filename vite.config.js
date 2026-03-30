import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const indexHtml = fileURLToPath(new URL('./index.html', import.meta.url))
const rtkHtml = fileURLToPath(new URL('./rtk.html', import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: indexHtml,
        rtk: rtkHtml,
      },
    },
  },
})
