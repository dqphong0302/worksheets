import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/*.png'],
      workbox: {
        // Chỉ precache phần cần cho lần tải đầu (app shell + EditorPage).
        // Thư viện xuất file (jspdf/docx/html2canvas/html-to-image ≈ 1,15 MB) tải theo nhu cầu,
        // nên cache ở runtime khi người dùng thực sự xuất — không nằm trong precache.
        globPatterns: ['**/*.{js,css,html,webmanifest,woff2}'],
        globIgnores: [
          '**/jspdf*.js',
          '**/html2canvas*.js',
          '**/purify.es-*.js',
          '**/dist-*.js',
        ],
        runtimeCaching: [
          {
            urlPattern: /\/assets\/.*\.js$/,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'lazy-chunks',
              expiration: { maxEntries: 40, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
        ],
      },
      manifest: {
        name: 'Worksheet Generator',
        short_name: 'Worksheets',
        description: 'Create and export worksheets for teachers',
        theme_color: '#6366f1',
        background_color: '#0f172a',
        display: 'standalone',
        icons: [
          {
            src: '/icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
})
