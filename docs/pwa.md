# Installable and offline (PWA)

The Writing Room installs as an app and opens with no network after the first visit. Installing it also makes browsers less likely to clear the book stored in IndexedDB. Nothing about the privacy promise changes: the service worker only serves files this site already built, and the page still cannot send anything anywhere.

## What was added

- **`vite-plugin-pwa`** (dev dependency, `generateSW` mode), wired in `vite.config.ts` as `pwa()`.
- **Web app manifest** (`dist/manifest.webmanifest`): name "The Writing Room", short name "Writing Room", `display: standalone`, `start_url`, `scope` and `id` all `./` (the site is served at `/writing-room/` and `base` is `./`), background and theme colour paper `#efe9dd`.
- **Icons** in `public/`: `pwa-192x192.png`, `pwa-512x512.png` (rounded paper square), `maskable-512x512.png` (full-bleed paper, spines inside the central 40% safe circle) and `apple-touch-icon.png` (180, full bleed, for iOS). Each is the favicon's three spines (accent `#0c7a52`, ink `#2a2620`) on paper. They were drawn by the script at the end of this file.
- **Service worker** (`dist/sw.js` plus one `workbox-*.js` runtime file). It precaches the 21 built files (`index.html`, the JS, the CSS, all 12 self-hosted `woff2` fonts, the icons and the manifest, about 880 KiB) and serves `index.html` for any navigation inside the scope. There is no runtime caching and no route for another origin.
- **`index.html` head**: `theme-color` for light (paper) and dark (study `#18160f`) and the `apple-touch-icon` link. The build adds `<link rel="manifest">` and `<script src="./registerSW.js" defer>`.

## How it fits the CSP

The build-time CSP plugin and `build.assetsInlineLimit: 0` are unchanged. The CSP needed no new directive:

- The worker registration script is an external same-origin file (`injectRegister: "script-defer"`), so `script-src 'self'` allows it. An inline registration would have been blocked.
- `worker-src` and `manifest-src` are not set, so they fall back to `default-src 'self'`, which allows the same-origin `sw.js` and `manifest.webmanifest`.
- A `<meta>` CSP does not apply inside the service worker. The worker's own precache requests are same-origin and are not page `fetch` calls, so `connect-src 'none'` still blocks every network call from the page itself. In the verification run, a test `fetch('./manifest.webmanifest')` from the page was refused with a `connect-src 'none'` error, as it should be.

## Updates

`registerType: "autoUpdate"` with `skipWaiting` and `clientsClaim`: a new deploy installs a new worker, which takes over at once and deletes the old precache (`cleanupOutdatedCaches`). The page is **not** reloaded for the reader (no `virtual:pwa-register` reload hook), so an unsaved draft is never lost to an update; the new version loads on the next visit or reload.

The service worker is only built; it does not run under `npm run dev`.

## How to check it

```bash
npm test
```

```bash
npm run build
```

Then, in `dist/`:

- `head -5 dist/index.html` shows the `Content-Security-Policy` meta.
- `grep -c "data:" dist/assets/*.css` prints `0` (no inlined fonts).
- `grep -o 'url:"[^"]*"' dist/sw.js` lists the 21 precached files and nothing from another origin.

In a browser:

```bash
npm run preview -- --port 5196 --strictPort
```

1. Open http://localhost:5196/. DevTools → Application → Service workers shows `sw.js` activated; Application → Manifest shows the name, colours and three icons with no errors; Cache storage holds `workbox-precache-v2-…` with 21 entries.
2. Reload once, then go offline (DevTools → Network → Offline, or stop the preview server) and reload again. The app renders in full, with Newsreader and JetBrains Mono.
3. Chrome or Edge offer "Install" in the address bar. Safari on iOS: Share → Add to Home Screen.

Verified on 28 Nov 2026 in the built preview: worker activated and controlling, 21 entries cached, icons served as `image/png` at 192/512/512/180, manifest served as `application/manifest+json`, and with the server stopped the reload rendered the home page with both fonts loaded and no CSP errors. Installation itself was not tried on a phone.

After testing, a worker stays registered for `localhost:5196`. Unregister it in DevTools → Application if it gets in the way of another preview.

## Notes

- `npm audit` now also lists moderate `glob`/`minimatch` advisories. They come in through `workbox-build`, which runs only at build time and ships nothing to readers. The `vitest`/`tinypool` advisories were there before.
- No `share_target` yet. It comes later with its own route.
- To change the icons, edit the colours or layout in the script below and run it; it needs only Python 3.

## Icon script

Run `python3 icons.py <out_dir>` and copy the four PNGs into `public/`. It also writes the SVG each PNG was drawn from.

