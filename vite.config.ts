import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { bodyBake } from './vite-plugin-bodybake';

// Mirrors the danmercede-info template scaffold. The template's GEMINI_API_KEY
// `define` block is identity-spoke-specific and is intentionally dropped here:
// this product microsite needs no API key.
export default defineConfig({
  // danmercede.com builds https://www.danmercede.com/works/engram/ itself and no longer
  // forwards that path here. This project is served from the root of its own address,
  // so the files must be looked up from the root too.
  base: '/',
  server: {
    port: 3000,
    // Only this computer: an open development server can leak files (CVE-2026-140097).
    host: '127.0.0.1',
  },
  plugins: [react(), bodyBake()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
});
