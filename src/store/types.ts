// types.ts — everything a book holds. This is also the export schema (schema 1);
// README.md documents it for anyone building on their own copy.

export interface Epigraph {
  passageId: string | null;
  title: string;
  source: string;
  text: string;
  /** optional link to check the wording; absent in books made before it existed */
  url?: string;
}

export interface Page {
  id: string;
  createdAt: string; // ISO
  updatedAt: string;
  /** The page's point, in one sentence. Empty means "no point yet". */
  title: string;
  threadId: string | null;
  epigraph: Epigraph | null;
  cardId: string | null;
  /** The form the page was written in (forms.ts), and whether it was inside the word window when bound. */
  formId?: string | null;
  keptForm?: boolean;
  /** Earlier pages this one answers, agrees with or argues against (ids). */
  links?: string[];
  body: string;
  /** Words the writer typed (pasted text excluded). This is what grows the book. */
  typedWords: number;
  /** The passage was copied by hand before writing. Nothing about speed or accuracy is kept. */
  copied: boolean;
}

export interface Note {
  id: string;
  pageId: string;
  createdAt: string;
  updatedAt: string;
  body: string;
  typedWords: number;
}

export interface Thread {
  id: string;
  name: string;
  /** The question this chapter is trying to answer. */
  question?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Volume {
  id: string;
  threadId: string;
  title: string;
  synthesis: string;
  /** Written before the synthesis: the claim, the question it answers, the strongest objection. */
  thesis?: string;
  question?: string;
  counter?: string;
  typedWords: number;
  pageIds: string[];
  boundAt: string;
  updatedAt: string;
}

export interface CustomPassage {
  id: string;
  title: string;
  source: string;
  text: string;
  createdAt: string;
  updatedAt: string;
}

export interface Draft {
  epigraph: Epigraph | null;
  copied: boolean;
  cardId: string | null;
  redrawn: boolean;
  formId?: string | null;
  formRedrawn?: boolean;
  links?: string[];
  body: string;
  pastedWords: number;
  title: string;
  threadId: string | null;
  newThread: string;
  newThreadQuestion?: string;
}

export interface Meta {
  id: "meta";
  updatedAt: string;
  theme: "system" | "light" | "dark";
  cardHistory: string[];
  formHistory?: string[];
  /** "pageId:days" pairs the writer set aside on the shelf, so the same invitation does not return. */
  setAside?: string[];
  lastBackupAt: string | null;
  /** count of pages + notes at the last backup, to say how much is unprotected */
  unitsAtLastBackup: number;
  draft: Draft | null;
}

export interface Book {
  pages: Page[];
  notes: Note[];
  threads: Thread[];
  volumes: Volume[];
  passages: CustomPassage[];
  meta: Meta;
}

export const STORES = ["pages", "notes", "threads", "volumes", "passages"] as const;
export type StoreName = (typeof STORES)[number];

export function emptyMeta(): Meta {
  return {
    id: "meta",
    updatedAt: new Date(0).toISOString(),
    theme: "system",
    cardHistory: [],
    lastBackupAt: null,
    unitsAtLastBackup: 0,
    draft: null,
  };
}

export function emptyBook(): Book {
  return { pages: [], notes: [], threads: [], volumes: [], passages: [], meta: emptyMeta() };
}
