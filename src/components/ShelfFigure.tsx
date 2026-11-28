// ShelfFigure.tsx — the book that binds itself, drawn from the real counts.
// Spine thickness = typed words (square root, so first pages show). Bound volumes are solid,
// chapters still being written are outlined with a ribbon, loose pages lie flat in a stack.
// The accent marks only what was added today.
import { useLayoutEffect, useRef, useState } from "react";
import { href } from "../router";
import { spineWidth, type ShelfItem } from "../store/stats";

const ROW = 210;
const BASE = 182; // shelf line within a row
const GAP = 6;
const STACK_W = 92;

function heightFor(id: string, kind: ShelfItem["kind"]): number {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const base = kind === "volume" ? 138 : 120;
  return base + (h % 26);
}

interface Placed {
  item: ShelfItem;
  x: number;
  row: number;
  w: number;
}

function layout(items: ShelfItem[], W: number): { placed: Placed[]; rows: number } {
  const placed: Placed[] = [];
  let x = 24;
  let row = 0;
  for (const item of items) {
    const w = item.kind === "loose" ? STACK_W : spineWidth(item.words);
    if (x + w > W - 24 && x > 24) {
      row++;
      x = 24;
    }
    placed.push({ item, x, row, w });
    x += w + (item.kind === "loose" ? 0 : GAP);
  }
  return { placed, rows: row + 1 };
}

/** Fit a title to the spine's height: 11px mono runs about 6.9px a character. */
function fit(title: string, h: number): string {
  const n = Math.max(3, Math.floor((h - 36) / 6.9));
  return title.length > n ? title.slice(0, n - 1).trimEnd() + "…" : title;
}

function label(item: ShelfItem): string {
  const words = `${item.words.toLocaleString()} typed words`;
  const pages = `${item.pages} ${item.pages === 1 ? "page" : "pages"}`;
  if (item.kind === "volume") return `Volume: ${item.title}. ${pages}, ${words}.`;
  if (item.kind === "chapter")
    return `Chapter in progress: ${item.title}.${item.thread.question ? ` Asks: ${item.thread.question}` : ""} ${pages}, ${words}.`;
  return `Loose pages: ${pages}, ${words}.`;
}

function linkFor(item: ShelfItem): string {
  if (item.kind === "volume") return href({ name: "volume", id: item.id });
  if (item.kind === "chapter") return href({ name: "chapter", id: item.id });
  return href({ name: "book" });
}

export function ShelfFigure({ items }: { items: ShelfItem[] }) {
  // Lay out at the real width (1 unit = 1px), so spines and titles keep their size on a phone
  // and the shelf wraps onto a second board instead of shrinking.
  const box = useRef<HTMLDivElement>(null);
  const [W, setW] = useState(720);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setW(Math.max(280, Math.min(900, Math.round(el.clientWidth))));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const { placed, rows } = layout(items, W);
  const H = rows * ROW;
  return (
    <div ref={box} className="shelf-box">
    <svg className="shelf-svg" viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="group" aria-label="Your shelf">
      {Array.from({ length: rows }, (_, r) => (
        <line key={r} x1={8} x2={W - 8} y1={r * ROW + BASE + 0.5} y2={r * ROW + BASE + 0.5} className="shelf-line" />
      ))}
      {placed.map(({ item, x, row, w }) => {
        const y0 = row * ROW + BASE;
        const today = item.touchedToday;
        if (item.kind === "loose") {
          const n = Math.min(item.pages, 34);
          const fresh = Math.min(item.today, n);
          return (
            <a key={item.id} href={linkFor(item)} aria-label={label(item)} className="shelf-item">
              {Array.from({ length: n }, (_, i) => {
                const isNew = i >= n - fresh;
                const skew = ((i * 7) % 5) - 2;
                return (
                  <rect
                    key={i}
                    x={x + 8 + skew}
                    y={y0 - 3.2 * (i + 1)}
                    width={STACK_W - 16}
                    height={2.4}
                    className={isNew ? "sheet sheet-new" : "sheet"}
                  />
                );
              })}
              <rect x={x} y={y0 - 3.2 * n - 8} width={STACK_W} height={3.2 * n + 8} className="hit" />
            </a>
          );
        }
        const h = heightFor(item.id, item.kind);
        if (item.kind === "volume") {
          return (
            <a key={item.id} href={linkFor(item)} aria-label={label(item)} className="shelf-item">
              <rect x={x} y={y0 - h} width={w} height={h} className={today ? "spine spine-today" : "spine"} />
              <line x1={x} x2={x + w} y1={y0 - h + 14} y2={y0 - h + 14} className="spine-band" />
              <line x1={x} x2={x + w} y1={y0 - 14} y2={y0 - 14} className="spine-band" />
              {w >= 18 && (
                <text
                  className="spine-title"
                  transform={`translate(${x + w / 2 + 4} ${y0 - 22}) rotate(-90)`}
                >
                  {fit(item.title, h)}
                </text>
              )}
            </a>
          );
        }
        return (
          <a key={item.id} href={linkFor(item)} aria-label={label(item)} className="shelf-item">
            <rect x={x + 0.75} y={y0 - h + 0.75} width={w - 1.5} height={h - 1.5} className="spine-open" />
            {/* the ribbon: a bookmark left in, standing out of the top of an unfinished chapter */}
            <path
              d={`M${x + w / 2 - 2.5} ${y0 - h} v-20 l2.5 4 l2.5 -4 v20 z`}
              className={today ? "ribbon ribbon-today" : "ribbon"}
            />
            {w >= 18 && (
              <text className="spine-title open" transform={`translate(${x + w / 2 + 4} ${y0 - 22}) rotate(-90)`}>
                {fit(item.title, h)}
              </text>
            )}
          </a>
        );
      })}
    </svg>
    </div>
  );
}
