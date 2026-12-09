import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'
import { localizeHtml } from './src/utils/localizeHtml.js'
import { PAGE_META, SITE_URL } from './src/config/pageMeta.js'

/**
 * Schreibt neben dist/index.html eine englische Fassung dist/index.en.html mit
 * englischem <html lang>, Titel, Description, Canonical (?lang=en) sowie og:* und twitter:*.
 * nginx liefert sie für /audioequalizer/?lang=en aus, damit Crawler ohne JavaScript schon im
 * HTML Englisch sehen. Laufzeit-i18n und die deutsche index.html bleiben unverändert.
 */
function localizedIndexHtml() {
  return {
    name: 'localized-index-html',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const index = bundle['index.html']
      if (!index || index.type !== 'asset') {
        this.error('localized-index-html: index.html fehlt im Bundle')
      }
      const html =
        typeof index.source === 'string' ? index.source : new TextDecoder().decode(index.source)
      this.emitFile({
        type: 'asset',
        fileName: 'index.en.html',
        source: localizeHtml(html, {
          lang: 'en',
          ...PAGE_META.en,
          canonical: `${SITE_URL}?lang=en`,
        }),
      })
    },
  }
}

/**
 * Vite 5 schreibt `imagesrcset` von <link rel="preload"> in index.html nicht um.
 * Dieses Plugin ersetzt dort /src/assets/<datei> durch die gehashte Build-URL.
 */
function preloadImagesrcset() {
  let base = '/'
  return {
    name: 'preload-imagesrcset',
    apply: 'build',
    configResolved(config) {
      base = config.base
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        return html.replace(/imagesrcset="([^"]*)"/g, (_match, srcset) => {
          const rewritten = srcset.replace(/\/src\/assets\/([^\s,]+)/g, (_m, file) => {
            const asset = Object.values(ctx.bundle ?? {}).find(
              (chunk) => chunk.type === 'asset' && chunk.name === file
            )
            if (!asset) throw new Error(`preload-imagesrcset: ${file} fehlt im Bundle`)
            return base + asset.fileName
          })
          return `imagesrcset="${rewritten}"`
        })
      },
    },
  }
}

export default defineConfig({
  base: '/audioequalizer/', // ⚠️ CRITICAL: For subdirectory deployment
  plugins: [vue(), preloadImagesrcset(), localizedIndexHtml()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: {
          'audio-engine': [
            './src/composables/useAudioEqualizer.js',
            './src/composables/useVisualizer.js',
          ],
        },
      },
    },
  },
  server: {
    port: 3000,
    open: true,
  },
})
