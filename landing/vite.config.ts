import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

// Served from https://smemon117.github.io/icams/ ; the app itself is ../iCAMS.html
export default defineConfig({
  base: './',
  plugins: [react()],
});
