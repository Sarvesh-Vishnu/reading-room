// forms.ts — the shape of each day's writing. A card gives the thinking move; a form gives
// the shape to write it in, with a word window. Constraints are gentle: shown, never enforced.
// Drawn from the elements-of-writing standard: the sentence (a person as the subject, needless
// words cut), the paragraph (one job, unity), and audience (who you are writing for).
//
// WORDING: every name and instruction below is a draft by Claude for the owner to edit.

export type FormFamily = "short" | "paragraph" | "voices";

export interface Form {
  id: string;
  family: FormFamily;
  name: string;
  /** "as a letter to someone this affects", used after the move: "Steelman · as …" */
  as: string;
  instruction: string;
  min: number;
  max: number;
}

export const FORMS: Form[] = [
  { id: "one-sentence", family: "short", name: "One sentence", as: "in one sentence",
    instruction: "Say it in one sentence, with a person as the subject.", min: 1, max: 40 },
  { id: "fifty", family: "short", name: "Exactly fifty words", as: "in exactly fifty words",
    instruction: "Use exactly fifty words. Cutting to fit is the exercise.", min: 50, max: 50 },
  { id: "three-questions", family: "short", name: "Three questions", as: "as three questions",
    instruction: "Write three questions it raises, then answer the hardest one.", min: 60, max: 150 },
  { id: "one-paragraph", family: "paragraph", name: "One paragraph, one job", as: "in one paragraph",
    instruction: "Write one paragraph that does one job. Say the job to yourself first.", min: 120, max: 200 },
  { id: "claim-evidence-counter", family: "paragraph", name: "Claim, evidence, counter", as: "as claim, evidence and counter",
    instruction: "Make a claim, give your evidence, then name the best objection and answer it.", min: 150, max: 250 },
  { id: "letter", family: "voices", name: "A letter", as: "as a letter to someone this affects",
    instruction: "Write to one person this affects. Name them, or name who they are.", min: 100, max: 220 },
  { id: "dialogue", family: "voices", name: "A dialogue", as: "as a dialogue with the author",
    instruction: "Write a short dialogue between you and the author. Let them answer back.", min: 100, max: 220 },
  { id: "twelve", family: "voices", name: "For a twelve-year-old", as: "for a twelve-year-old",
    instruction: "Explain it so a twelve-year-old could follow, with no word they would need to look up.", min: 80, max: 160 },
];

export function getForm(id: string | null | undefined): Form | undefined {
  return id ? FORMS.find((f) => f.id === id) : undefined;
}

/** Which families are open, by how many pages the book already has. */
export function openFamilies(pageCount: number): FormFamily[] {
  if (pageCount < 7) return ["short"];
  if (pageCount < 20) return ["short", "paragraph"];
  return ["short", "paragraph", "voices"];
}

/**
 * Draw the next form.
 * - Only families open at this point in the book (short first, then paragraph, then voices).
 * - Never the form drawn last.
 * - Prefer the form drawn least often; `avoid` drops forms that would repeat the card's move.
 */
export function drawForm(
  history: string[],
  pageCount: number,
  rng: () => number = Math.random,
  avoid: string[] = [],
): Form {
  const families = openFamilies(pageCount);
  const last = history[history.length - 1];
  let pool = FORMS.filter((f) => families.includes(f.family) && f.id !== last && !avoid.includes(f.id));
  if (!pool.length) pool = FORMS.filter((f) => families.includes(f.family));
  const count = (id: string) => history.filter((h) => h === id).length;
  const least = Math.min(...pool.map((f) => count(f.id)));
  const candidates = pool.filter((f) => count(f.id) === least);
  return candidates[Math.floor(rng() * candidates.length) % candidates.length];
}

export type WindowState = "under" | "in" | "over";

export function windowStatus(words: number, form: Form): { state: WindowState; delta: number } {
  if (words < form.min) return { state: "under", delta: form.min - words };
  if (words > form.max) return { state: "over", delta: words - form.max };
  return { state: "in", delta: 0 };
}

export function windowLine(words: number, form: Form): string {
  const s = windowStatus(words, form);
  if (s.state === "in") return "in the window";
  if (s.state === "under") return `${s.delta.toLocaleString()} ${s.delta === 1 ? "word" : "words"} to go`;
  return `${s.delta.toLocaleString()} over`;
}

export function windowLabel(form: Form): string {
  return form.min === form.max ? `${form.min} words` : `${form.min}–${form.max} words`;
}