```python
"""Draw the Writing Room app icons: the favicon's three book spines on paper.

Pure Python (zlib + struct), no image library. Each pixel is 4x4 supersampled.
Usage: python3 icons.py <out_dir>
Writes the PNGs plus the SVG sources they were drawn from, for reference.
"""
import math, os, struct, sys, zlib

PAPER = (0xEF, 0xE9, 0xDD)
INK = (0x2A, 0x26, 0x20)
ACCENT = (0x0C, 0x7A, 0x52)

# The favicon in index.html, on its 32-unit grid: (x, y, w, h, colour).
SPINES = [(7, 5, 6, 22, ACCENT), (15, 8, 4, 19, INK), (21, 6, 5, 21, INK)]
BX0, BY0, BX1, BY1 = 7, 5, 26, 27  # bounding box of the spines
CX, CY = (BX0 + BX1) / 2, (BY0 + BY1) / 2


def png(path, w, h, rows):
    raw = b"".join(b"\x00" + bytes(r) for r in rows)
    def chunk(t, d):
        return struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d) & 0xFFFFFFFF)
    data = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 6, 0, 0, 0))
    data += chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b"")
    with open(path, "wb") as f:
        f.write(data)


def draw(size, unit, radius):
    """unit = pixels per favicon grid unit; radius = corner radius of the paper (0 = full bleed)."""
    ox, oy = size / 2 - CX * unit, size / 2 - CY * unit
    rects = [(ox + x * unit, oy + y * unit, ox + (x + w) * unit, oy + (y + h) * unit, c) for x, y, w, h, c in SPINES]

    def paper_in(px, py):
        if radius == 0:
            return True
        dx = max(radius - px, 0, px - (size - radius))
        dy = max(radius - py, 0, py - (size - radius))
        return dx * dx + dy * dy <= radius * radius

    S = 4
    offs = [(i + 0.5) / S for i in range(S)]
    rows = []
    for j in range(size):
        row = []
        for i in range(size):
            r = g = b = a = 0
            for sy in offs:
                py = j + sy
                for sx in offs:
                    px = i + sx
                    if not paper_in(px, py):
                        continue
                    col = PAPER
                    for x0, y0, x1, y1, c in rects:
                        if x0 <= px < x1 and y0 <= py < y1:
                            col = c
                            break
                    r += col[0]; g += col[1]; b += col[2]; a += 1
            if a:
                row += [round(r / a), round(g / a), round(b / a), round(255 * a / (S * S))]
            else:
                row += [0, 0, 0, 0]
        rows.append(row)
    return rows, rects


def svg(size, rects, radius):
    hexc = lambda c: "#%02x%02x%02x" % c
    body = "".join(f'<rect x="{x0:g}" y="{y0:g}" width="{x1 - x0:g}" height="{y1 - y0:g}" fill="{hexc(c)}"/>' for x0, y0, x1, y1, c in rects)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}">'
            f'<rect width="{size}" height="{size}" rx="{radius:g}" fill="{hexc(PAPER)}"/>{body}</svg>\n')


def main(out):
    os.makedirs(out, exist_ok=True)
    half_diag = math.hypot((BX1 - BX0) / 2, (BY1 - BY0) / 2)
    icons = [
        # name, size, px per unit, corner radius
        ("pwa-192x192", 192, 192 / 32, 192 * 0.18),
        ("pwa-512x512", 512, 512 / 32, 512 * 0.18),
        # maskable: spines inside the central safe circle (radius 40% of the icon), full bleed paper
        ("maskable-512x512", 512, 0.4 * 512 * 0.95 / half_diag, 0),
        # iOS rounds the corners itself and dislikes transparency
        ("apple-touch-icon", 180, 180 / 32 * 0.9, 0),
    ]
    for name, size, unit, radius in icons:
        rows, rects = draw(size, unit, radius)
        png(os.path.join(out, name + ".png"), size, size, rows)
        with open(os.path.join(out, name + ".svg"), "w") as f:
            f.write(svg(size, rects, radius))
        print(name, size)


if __name__ == "__main__":
    main(sys.argv[1])
```

## Sharing a passage in from another app (Android)

Since 28 Nov 2026 the service worker is our own (`src/sw.ts`, built with `strategies: "injectManifest"`). It does the same precaching and offline navigation as before, plus one thing: it receives passages shared from other apps.

- The manifest declares a `share_target` with `method: "POST"`. On Android, once the app is installed, "The Writing Room" appears in the share sheet. Select text in any app, choose Share, then the Writing Room.
- The browser POSTs the shared title, text and URL to `./share`. The service worker answers that request itself. It stores the passage in the device-only database (`src/store/device.ts`, the same one that holds the backup file handle) and redirects to `./#/today`.
- The Today screen takes the waiting passage once and opens "Bring a passage of your own" with it filled in. A trailing web address and wrapping quote marks are removed from the text, and the source is suggested from the page title and site.
- **Why POST:** with GET, the shared text would sit in the page address, where it could reach the web server (if the worker were not running) and the browser history. With POST, the text only ever goes to the worker on this device.
- iPhone and iPad do not support share targets. There, paste into "Bring a passage of your own".

To check it without an Android phone: serve a copy of the build under a sub-path (for example `/app/`), with a plain HTML form outside that path that POSTs `title`, `text` and `url` as multipart to `/app/share`. Load `/app/` once so the worker installs, then submit the form. The app should open on the own-passage form, filled in, and the server log should show no POST.
