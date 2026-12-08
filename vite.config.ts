import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Dev server is shared over the tailnet (tailscale serve --tcp 5173).
    allowedHosts: ['.ts.net', 'roosi-kodu-lauaarvuti'],
    watch: { ignored: ['**/.claude/**', '**/.agents/**', '**/.codex/**'] },
  },
})
