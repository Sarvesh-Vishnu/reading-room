import "fake-indexeddb/auto";
import { describe, expect, it } from "vitest";
import { exportJson, exportMarkdown, mergeBooks, parseBackup } from "./backup";
import { loadBook, writeBook, put } from "./db";
import { counters, shelf, shouldNudge, spineWidth } from "./stats";
import { emptyBook, type Book, type Page } from "./types";
import { countWords, growthWords } from "./words";

const page = (id: string, over: Partial<Page> = {}): Page => ({
  id,
  createdAt: "2026-11-20T10:00:00.000Z",
  updatedAt: "2026-11-20T10:00:00.000Z",
  title: "",
  threadId: null,
  epigraph: { passageId: "preamble", title: "The Preamble", source: "Constitution of India, 1950", text: "We, the people" },
  cardId: "steelman-1",
  body: "One two three.",
  typedWords: 3,
  copied: true,
  ...over,
});

function sample(): Book {
  const b = emptyBook();
  b.threads.push({ id: "t1", name: "On fraternity", createdAt: "2026-11-19T00:00:00.000Z", updatedAt: "2026-11-19T00:00:00.000Z" });
  b.pages.push(page("p2", { createdAt: "2026-11-21T10:00:00.000Z", threadId: "t1" }), page("p1"));
  b.notes.push({ id: "n1", pageId: "p1", createdAt: "2026-11-25T09:00:00.000Z", updatedAt: "2026-11-25T09:00:00.000Z", body: "I no longer think this.", typedWords: 5 });
  return b;
}

describe("word counting", () => {
  it("counts words, including contractions and hyphens, in any script", () => {
    expect(countWords("It's a well-made page.")).toBe(3 + 1);
    expect(countWords("   ")).toBe(0);
    expect(countWords("நான் எழுதுகிறேன்")).toBe(2);
    expect(countWords("मैं लिखता हूँ")).toBe(3);
  });
  it("does not let pasted words grow the book", () => {
    expect(growthWords("my own words and a pasted quote here", 4)).toBe(4);
    expect(growthWords("short", 10)).toBe(0);
  });
});

describe("titles", () => {
  it("uses the first sentence, or cuts at a word boundary", async () => {
    const { firstLine } = await import("./backup");
    expect(firstLine("Nehru speaks of a pledge. That qualifier matters.")).toBe("Nehru speaks of a pledge.");
    expect(firstLine("word ".repeat(30)).endsWith("word…")).toBe(true);
    expect(firstLine("one two three four five six seven eight nine ten eleven twelve thirteen fourteen")).toBe("one two three four five six seven eight nine ten eleven twelve…");
    expect(firstLine("   ")).toBe("Untitled page");
  });
});

describe("backup", () => {
  it("round-trips to identical bytes", () => {
    const now = new Date("2026-11-26T12:00:00.000Z");
    const a = exportJson(sample(), now);
    const parsed = parseBackup(a);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(exportJson(parsed.book, now)).toBe(a);
  });
  it("does not export the unfinished draft", () => {
    const b = sample();
    b.meta.draft = { epigraph: null, copied: false, cardId: null, redrawn: false, body: "secret", pastedWords: 0, title: "", threadId: null, newThread: "" };
    expect(exportJson(b)).not.toContain("secret");
  });
  it("rejects files that are not backups, or from a newer schema", () => {
    expect(parseBackup("nope").ok).toBe(false);
    expect(parseBackup(JSON.stringify({ app: "other", schema: 1 })).ok).toBe(false);
    const newer = JSON.parse(exportJson(sample()));
    newer.schema = 2;
    const r = parseBackup(JSON.stringify(newer));
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toMatch(/newer version/);
    const broken = JSON.parse(exportJson(sample()));
    delete broken.book.notes;
    expect(parseBackup(JSON.stringify(broken)).ok).toBe(false);
  });
  it("merges by id: newer wins, nothing duplicated, nothing deleted", () => {
    const local = sample();
    const incoming = sample();
    incoming.pages[0] = { ...incoming.pages[0], body: "edited later", updatedAt: "2026-11-30T00:00:00.000Z" };
    incoming.pages.push(page("p3"));
    local.pages.push(page("p-local-only"));
    const older = { ...local.notes[0], body: "older", updatedAt: "2026-01-01T00:00:00.000Z" };
    incoming.notes = [older];
    const { book, stats } = mergeBooks(local, incoming);
    expect(book.pages.map((p) => p.id).sort()).toEqual(["p-local-only", "p1", "p2", "p3"]);
    expect(book.pages.find((p) => p.id === "p2")!.body).toBe("edited later");
    expect(book.notes[0].body).toBe("I no longer think this.");
    expect(stats.added).toBe(1);
    expect(stats.updated).toBe(1);
    const again = mergeBooks(book, incoming);
    expect(again.stats.added + again.stats.updated).toBe(0);
  });
  it("writes readable markdown with frontmatter, chapters and margin notes", () => {
    const md = exportMarkdown(sample(), new Date("2026-11-26T00:00:00Z"));
    expect(md).toContain("## Chapter: On fraternity");
    expect(md).toContain("## Loose pages");
    expect(md).toContain('chapter: "On fraternity"');
    expect(md).toContain("> We, the people");
    expect(md).toContain("- 2026-11-25: I no longer think this.");
  });
});

