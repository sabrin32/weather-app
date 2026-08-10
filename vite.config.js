import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // GitHub Pages project sites are served from /<repo-name>/, not /.
  // This must match your repo name exactly, including case.
  base: '/weather-app/'
});
