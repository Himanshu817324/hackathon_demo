import { defineConfig } from 'vite';

// ✅ Clean and production-stable config
export default defineConfig({
  root: './',
  server: {
    port: 5173,
    open: true, // auto-opens browser
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'esbuild', // fast default minifier
    emptyOutDir: true,
  },
  preview: {
    port: 4173,
    open: true,
  },
  resolve: {
    alias: {
      '@': '/js', // alias for JS folder
    },
  },
});
