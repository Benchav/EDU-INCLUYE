import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      manifest: {
        name: 'EduIncluye · Aprende LSN',
        short_name: 'EduIncluye',
        description:
          'Plataforma educativa para aprender Lengua de Señas Nicaragüense a tu ritmo, con videos y práctica interactiva.',
        lang: 'es',
        theme_color: '#1E2430',
        background_color: '#F4EFE5',
        start_url: '/',
        display: 'standalone',
        scope: '/',
        icons: [
          { src: '/logo-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/logo-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/logo-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,jpg,jpeg,woff,woff2,webp}'],
      },
    }),
  ],
  server: {
    port: 7475,
  },
  preview: {
    port: 4175,
    strictPort: true,
    host: '127.0.0.1',
  },
});
