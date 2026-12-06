import { describe, expect, it } from "vitest";
import {
  articles,
  formatArticleDate,
  getPublishedArticleBySlug,
  parseMarkdownArticle,
  resolveContentUrl,
} from "@/lib/articles";

const validArticle = `---
slug: "testing-markdown"
title: "Testing Markdown"
description: "A parser fixture"
publishedAt: "2026-12-04"
tags: ["testing", "markdown"]
cover: "images/test-cover.webp"
coverAlt: "Test cover"
draft: false
---

## Body

A **Markdown** body.`;

describe("Markdown articles", () => {
  it("parses metadata, tags, cover, and body without a server", () => {
    const article = parseMarkdownArticle(validArticle);
    expect(article.slug).toBe("testing-markdown");
    expect(article.tags).toEqual(["testing", "markdown"]);
    expect(article.cover?.alt).toBe("Test cover");
    expect(article.cover?.src).toContain("images/test-cover.webp");
    expect(article.body).toContain("## Body");
  });

  it("rejects missing metadata and invalid dates", () => {
    expect(() => parseMarkdownArticle("---\ntitle: Missing fields\n---\nBody")).toThrow(
      '"slug" must be a nonempty string',
    );
    expect(() => parseMarkdownArticle(validArticle.replace("2026-12-04", "December 4"))).toThrow(
      '"publishedAt" must be a valid YYYY-MM-DD date',
    );
    expect(() => parseMarkdownArticle(validArticle.replace("2026-12-04", "2026-02-30"))).toThrow(
      '"publishedAt" must be a valid YYYY-MM-DD date',
    );
  });

  it("keeps the example draft out of public lists and direct lookup", () => {
    expect(articles.some((article) => article.id === "markdown:example-article")).toBe(false);
    expect(getPublishedArticleBySlug("example-article")).toBeUndefined();
    expect(articles.some((article) => article.id === "ai-holds-the-wallet")).toBe(true);
  });

  it("formats ISO dates deterministically and preserves external URLs", () => {
    expect(formatArticleDate("2026-12-01")).toBe("Dec 1, 2026");
    expect(resolveContentUrl("https://cdn.example.com/cover.webp")).toBe(
      "https://cdn.example.com/cover.webp",
    );
  });
});
