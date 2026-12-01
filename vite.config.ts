import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Served from https://willjduncan.github.io/profile/
export default defineConfig({
  base: '/profile/',
  plugins: [react()],
});
