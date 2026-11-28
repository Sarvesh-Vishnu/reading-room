// backup.ts — packing a book into a file, and unpacking it again.
// JSON is the full-fidelity backup (re-importable). Markdown is for reading and for
// taking your writing into other tools. Both are pure functions over a Book.
import { getCard, suitName } from "../content/cards";
import { emptyMeta, STORES, type Book, type Meta, type Page, type Volume } from "./types";

export const SCHEMA = 1;
export const APP = "the-writing-room";

export interface BackupFile {
  app: typeof APP;
  schema: typeof SCHEMA;
  exportedAt: string;
  book: Omit<Book, "meta"> & { meta: Omit<Meta, "draft"> & { draft: null } };
}

const byCreated = <T extends { id: string; createdAt?: string; boundAt?: string }>(a: T, b: T) =>
  (a.createdAt ?? a.boundAt ?? "").localeCompare(b.createdAt ?? b.boundAt ?? "") || a.id.localeCompare(b.id);

/** Records in a fixed order so the same book always exports to the same bytes. */
export function canonical(book: Book): Book {
  return {
    pages: [...book.pages].sort(byCreated),
    notes: [...book.notes].sort(byCreated),
    threads: [...book.threads].sort(byCreated),
    volumes: [...book.volumes].sort(byCreated),
    passages: [...book.passages].sort(byCreated),
    meta: book.meta,
  };
}

export function exportJson(book: Book, now: Date = new Date()): string {
  const c = canonical(book);
  const file: BackupFile = {
    app: APP,
    schema: SCHEMA,
    exportedAt: now.toISOString(),
    // the unfinished draft stays on this device; it is not part of the book yet
    book: { ...c, meta: { ...c.meta, draft: null } },
  };
  return JSON.stringify(file, null, 2) + "\n";
}

export type ParseResult = { ok: true; book: Book; exportedAt: string } | { ok: false; error: string };

export function parseBackup(text: string): ParseResult {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return { ok: false, error: "This file is not a Writing Room backup (it is not valid JSON)." };
  }
  if (!raw || typeof raw !== "object") return { ok: false, error: "This file is not a Writing Room backup." };
  const f = raw as Partial<BackupFile>;
  if (f.app !== APP) return { ok: false, error: "This file is not a Writing Room backup." };
  if (typeof f.schema !== "number") return { ok: false, error: "The backup has no schema version." };
  if (f.schema > SCHEMA)
    return { ok: false, error: `This backup was made by a newer version (schema ${f.schema}). Update this copy of the Writing Room first.` };
  if (f.schema < 1) return { ok: false, error: `Schema ${f.schema} is not supported.` };
  const b = f.book as Partial<Book> | undefined;
  if (!b) return { ok: false, error: "The backup has no book in it." };
  for (const s of STORES) {
    if (!Array.isArray(b[s])) return { ok: false, error: `The backup is missing its ${s}.` };
    for (const r of b[s] as { id?: unknown }[])
      if (!r || typeof r.id !== "string") return { ok: false, error: `A record in ${s} has no id.` };
  }
  const book: Book = {
    pages: b.pages!,
    notes: b.notes!,
    threads: b.threads!,
    volumes: b.volumes!,
    passages: b.passages!,
    meta: { ...emptyMeta(), ...(b.meta ?? {}), id: "meta", draft: null },
  };
  return { ok: true, book, exportedAt: String(f.exportedAt ?? "") };
}

export interface MergeStats {
  added: number;
  updated: number;
  unchanged: number;
  byStore: Record<string, { added: number; updated: number }>;
}

type Rec = { id: string; updatedAt?: string; boundAt?: string };
const stamp = (r: Rec) => r.updatedAt ?? r.boundAt ?? "";

