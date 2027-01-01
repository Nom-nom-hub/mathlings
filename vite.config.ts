import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// Extra hostnames for the dev server come from the environment, never from this file.
const extraHosts = (process.env.__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS ?? '')
  .split(',')
  .map((h) => h.trim())
  .filter(Boolean);

// The dev server runs at the root. The GitHub Pages build is a project site,
// so it lives under /mathlings/.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/mathlings/' : '/',
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: extraHosts,
  },
  preview: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: extraHosts,
  },
  test: {
    globals: true,
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
}));
