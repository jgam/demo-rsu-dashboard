import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test-setup.js'],
    coverage: { provider: 'v8', include: ['src/App.jsx'], reporter: ['text', 'json-summary', 'json'] }
  }
});
