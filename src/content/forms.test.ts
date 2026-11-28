import { describe, expect, it } from "vitest";
import { drawCard, getCard, SUITS_FOR } from "./cards";
import { drawForm, FORMS, getForm, openFamilies, windowLine, windowStatus } from "./forms";
import { ALL_PASSAGES } from "./passages";

function seeded(seed: number) {
  return () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);
}

describe("forms", () => {
  it("has unique ids, sensible windows, and all three families", () => {
    expect(new Set(FORMS.map((f) => f.id)).size).toBe(FORMS.length);
    for (const f of FORMS) expect(f.min).toBeLessThanOrEqual(f.max);
    expect(new Set(FORMS.map((f) => f.family))).toEqual(new Set(["short", "paragraph", "voices"]));
  });

  it("opens families as the book grows: short, then paragraph, then voices", () => {
    expect(openFamilies(0)).toEqual(["short"]);
    expect(openFamilies(6)).toEqual(["short"]);
    expect(openFamilies(7)).toEqual(["short", "paragraph"]);
    expect(openFamilies(19)).toEqual(["short", "paragraph"]);
    expect(openFamilies(20)).toEqual(["short", "paragraph", "voices"]);
  });

  it("draws only open families, and never the same form twice in a row", () => {
    const rng = seeded(11);
    const h: string[] = [];
    for (let page = 0; page < 40; page++) {
      const f = drawForm(h, page, rng);
      expect(openFamilies(page)).toContain(f.family);
      if (h.length) expect(f.id).not.toBe(h[h.length - 1]);
      h.push(f.id);
    }
    expect(h.slice(0, 7).every((id) => getForm(id)!.family === "short")).toBe(true);
    expect(h.slice(20).some((id) => getForm(id)!.family === "voices")).toBe(true);
  });

  it("respects avoid, so a form does not repeat the card's move", () => {
    const rng = seeded(5);
    for (let i = 0; i < 30; i++) expect(drawForm([], 0, rng, ["three-questions"]).id).not.toBe("three-questions");
  });

  it("reports the word window gently", () => {
    const fifty = getForm("fifty")!;
    expect(windowStatus(50, fifty)).toEqual({ state: "in", delta: 0 });
    expect(windowLine(38, fifty)).toBe("12 words to go");
    expect(windowLine(49, fifty)).toBe("1 word to go");
    expect(windowLine(90, fifty)).toBe("40 over");
    const para = getForm("one-paragraph")!;
    expect(windowLine(150, para)).toBe("in the window");
  });
});

describe("moves fit the passage", () => {
  it("never draws Falsify or Steelman for a poem or a story", () => {
    const rng = seeded(9);
    const h: string[] = [];
    for (let i = 0; i < 60; i++) {
      const c = drawCard(h, rng, undefined, "poem");
      expect(SUITS_FOR.poem).toContain(c.suit);
      h.push(c.id);
    }
    expect(h.some((id) => getCard(id)!.suit === "falsify")).toBe(false);
  });
  it("gives every library passage a genre", () => {
    for (const p of ALL_PASSAGES) expect(p.genre, p.id).toBeTruthy();
    expect(ALL_PASSAGES.find((p) => p.id === "frost")!.genre).toBe("poem");
  });
});

describe("a passage shared in from another app", () => {
  it("keeps the words, strips a trailing address and quotes, and offers the source", async () => {
    const { fromShared } = await import("../screens/Today");
    const r = fromShared({ text: "“The unexamined life is not worth living.” https://www.example.org/apology", title: "Apology", url: "", at: "" });
    expect(r.text).toBe("The unexamined life is not worth living.");
    expect(r.source).toBe("Apology, example.org");
    expect(fromShared(null)).toEqual({ text: "", title: "", source: "" });
    expect(fromShared({ text: "Just words", title: "", url: "https://x.test/a", at: "" }).source).toBe("x.test");
  });
});
