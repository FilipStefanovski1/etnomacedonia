import { defineConfig } from 'vite';

export default defineConfig({
  root: 'web',
  build: { outDir: '../dist', emptyOutDir: true, assetsDir: 'static' },
  server: { port: 5173, proxy: { '/api': 'http://localhost:3000', '/admin': 'http://localhost:3000', '/s/': 'http://localhost:3000' } },
});
