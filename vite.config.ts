import { defineConfig } from 'vite'

// Preact JSX via Vite's built-in esbuild — no plugin, no extra dependency tree.
export default defineConfig({
  esbuild: { jsx: 'automatic', jsxImportSource: 'preact' },
  build: { target: 'es2022' },
})
