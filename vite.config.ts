import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Served from https://willjduncan.github.io/exuberant-peaches/
export default defineConfig({
  base: '/exuberant-peaches/',
  plugins: [react()],
});
