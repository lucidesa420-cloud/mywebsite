import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: 'website',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
  server: {
    host: true,
    port: 3000,
  },
});