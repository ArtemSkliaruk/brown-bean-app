import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // у режимі розробки запити /api Vite перенаправляє на Express-сервер
      '/api': 'http://localhost:3000'
    }
  }
});
