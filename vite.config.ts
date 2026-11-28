/// <reference types="vitest/config" />
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// The built site makes no network requests of its own: everything is same-origin,
// and connect-src 'none' means no script can send a book anywhere.
// Added at build time only, because the dev server needs an inline preamble and a websocket.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data: blob:",
  "connect-src 'none'",
  "form-action 'none'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

const csp = (): Plugin => ({
  name: "writing-room-csp",
  apply: "build",
  transformIndexHtml: (html) =>
    html.replace(`<meta charset="UTF-8" />`, `<meta charset="UTF-8" />\n<meta http-equiv="Content-Security-Policy" content="${CSP}" />`),
});

// Installable and offline: a service worker precaches every built file (JS, CSS, fonts, icons),
// so after the first visit the app opens with no network at all. Precache only: no runtime
// caching, no other origins. The worker and manifest load same-origin, which default-src 'self'
// already allows (worker-src and manifest-src fall back to it). See docs/pwa.md.
const pwa = () =>
  VitePWA({
    registerType: "autoUpdate",
    // our own worker (src/sw.ts): the same precache, plus a handler for passages shared in
    strategies: "injectManifest",
    srcDir: "src",
    filename: "sw.ts",
    // an external registerSW.js, not an inline script, so script-src 'self' still holds
    injectRegister: "script-defer",
    includeAssets: ["apple-touch-icon.png"],
    manifest: {
      id: "./",
      name: "The Writing Room",
      short_name: "Writing Room",
      description: "Copy a passage worth reading, answer it in your own words, and watch your book grow. Everything stays in your browser.",
      lang: "en",
      start_url: "./",
      scope: "./",
      display: "standalone",
      background_color: "#efe9dd", // paper
      theme_color: "#efe9dd",
      // Android: share selected text from any app into "Bring a passage of your own". A POST, so the
      // text goes to the service worker on this device, never into a URL or to the web server.
      share_target: {
        action: "./share",
        method: "POST",
        enctype: "multipart/form-data",
        params: { title: "title", text: "text", url: "url" },
      },
      icons: [
        { src: "pwa-192x192.png", sizes: "192x192", type: "image/png", purpose: "any" },
        { src: "pwa-512x512.png", sizes: "512x512", type: "image/png", purpose: "any" },
        { src: "maskable-512x512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      ],
    },
    injectManifest: {
      // icons, manifest and includeAssets are added by the plugin itself
      globPatterns: ["**/*.{js,css,html,woff2}"],
    },
  });

// base "./" so the build works at any path: GitHub Pages, a fork, or a folder on disk.
export default defineConfig({
  base: "./",
  plugins: [react(), csp(), pwa()],
  // no data: URLs, so the CSP can stay font-src 'self'
  build: { assetsInlineLimit: 0 },
  test: { environment: "jsdom", include: ["src/**/*.test.ts"] },
});
