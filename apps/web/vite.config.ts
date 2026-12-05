import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import pkg from '../../package.json' with { type: 'json' };

const version = pkg.version;

export default defineConfig({
  define: { __APP_VERSION__: JSON.stringify(version) },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon-v1.svg', 'apple-touch-icon-v1.png', 'og-image-v1.png'],
      manifest: {
        name: 'Mathe-Spickzettel',
        short_name: 'Spickzettel',
        description: 'Brüche, Dezimalzahlen und Prozent in kleinen Lernkarten.',
        lang: 'de',
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#22306b',
        icons: [
          { src: 'icon-v1-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-v1-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-v1-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Versionsnummer im Cache-Namen: neue Version = neuer Cache.
        cacheId: `mathe-spickzettel-v${version}`,
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        cleanupOutdatedCaches: true,
        // Schriften offline verfügbar halten.
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/,
            handler: 'StaleWhileRevalidate',
            options: { cacheName: `fonts-v${version}`, expiration: { maxEntries: 20 } },
          },
        ],
      },
    }),
  ],
});
