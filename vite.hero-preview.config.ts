import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
// Read-only visual preview; the main dev server and production stay unchanged.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5175, strictPort: true,
    proxy: {
      '/api': { target: 'https://loja-atelie-phi.vercel.app', changeOrigin: true, bypass(req, res) { if (req.method !== 'GET' && req.method !== 'HEAD') { res.statusCode = 405; res.end('Prévia somente leitura'); return false; } } },
      '/catalog': { target: 'https://loja-atelie-phi.vercel.app', changeOrigin: true },
    },
  },
});
