import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

// Single self-contained file: dist/natal-chart.js (works from file:// and any web server)
export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: {
      entry: path.resolve(import.meta.dirname, 'src/embed.tsx'),
      formats: ['iife'],
      name: 'NatalChart',
      fileName: () => 'natal-chart.js',
    },
  },
});
