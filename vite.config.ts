import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import Icons from 'unplugin-icons/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  plugins: [
    vue(),
    Icons({ compiler: 'vue3' }),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: { globPatterns: ['**/*.{html,js,css,png,ico,webmanifest}'] },
      manifest: {
        name: '不上茶屋',
        short_name: '不上茶屋',
        theme_color: '#ffffff',
        background_color: '#e4e4e7',
        icons: [
          { src: '/pwa-250x250.png', sizes: '250x250', type: 'image/png' },
          { src: '/pwa-300x300.png', sizes: '300x300', type: 'image/png', purpose: 'maskable any' },
        ],
      },
    }),
  ],
})
