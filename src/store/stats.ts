// stats.ts — the honest counters, and the shape of the shelf. All derived, never stored.
import type { Book, Page, Thread, Volume } from "./types";
import { dayKey } from "./words";

export interface Counters {
  words: number;
  pages: number;
  notes: number;
  days: number;
  volumes: number;
}

export function counters(book: Book): Counters {
  const days = new Set<string>();
  for (const p of book.pages) days.add(dayKey(new Date(p.createdAt)));
  for (const n of book.notes) days.add(dayKey(new Date(n.createdAt)));
  for (const v of book.volumes) days.add(dayKey(new Date(v.boundAt)));
  const words =
    sum(book.pages.map((p) => p.typedWords)) +
    sum(book.notes.map((n) => n.typedWords)) +
    sum(book.volumes.map((v) => v.typedWords));
  return { words, pages: book.pages.length, notes: book.notes.length, days: days.size, volumes: book.volumes.length };
}

function sum(xs: number[]): number {
  return xs.reduce((a, b) => a + b, 0);
}

/** Words that belong to a page, including its margin notes. */
export function pageWords(book: Book, page: Page): number {
  return page.typedWords + sum(book.notes.filter((n) => n.pageId === page.id).map((n) => n.typedWords));
}

export const CHAPTER_MIN_PAGES = 3;
export const SYNTHESIS_MIN_WORDS = 200;

export type ShelfItem =
  | { kind: "volume"; id: string; title: string; words: number; pages: number; touchedToday: boolean; volume: Volume }
  | { kind: "chapter"; id: string; title: string; words: number; pages: number; touchedToday: boolean; thread: Thread; ready: boolean }
  | { kind: "loose"; id: "loose"; title: string; words: number; pages: number; touchedToday: boolean; today: number };

/** Volumes first (oldest bound first), then chapters in progress, then the loose pages. */
export function shelf(book: Book, now: Date = new Date()): ShelfItem[] {
  const today = dayKey(now);
  const isToday = (iso: string) => dayKey(new Date(iso)) === today;
  const touched = (pages: Page[]) =>
    pages.some((p) => isToday(p.createdAt)) ||
    book.notes.some((n) => isToday(n.createdAt) && pages.some((p) => p.id === n.pageId));

  const items: ShelfItem[] = [];
  const bound = new Set(book.volumes.map((v) => v.threadId));
  for (const v of [...book.volumes].sort((a, b) => a.boundAt.localeCompare(b.boundAt))) {
    const pages = book.pages.filter((p) => v.pageIds.includes(p.id));
    items.push({
      kind: "volume", id: v.id, title: v.title, volume: v,
      words: v.typedWords + sum(pages.map((p) => pageWords(book, p))),
      pages: pages.length,
      touchedToday: isToday(v.boundAt) || touched(pages),
    });
  }
  for (const t of [...book.threads].sort((a, b) => a.createdAt.localeCompare(b.createdAt))) {
    if (bound.has(t.id)) continue;
    const pages = book.pages.filter((p) => p.threadId === t.id);
    if (!pages.length) continue;
    items.push({
      kind: "chapter", id: t.id, title: t.name, thread: t,
      words: sum(pages.map((p) => pageWords(book, p))),
      pages: pages.length,
      touchedToday: touched(pages),
      ready: pages.length >= CHAPTER_MIN_PAGES,
    });
  }
  const loose = book.pages.filter((p) => !p.threadId);
  if (loose.length) {
    items.push({
      kind: "loose", id: "loose", title: "Loose pages",
      words: sum(loose.map((p) => pageWords(book, p))),
      pages: loose.length,
      touchedToday: touched(loose),
      today: loose.filter((p) => isToday(p.createdAt)).length,
    });
  }
  return items;
}

/** Spine thickness in px: grows with words, by square root so early pages still show. */
export function spineWidth(words: number): number {
  return Math.round(Math.min(84, 16 + Math.sqrt(Math.max(0, words)) * 1.1));
}

/** Pages and notes written since the last backup. */
export function unprotected(book: Book): number {
  return Math.max(0, book.pages.length + book.notes.length - book.meta.unitsAtLastBackup);
}