describe("indexeddb", () => {
  it("stores and reloads a whole book", async () => {
    await writeBook(sample());
    await put("pages", page("p9"));
    const b = await loadBook();
    expect(b.pages.map((p) => p.id).sort()).toEqual(["p1", "p2", "p9"]);
    expect(b.notes).toHaveLength(1);
    expect(b.threads[0].name).toBe("On fraternity");
  });
});

describe("shelf and counters", () => {
  it("counts typed words across pages and notes and distinct days", () => {
    const c = counters(sample());
    expect(c).toMatchObject({ words: 11, pages: 2, notes: 1, days: 3 });
  });
  it("lays out chapters and loose pages; spines grow with words", () => {
    const s = shelf(sample(), new Date("2026-11-25T12:00:00"));
    expect(s.map((i) => i.kind)).toEqual(["chapter", "loose"]);
    expect(s[1].touchedToday).toBe(true);
    expect(spineWidth(0)).toBe(16);
    expect(spineWidth(400)).toBeGreaterThan(spineWidth(100));
    expect(spineWidth(1e9)).toBe(84);
  });
  it("nudges for a backup after seven unprotected entries or two weeks", () => {
    const b = sample();
    expect(shouldNudge(b, new Date("2026-11-22T00:00:00Z"))).toBe(false);
    expect(shouldNudge(b, new Date("2026-12-10T00:00:00Z"))).toBe(true);
    for (let i = 0; i < 6; i++) b.pages.push(page(`x${i}`));
    expect(shouldNudge(b, new Date("2026-11-22T00:00:00Z"))).toBe(true);
    b.meta.unitsAtLastBackup = b.pages.length + b.notes.length;
    expect(shouldNudge(b, new Date("2026-11-22T00:00:00Z"))).toBe(false);
  });
});

describe("forms and the ladder in a book", () => {
  it("tallies forms written and kept", async () => {
    const { formTally } = await import("./stats");
    const t = formTally([
      page("a", { formId: "fifty", keptForm: true }),
      page("b", { formId: "fifty", keptForm: false }),
      page("c"),
    ]);
    expect(t.get("fifty")).toEqual({ written: 2, kept: 1 });
    expect(t.size).toBe(1);
  });
  it("keeps older books valid: records without the new fields round-trip and merge", () => {
    const b = sample(); // no formId, question, thesis anywhere
    const parsed = parseBackup(exportJson(b));
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    const withNew = sample();
    withNew.threads[0] = { ...withNew.threads[0], question: "Who keeps the record?", updatedAt: "2026-12-01T00:00:00.000Z" };
    const { book } = mergeBooks(parsed.book, withNew);
    expect(book.threads[0].question).toBe("Who keeps the record?");
  });
});
