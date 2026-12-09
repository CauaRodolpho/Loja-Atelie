import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  server: { port: 5174, strictPort: true, proxy: { '/api': 'http://localhost:3333', '/catalog': 'http://localhost:3333' } },
  plugins: [
    react(),
    tailwindcss(), // <-- Adiciona o plugin do Tailwind aqui
  ],
})
