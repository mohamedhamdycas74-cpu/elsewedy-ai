import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // relative base so the build works on GitHub Pages (user.github.io/repo/), custom domains and any sub-folder
  base: './',
  // expose the server on the local network so phones and tablets can open it
  server: { host: true, port: 5173, strictPort: false },
  preview: { host: true, port: 4173 },
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        // split big libraries so they load in parallel and stay cached between updates
        manualChunks: {
          three: ['three'],
          react: ['react', 'react-dom'],
          icons: ['lucide-react'],
        },
      },
    },
  },
})
