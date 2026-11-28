/// <reference types="vitest/config" />
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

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

// base "./" so the build works at any path: GitHub Pages, a fork, or a folder on disk.
export default defineConfig({
  base: "./",
  plugins: [react(), csp()],
  // no data: URLs, so the CSP can stay font-src 'self'
  build: { assetsInlineLimit: 0 },
  test: { environment: "jsdom", include: ["src/**/*.test.ts"] },
});
