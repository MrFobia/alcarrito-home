import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  // antonia-bookcase se enlaza como carpeta local: así React se resuelve una sola vez y no hay dos copias.
  resolve: { dedupe: ['react', 'react-dom'] },
})
