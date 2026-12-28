import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: { globPatterns: ['**/*.{html,js,css,svg,png}'] },
      manifest: {
        name: 'Рахунок у доміно',
        short_name: 'Доміно',
        description: 'Лічильник очок для доміно та інших ігор',
        lang: 'uk',
        display: 'standalone',
        theme_color: '#1f3a34',
        background_color: '#1f3a34',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
})
