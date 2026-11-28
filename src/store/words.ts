// words.ts — counting words, and deciding which ones grow the book.

export function countWords(text: string): number {
  const m = text.trim().match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}'’\-]*/gu);
  return m ? m.length : 0;
}

/**
 * Words that count toward growth: everything in the text minus what arrived by paste or drop.
 * Conservative on purpose. If pasted text is later deleted, it still is not counted back.
 */
export function growthWords(body: string, pastedWords: number): number {
  return Math.max(0, countWords(body) - Math.max(0, pastedWords));
}

export function newId(prefix: string): string {
  const r = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now().toString(36)}-${r}`;
}

/** Local calendar day, "2026-11-26". */
export function dayKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