/** Merge by id. The newer updatedAt wins; nothing is ever deleted by an import. */
export function mergeBooks(local: Book, incoming: Book): { book: Book; stats: MergeStats } {
  const stats: MergeStats = { added: 0, updated: 0, unchanged: 0, byStore: {} };
  const out = { ...local } as Book;
  for (const s of STORES) {
    const map = new Map<string, Rec>((local[s] as Rec[]).map((r) => [r.id, r]));
    const tally = { added: 0, updated: 0 };
    for (const r of incoming[s] as Rec[]) {
      const have = map.get(r.id);
      if (!have) {
        map.set(r.id, r);
        tally.added++;
      } else if (stamp(r) > stamp(have)) {
        map.set(r.id, r);
        tally.updated++;
      } else stats.unchanged++;
    }
    stats.added += tally.added;
    stats.updated += tally.updated;
    stats.byStore[s] = tally;
    (out as unknown as Record<string, Rec[]>)[s] = [...map.values()];
  }
  const newerMeta = incoming.meta.updatedAt > local.meta.updatedAt ? incoming.meta : local.meta;
  out.meta = {
    ...newerMeta,
    id: "meta",
    draft: local.meta.draft,
    theme: local.meta.theme,
    lastBackupAt: maxIso(local.meta.lastBackupAt, incoming.meta.lastBackupAt),
  };
  return { book: canonical(out), stats };
}

function maxIso(a: string | null, b: string | null): string | null {
  if (!a) return b;
  if (!b) return a;
  return a > b ? a : b;
}

// ── Markdown ────────────────────────────────────────────────────────────

const yaml = (s: string) => JSON.stringify(s); // a JSON string is valid YAML

function pageMd(book: Book, p: Page, chapter: string | null): string {
  const card = p.cardId ? getCard(p.cardId) : undefined;
  const lines = [
    "---",
    `title: ${yaml(p.title || firstLine(p.body))}`,
    `date: ${p.createdAt.slice(0, 10)}`,
    ...(chapter ? [`chapter: ${yaml(chapter)}`] : []),
    ...(card ? [`card: ${yaml(`${suitName(card.suit)}: ${card.text}`)}`] : []),
    ...(p.epigraph ? [`passage: ${yaml(`${p.epigraph.title}, ${p.epigraph.source}`)}`] : []),
    `words: ${p.typedWords}`,
    ...(p.links?.length
      ? [`links: [${p.links.map((id) => book.pages.find((x) => x.id === id)).filter((x): x is Page => !!x).map((x) => yaml(x.title || firstLine(x.body))).join(", ")}]`]
      : []),
    "---",
    "",
  ];
  if (p.epigraph) {
    const src = p.epigraph.url ? `[${p.epigraph.source}](${p.epigraph.url})` : p.epigraph.source;
    lines.push(...p.epigraph.text.split("\n").map((l) => `> ${l}`), ">", `> ${src}`, "");
  }
  if (card) lines.push(`*${card.text}*`, "");
  lines.push(p.body.trim(), "");
  const notes = book.notes.filter((n) => n.pageId === p.id).sort(byCreated);
  if (notes.length) {
    lines.push("**Margin notes**", "");
    for (const n of notes) lines.push(`- ${n.createdAt.slice(0, 10)}: ${n.body.trim().replace(/\n+/g, " ")}`);
    lines.push("");
  }
  return lines.join("\n");
}

/** A title for an untitled page: its first sentence, or its first words cut at a word boundary. */
export function firstLine(body: string): string {
  const l = (body.trim().split("\n")[0] ?? "").trim();
  if (!l) return "Untitled page";
  const sentence = l.match(/^.+?[.?!](?=\s|$)/)?.[0];
  if (sentence && sentence.length <= 80) return sentence;
  if (l.length <= 64) return l;
  const cut = l.slice(0, 64);
  return cut.slice(0, Math.max(cut.lastIndexOf(" "), 30)).replace(/[\s,;:]+$/, "") + "…";
}

