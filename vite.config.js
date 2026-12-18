import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true, // Automatically opens the browser on start
    host: true,
    watch: {
      usePolling: true, // Ensures instant reload detection on Windows
      interval: 100
    },
    hmr: {
      overlay: true // Displays helpful error overlays if a syntax issue occurs
    }
  }
});