export function shouldNudge(book: Book, now: Date = new Date()): boolean {
  const n = unprotected(book);
  if (n === 0) return false;
  if (n >= 7) return true;
  const last = book.meta.lastBackupAt ? new Date(book.meta.lastBackupAt).getTime() : null;
  const first = book.pages.length ? Math.min(...book.pages.map((p) => new Date(p.createdAt).getTime())) : now.getTime();
  const since = last ?? first;
  return now.getTime() - since >= 14 * 86400000;
}

// ── An old page waiting on the shelf ─────────────────────────────────────
// About a week, a month and a season after a page is written, it is offered back once:
// "what do you think now?". Only if no margin note has been added since it reached that age,
// and only if the writer has not set that invitation aside. Never a notification.
export const RETURN_AGES = [
  { days: 7, until: 14, label: "a week ago" },
  { days: 30, until: 45, label: "a month ago" },
  { days: 90, until: 120, label: "a season ago" },
] as const;

export interface Returning {
  page: Page;
  days: number;
  label: string;
  key: string;
}

export function returningPage(book: Book, now: Date = new Date()): Returning | null {
  const aside = new Set(book.meta.setAside ?? []);
  const day = 86400000;
  const found: Returning[] = [];
  for (const p of book.pages) {
    const age = (now.getTime() - new Date(p.createdAt).getTime()) / day;
    for (const a of RETURN_AGES) {
      if (age < a.days || age >= a.until) continue;
      const key = `${p.id}:${a.days}`;
      if (aside.has(key)) continue;
      const since = new Date(p.createdAt).getTime() + a.days * day;
      const noted = book.notes.some((n) => n.pageId === p.id && new Date(n.createdAt).getTime() >= since);
      if (!noted) found.push({ page: p, days: a.days, label: a.label, key });
    }
  }
  // the oldest invitation first: a season-old page before a week-old one
  found.sort((x, y) => y.days - x.days || x.page.createdAt.localeCompare(y.page.createdAt));
  return found[0] ?? null;
}

// ── Counts a tester can choose to share ─────────────────────────────────
/** A plain-text summary of counts only. It never contains a word of the writing. */
export function shareableCounts(book: Book, now: Date = new Date()): string {
  const c = counters(book);
  const copied = book.pages.filter((p) => p.copied).length;
  const withPassage = book.pages.filter((p) => p.epigraph).length;
  const pointed = book.pages.filter((p) => p.title.trim()).length;
  const formed = book.pages.filter((p) => p.formId);
  const kept = formed.filter((p) => p.keptForm).length;
  const linked = book.pages.filter((p) => p.links?.length).length;
  const suits = [...suitTally(book.pages)].map(([s, n]) => `${s} ${n}`).join(", ") || "none";
  const forms = [...formTally(book.pages)].map(([f, t]) => `${f} ${t.written}`).join(", ") || "none";
  const first = book.pages.length ? book.pages.map((p) => p.createdAt).sort()[0].slice(0, 10) : "none";
  return [
    `Writing Room counts, ${now.toISOString().slice(0, 10)}`,
    `first page: ${first}`,
    `days written: ${c.days}`,
    `pages: ${c.pages} (with a point: ${pointed}; linked to an earlier page: ${linked})`,
    `typed words: ${c.words}`,
    `margin notes: ${c.notes}`,
    `volumes: ${c.volumes}`,
    `passages copied by hand: ${copied} of ${withPassage} pages with a passage`,
    `forms kept: ${kept} of ${formed.length}`,
    `moves answered: ${suits}`,
    `forms written: ${forms}`,
  ].join("\n");
}

/** Pages that link to this one. */
export function linkedFrom(book: Book, pageId: string): Page[] {
  return book.pages.filter((p) => p.links?.includes(pageId));
}

/** How many pages were written in each form, and how many of those kept it. */
export function formTally(pages: Page[]): Map<string, { written: number; kept: number }> {
  const m = new Map<string, { written: number; kept: number }>();
  for (const p of pages) {
    if (!p.formId) continue;
    const t = m.get(p.formId) ?? { written: 0, kept: 0 };
    t.written++;
    if (p.keptForm) t.kept++;
    m.set(p.formId, t);
  }
  return m;
}

/** How many pages answered each suit. */
export function suitTally(pages: Page[]): Map<string, number> {
  const m = new Map<string, number>();
  for (const p of pages) {
    if (!p.cardId) continue;
    const suit = p.cardId.split("-")[0];
    m.set(suit, (m.get(suit) ?? 0) + 1);
  }
  return m;
}
