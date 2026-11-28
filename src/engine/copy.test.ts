import { describe, expect, it } from "vitest";
import { charsMatch, normaliseForCopy } from "./copy";

describe("copy step", () => {
  it("accepts plain keys for typographic marks", () => {
    expect(charsMatch("\u2019", "'")).toBe(true);
    expect(charsMatch("\u201C", '"')).toBe(true);
    expect(charsMatch("\u2014", "-")).toBe(true);
    expect(charsMatch("a", "b")).toBe(false);
    expect(charsMatch("-", "'")).toBe(false);
  });
  it("normalises whitespace and ellipses", () => {
    expect(normaliseForCopy("  a\n b\u2026  ")).toBe("a b...");
  });
});
