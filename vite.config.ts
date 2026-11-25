// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  plugins: [
    // Caché para abrir el panel sin internet. El registro lo hace src/lib/pwa.ts,
    // que lo niega en desarrollo y en las vistas previas de Lovable.
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: null,
      devOptions: { enabled: false },
      outDir: "dist/client",
      // El manifiesto vive en public/ y lo enlaza src/routes/__root.tsx.
      manifest: false,
      includeAssets: [
        "manifest.webmanifest",
        "favicon.png",
        "apple-touch-icon.png",
        "icons/icon-192.png",
        "icons/icon-512.png",
        "icons/maskable-512.png",
      ],
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,ico,txt,json,woff2,m4a,jpg}"],
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
        cleanupOutdatedCaches: true,
        // Sin esta página de respaldo las visitas siguen yendo a la red primero.
        navigateFallback: null,
        runtimeCaching: [
          {
            // Navegaciones: siempre la red primero. La copia local solo sale si no hay internet.
            urlPattern: ({ request, url }) =>
              request.mode === "navigate" &&
              !url.pathname.startsWith("/api/") &&
              !url.pathname.startsWith("/~oauth"),
            handler: "NetworkFirst",
            options: { cacheName: "navegaciones", networkTimeoutSeconds: 5 },
          },
          {
            // Piezas, iconos y archivos del build: no cambian, se guardan para siempre.
            urlPattern: ({ url }) =>
              /^\/(assets|pieces|icons)\/.+\.(?:js|css|svg|png|jpg|jpeg|webp|woff2?|json)$/.test(
                url.pathname,
              ),
            handler: "CacheFirst",
            options: {
              cacheName: "estaticos",
              expiration: { maxEntries: 500, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
        ],
      },
    }),
  ],
});
