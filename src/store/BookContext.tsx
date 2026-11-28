// BookContext.tsx — the book in memory, mirrored to IndexedDB on every change.
import { useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { drawCard, type Genre } from "../content/cards";
import { drawForm, getForm, windowStatus } from "../content/forms";
import * as db from "./db";
import { BookCtx } from "./ctx";
import { keepBackupFile } from "./backupFile";
import { mergeBooks, type MergeStats } from "./backup";
import { emptyBook, type Book, type CustomPassage, type Draft, type Meta, type Note, type Page, type Thread, type Volume } from "./types";
import { countWords, newId } from "./words";

const now = () => new Date().toISOString();

export interface BindPageInput {
  draft: Draft;
  typedWords: number;
}

interface Api {
  book: Book;
  ready: boolean;
  error: string | null;
  persisted: boolean | null;
  setTheme(t: Meta["theme"]): void;
  saveDraft(d: Draft | null): void;
  setAside(key: string): void;
  draw(genre?: Genre | null): string;
  drawForm(avoid?: string[]): string;
  bindPage(i: BindPageInput): Promise<Page>;
  updatePage(p: Page): Promise<void>;
  addNote(pageId: string, body: string, typedWords: number): Promise<Note>;
  addPassage(p: Omit<CustomPassage, "id" | "createdAt" | "updatedAt">): Promise<CustomPassage>;
  createThread(name: string, question?: string): Promise<Thread>;
  updateThread(t: Thread): Promise<void>;
  bindVolume(threadId: string, title: string, synthesis: string, typedWords: number, frame: VolumeFrame): Promise<Volume>;
  markBackedUp(): void;
  importBook(incoming: Book): Promise<MergeStats>;
}

export interface VolumeFrame {
  thesis: string;
  question: string;
  counter: string;
}

const Ctx = BookCtx as React.Context<Api | null>;

export function BookProvider({ children }: { children: ReactNode }) {
  const [book, setBook] = useState<Book>(emptyBook);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [persisted, setPersisted] = useState<boolean | null>(null);
  const ref = useRef(book);
  ref.current = book;

  useEffect(() => {
    db.loadBook()
      .then((b) => {
        setBook(b);
        setReady(true);
        if (b.pages.length) db.requestPersistence().then(setPersisted);
      })
      .catch((e: unknown) => {
        setError(
          "This browser will not let the Writing Room store anything (private browsing can do this). " +
            "You can still write, but nothing will be kept after you close the tab. " +
            String((e as Error)?.message ?? ""),
        );
        setReady(true);
      });
  }, []);

  const keepFile = (b: Book) => {
    keepBackupFile(b).catch(() => { /* the file is a convenience; the book is already saved */ });
  };
  const fail = (e: unknown) => setError("Could not save to this browser: " + String((e as Error)?.message ?? e));

  const writeMeta = useCallback((patch: Partial<Meta>) => {
    const meta: Meta = { ...ref.current.meta, ...patch, updatedAt: now() };
    const next = { ...ref.current, meta };
    ref.current = next;
    setBook(next);
    db.putMeta(meta).catch(fail);
  }, []);

  const api = useMemo<Api>(() => {
    const createThread = async (name: string, question?: string): Promise<Thread> => {
      const t: Thread = { id: newId("t"), name: name.trim(), createdAt: now(), updatedAt: now() };
      if (question?.trim()) t.question = question.trim();
      await db.put("threads", t);
      const next = { ...ref.current, threads: [...ref.current.threads, t] };
      ref.current = next;
      setBook(next);
      return t;
    };
    return {
      book,
      ready,
      error,
      persisted,
      setTheme: (theme) => writeMeta({ theme }),
      saveDraft: (draft) => writeMeta({ draft }),
      setAside: (key) => writeMeta({ setAside: [...(ref.current.meta.setAside ?? []), key].slice(-500) }),
      draw: (genre = null) => {
        const card = drawCard(ref.current.meta.cardHistory, Math.random, undefined, genre);
        writeMeta({ cardHistory: [...ref.current.meta.cardHistory, card.id].slice(-200) });
        return card.id;
      },
      drawForm: (avoid = []) => {
        const history = ref.current.meta.formHistory ?? [];
        const form = drawForm(history, ref.current.pages.length, Math.random, avoid);
        writeMeta({ formHistory: [...history, form.id].slice(-200) });
        return form.id;
      },
      async updateThread(t) {
        const thread = { ...t, updatedAt: now() };
        await db.put("threads", thread);
        const next = { ...ref.current, threads: ref.current.threads.map((x) => (x.id === t.id ? thread : x)) };
        ref.current = next;
        setBook(next);
      },
      createThread,
      async bindPage({ draft, typedWords }) {
        let threadId = draft.threadId;
        if (!threadId && draft.newThread.trim()) threadId = (await createThread(draft.newThread, draft.newThreadQuestion)).id;
        const form = getForm(draft.formId);
        const ts = now();
        const page: Page = {
          id: newId("p"),
          createdAt: ts,
          updatedAt: ts,
          title: draft.title.trim(),
          threadId,
          epigraph: draft.epigraph,
          cardId: draft.cardId,
          ...(form ? { formId: form.id, keptForm: windowStatus(countWords(draft.body), form).state === "in" } : {}),
          ...(draft.links?.length ? { links: draft.links } : {}),
          body: draft.body.trim(),
          typedWords,
          copied: !!draft.copied,
        };
        await db.put("pages", page);
        const first = ref.current.pages.length === 0;
        const next = { ...ref.current, pages: [...ref.current.pages, page] };
        ref.current = next;
        setBook(next);
        writeMeta({ draft: null });
        keepFile(ref.current);
        if (first || persisted === null) db.requestPersistence().then(setPersisted);
        return page;
      },
      async updatePage(p) {
        const page = { ...p, updatedAt: now() };
        await db.put("pages", page);
        const next = { ...ref.current, pages: ref.current.pages.map((x) => (x.id === p.id ? page : x)) };
        ref.current = next;
        setBook(next);
      },
      async addNote(pageId, body, typedWords) {
        const ts = now();
        const n: Note = { id: newId("n"), pageId, createdAt: ts, updatedAt: ts, body: body.trim(), typedWords };
        await db.put("notes", n);
        const next = { ...ref.current, notes: [...ref.current.notes, n] };
        ref.current = next;
        setBook(next);
        keepFile(next);
        return n;
      },
      async addPassage(p) {
        const ts = now();
        const c: CustomPassage = { ...p, id: newId("own"), createdAt: ts, updatedAt: ts };
        await db.put("passages", c);
        const next = { ...ref.current, passages: [...ref.current.passages, c] };
        ref.current = next;
        setBook(next);
        return c;
      },
      async bindVolume(threadId, title, synthesis, typedWords, frame) {
        const ts = now();
        const pageIds = ref.current.pages
          .filter((p) => p.threadId === threadId)
          .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
          .map((p) => p.id);
        const v: Volume = {
          id: newId("v"), threadId, title: title.trim(), synthesis: synthesis.trim(),
          thesis: frame.thesis.trim(), question: frame.question.trim(), counter: frame.counter.trim(),
          typedWords, pageIds, boundAt: ts, updatedAt: ts,
        };
        await db.put("volumes", v);
        const next = { ...ref.current, volumes: [...ref.current.volumes, v] };
        ref.current = next;
        setBook(next);
        keepFile(next);
        return v;
      },
      markBackedUp: () =>
        writeMeta({ lastBackupAt: now(), unitsAtLastBackup: ref.current.pages.length + ref.current.notes.length }),
      async importBook(incoming) {
        const { book: merged, stats } = mergeBooks(ref.current, incoming);
        await db.writeBook(merged);
        ref.current = merged;
        setBook(merged);
        return stats;
      },
    };
  }, [book, ready, error, persisted, writeMeta]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useBook(): Api {
  const c = useContext(Ctx);
  if (!c) throw new Error("useBook outside BookProvider");
  return c;
}
