// @ts-check
// Vite cache lives outside root-owned node_modules/.astro so builds can clean it
// without elevated permissions.
import { defineConfig } from 'vite';

export default defineConfig({
  cacheDir: '.vite-cache',
});