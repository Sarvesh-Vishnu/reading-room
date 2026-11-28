/// <reference lib="webworker" />
// sw.ts — the service worker. It does two things:
// 1. Precache every built file and answer navigations with index.html, so the app opens offline.
//    No runtime caching, no other origins.
// 2. Receive passages shared in from another app (Android share sheet). The share arrives as a POST
//    to ./share, which this worker answers itself: the text is stored on this device and the app
//    opens on "Bring a passage of your own". The shared text is never put in a URL, so it never
//    reaches the web server or the browser history.
import { clientsClaim } from "workbox-core";
import { cleanupOutdatedCaches, createHandlerBoundToURL, precacheAndRoute } from "workbox-precaching";
import { NavigationRoute, registerRoute } from "workbox-routing";
import { deviceSet, type SharedPassage } from "./store/device";

declare const self: ServiceWorkerGlobalScope & { __WB_MANIFEST: Array<{ url: string; revision: string | null }> };

self.skipWaiting();
clientsClaim();
cleanupOutdatedCaches();
precacheAndRoute(self.__WB_MANIFEST);
registerRoute(new NavigationRoute(createHandlerBoundToURL("index.html")));

const clip = (s: FormDataEntryValue | null, n: number) => (typeof s === "string" ? s.slice(0, n) : "");

self.addEventListener("fetch", (event: FetchEvent) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== "POST" || url.origin !== self.location.origin || !url.pathname.endsWith("/share")) return;
  event.respondWith(
    (async () => {
      try {
        const form = await req.formData();
        const shared: SharedPassage = {
          text: clip(form.get("text"), 4000),
          title: clip(form.get("title"), 200),
          url: clip(form.get("url"), 1000),
          at: new Date().toISOString(),
        };
        if (shared.text || shared.url) await deviceSet("shared", shared);
      } catch {
        /* nothing usable was shared; open the app anyway */
      }
      return Response.redirect(new URL("./#/today", self.registration.scope).href, 303);
    })(),
  );
});
