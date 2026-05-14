import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
import anthropicDevProxy from './vite-plugins/anthropicDevProxy.js'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    anthropicDevProxy(),
    VitePWA({
      // Off by default: precache + SW caused flaky production builds and blank pages on Vercel for some setups.
      // Set disable: false to turn PWA back on after `npm run build` succeeds locally.
      disable: true,
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'FRAME',
        short_name: 'FRAME',
        description: 'Personal photography business operating system',
        theme_color: '#F7F4EF',
        background_color: '#1A1A1A',
        display: 'standalone',
        orientation: 'portrait-primary',
        start_url: '/',
        icons: [
          {
            src: '/favicon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any'
          }
        ]
      }
    })
  ],
  server: { port: 5173 },
  define: {
    __BUILD_TIME__: JSON.stringify(new Date().toISOString())
  }
})
