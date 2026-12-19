import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        pt: resolve(__dirname, 'pt/index.html'),
        notFound: resolve(__dirname, '404.html'),
      },
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          animation: ['gsap'],
        },
      },
    },
  },
});