export function exportMarkdown(book: Book, now: Date = new Date()): string {
  const c = canonical(book);
  const parts: string[] = [`# My book`, "", `Packed from the Writing Room on ${now.toISOString().slice(0, 10)}.`, ""];
  const threadName = (id: string | null) => c.threads.find((t) => t.id === id)?.name ?? null;
  for (const v of c.volumes) {
    parts.push(`## Volume: ${v.title}`, "", v.synthesis.trim(), "");
    for (const id of v.pageIds) {
      const p = c.pages.find((x) => x.id === id);
      if (p) parts.push(pageMd(c, p, v.title));
    }
  }
  const boundIds = new Set(c.volumes.flatMap((v) => v.pageIds));
  for (const t of c.threads) {
    const pages = c.pages.filter((p) => p.threadId === t.id && !boundIds.has(p.id));
    if (!pages.length) continue;
    parts.push(`## Chapter: ${t.name}`, "");
    for (const p of pages) parts.push(pageMd(c, p, t.name));
  }
  const loose = c.pages.filter((p) => !p.threadId && !boundIds.has(p.id));
  if (loose.length) {
    parts.push(`## Loose pages`, "");
    for (const p of loose) parts.push(pageMd(c, p, threadName(p.threadId)));
  }
  return parts.join("\n");
}

export function backupFilename(ext: "json" | "md", now: Date = new Date()): string {
  return `book-${now.toISOString().slice(0, 10)}.${ext}`;
}

// ── A volume as an essay draft ──────────────────────────────────────────
// The synthesis is the body and the thesis the standfirst. The passages the pages answered are
// quoted with their sources, and a closing Notes section lists the dated pages and their points.
// The counter-argument is not exported as text: it is shown beside the export as a check.

function volumePages(volume: Volume, book: Book): Page[] {
  return volume.pageIds.map((id) => book.pages.find((p) => p.id === id)).filter((p): p is Page => !!p);
}

function quotedPassages(pages: Page[]) {
  const seen = new Set<string>();
  const out: NonNullable<Page["epigraph"]>[] = [];
  for (const p of pages) {
    if (!p.epigraph) continue;
    const k = p.epigraph.passageId ?? p.epigraph.text;
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(p.epigraph);
  }
  return out;
}

export function exportEssay(volume: Volume, book: Book): string {
  const pages = volumePages(volume, book);
  const lines = [`# ${volume.title}`, ""];
  if (volume.thesis) lines.push(`*${volume.thesis}*`, "");
  lines.push(volume.synthesis.trim(), "");
  const quotes = quotedPassages(pages);
  if (quotes.length) {
    lines.push("## Passages", "");
    for (const e of quotes) {
      lines.push(...e.text.split("\n").map((l) => `> ${l}`), ">", `> ${e.url ? `[${e.source}](${e.url})` : e.source}`, "");
    }
  }
  if (pages.length) {
    lines.push("## Notes", "", "This essay grew from these pages:", "");
    for (const p of pages) lines.push(`- ${p.createdAt.slice(0, 10)}: ${p.title || firstLine(p.body)}`);
    lines.push("");
  }
  return lines.join("\n");
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** The same draft as simple HTML, for pasting into Substack or a blog editor with formatting. */
export function essayHtml(volume: Volume, book: Book): string {
  const pages = volumePages(volume, book);
  const paras = (t: string) => t.trim().split(/\n{2,}/).map((x) => `<p>${esc(x).replace(/\n/g, "<br>")}</p>`).join("");
  let h = `<h1>${esc(volume.title)}</h1>`;
  if (volume.thesis) h += `<p><em>${esc(volume.thesis)}</em></p>`;
  h += paras(volume.synthesis);
  const quotes = quotedPassages(pages);
  if (quotes.length) {
    h += "<h2>Passages</h2>";
    for (const e of quotes) {
      const src = e.url ? `<a href="${esc(e.url)}">${esc(e.source)}</a>` : esc(e.source);
      h += `<blockquote><p>${esc(e.text)}</p><p>${src}</p></blockquote>`;
    }
  }
  if (pages.length) {
    h += "<h2>Notes</h2><p>This essay grew from these pages:</p><ul>";
    for (const p of pages) h += `<li>${p.createdAt.slice(0, 10)}: ${esc(p.title || firstLine(p.body))}</li>`;
    h += "</ul>";
  }
  return h;
}

export function essayFilename(volume: Volume): string {
  const slug = volume.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "essay";
  return `${slug}.md`;
}
