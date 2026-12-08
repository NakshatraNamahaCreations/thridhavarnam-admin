import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Dev server proxies /api to the backend so the frontend can call it without
// CORS friction. In production set VITE_API_URL to the deployed API origin.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
  build: {
    // Framework deps rarely change; app code changes every deploy. Pinning
    // react/react-dom/react-router into a stable vendor chunk means admins
    // only re-download that ~140 KB once per framework bump, not on every
    // product edit shipped to prod.
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
    // Raise the warning ceiling slightly — the icons file + a couple of
    // page chunks legitimately cross the default 500 KB mark and the
    // warning is just noise after the vendor split.
    chunkSizeWarningLimit: 700,
  },
})
