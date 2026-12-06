import { describe, expect, it, vi } from "vitest";

import { allQuotes, nextQuoteIndex } from "@/lib/quotes";

describe("Articles quote rotation", () => {
  it("always returns an index inside the quote list", () => {
    for (let n = 0; n < 50; n++) {
      const i = nextQuoteIndex();
      expect(i).toBeGreaterThanOrEqual(0);
      expect(i).toBeLessThan(allQuotes.length);
    }
  });

  it("never shows the same quote twice in a row", () => {
    let prev = nextQuoteIndex();
    for (let n = 0; n < 200; n++) {
      const next = nextQuoteIndex();
      expect(next).not.toBe(prev);
      prev = next;
    }
  });

  it("does not repeat the quote shown before a reload", () => {
    const shown = nextQuoteIndex();
    sessionStorage.setItem("last-quote-index", String(shown));
    expect(nextQuoteIndex()).not.toBe(shown);
  });

  it("keeps choosing non-repeating quotes when browser storage is blocked", () => {
    const read = vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new DOMException("Storage blocked", "SecurityError");
    });
    const write = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("Storage blocked", "SecurityError");
    });
    try {
      const first = nextQuoteIndex();
      expect(nextQuoteIndex()).not.toBe(first);
    } finally {
      read.mockRestore();
      write.mockRestore();
    }
  });
});
