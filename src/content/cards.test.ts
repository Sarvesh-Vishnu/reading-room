import { describe, expect, it } from "vitest";
import { DECK, SUITS, drawCard, getCard } from "./cards";
import { ALL_PASSAGES, passageForDay } from "./passages";

function seeded(seed: number) {
  return () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);
}

describe("prompt cards", () => {
  it("has six cards in each of seven suits with unique ids", () => {
    expect(SUITS).toHaveLength(7);
    expect(DECK).toHaveLength(42);
    expect(new Set(DECK.map((c) => c.id)).size).toBe(42);
  });
  it("never repeats a suit within any four consecutive draws", () => {
    const rng = seeded(7);
    const h: string[] = [];
    for (let i = 0; i < 200; i++) h.push(drawCard(h, rng).id);
    const suits = h.map((id) => getCard(id)!.suit);
    for (let i = 3; i < suits.length; i++) {
      expect(new Set(suits.slice(i - 3, i + 1)).size).toBe(4);
    }
  });
  it("balances suits over time", () => {
    const rng = seeded(42);
    const h: string[] = [];
    for (let i = 0; i < 70; i++) h.push(drawCard(h, rng).id);
    const counts = SUITS.map((s) => h.filter((id) => id.startsWith(s.id + "-")).length);
    expect(Math.max(...counts) - Math.min(...counts)).toBeLessThanOrEqual(1);
  });
  it("does not repeat a card until its suit has been worked through", () => {
    const rng = seeded(3);
    const h: string[] = [];
    for (let i = 0; i < 42; i++) h.push(drawCard(h, rng).id);
    expect(new Set(h).size).toBe(42);
  });
});

describe("passages", () => {
  it("suggests the same passage all day and a valid one for any day", () => {
    expect(passageForDay("2026-11-26").id).toBe(passageForDay("2026-11-26").id);
    const ids = new Set(Array.from({ length: 30 }, (_, i) => passageForDay(`2026-12-${i + 1}`).id));
    expect(ids.size).toBeGreaterThan(5);
    for (const p of ALL_PASSAGES) expect(p.text.length).toBeGreaterThan(40);
  });
  it("holds about ninety passages with unique ids, each in its window", () => {
    expect(ALL_PASSAGES.length).toBeGreaterThanOrEqual(90);
    expect(new Set(ALL_PASSAGES.map((p) => p.id)).size).toBe(ALL_PASSAGES.length);
    for (const p of ALL_PASSAGES) expect(p.text.split(/\s+/).length, p.id).toBeLessThanOrEqual(110);
  });
  it("gives every library passage a source link that can be checked", () => {
    for (const p of ALL_PASSAGES) {
      expect(p.url, p.id).toMatch(/^https:\/\//);
      expect(p.source.length, p.id).toBeGreaterThan(5);
    }
  });
});
