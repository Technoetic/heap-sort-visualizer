import { defineConfig } from 'vite';

export default defineConfig({
  root: 'src',
  base: '/heap-sort-visualizer/',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
  server: {
    open: true,
  },
});
