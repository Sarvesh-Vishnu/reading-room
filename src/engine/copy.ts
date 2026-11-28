// copy.ts — the pure half of the copy step. Copying is a slow read-through, not a test:
// nothing here measures speed or accuracy. Typographic marks a keyboard cannot easily make
// (curly quotes, en and em dashes, odd spaces) accept their plain form.

const EQUIV: Record<string, string> = {
  "‘": "'", "’": "'", "‚": "'", "′": "'",
  "“": '"', "”": '"', "„": '"', "″": '"',
  "–": "-", "—": "-", "−": "-",
  " ": " ", " ": " ", " ": " ",
};

/** Does the typed character count as the expected one? */
export function charsMatch(expected: string, typed: string): boolean {
  if (expected === typed) return true;
  return (EQUIV[expected] ?? expected) === (EQUIV[typed] ?? typed);
}

/** Prepare a passage for copying: one space between words, no stray whitespace. */
export function normaliseForCopy(text: string): string {
  return text.replace(/…/g, "...").replace(/\s+/g, " ").trim();
}

