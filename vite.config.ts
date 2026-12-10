import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), {
    name: 'site-analytics',
    apply: 'build',
    transformIndexHtml: () => [{
      tag: 'script',
      attrs: {
        defer: true,
        src: 'https://pisuhand.ee/site-metrics/script.js',
        'data-host-url': 'https://pisuhand.ee/site-metrics',
        'data-website-id': mode === 'prelive' ? '2d61f74f-12b8-4593-aa89-f095dd7d6e7a' : '008184f0-ad29-4770-8502-7105698ae394',
        'data-domains': mode === 'prelive' ? 'pisuhand.tail92e670.ts.net' : 'augustroosi.ee,www.augustroosi.ee',
        'data-exclude-search': 'true',
        'data-exclude-hash': 'true',
        'data-do-not-track': 'true',
      },
      injectTo: 'head' as const,
    }],
  }],
  server: {
    allowedHosts: ['.ts.net', 'roosi-kodu-lauaarvuti'],
    watch: { ignored: ['**/.claude/**', '**/.agents/**', '**/.codex/**'] },
  },
}))
