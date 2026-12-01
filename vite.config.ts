
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/cafy/',

  plugins: [react(), tailwindcss()],

  server: {
    allowedHosts: [
      '3775-2401-4900-881d-7327-5188-df43-b7c5-8ab.ngrok-free.app'
    ],
  },

  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
          gsap: ['gsap'],
          motion: ['framer-motion'],
        },
      },
    },
  },
});
