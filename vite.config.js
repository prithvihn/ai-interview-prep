import { enterDevPlugin } from "vite-plugin-enter-dev";
import { enterProdPlugin } from "vite-plugin-enter-dev";
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins: [react(), ...enterProdPlugin(), ...enterDevPlugin({
    react: false
  })],
  server: {
    port: 3000,
    proxy: {
      // Proxy all /api requests to the FastAPI backend so the browser
      // never needs to cross origins or rely on CORS for local dev.
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true
      }
    }
  }
});
