import { parse as parseYaml } from "yaml";
import { externalArticles, type ExternalArticle, type ProjectImage } from "@/lib/portfolio";

interface ArticleFrontmatter {
  slug?: unknown;
  title?: unknown;
  description?: unknown;
  publishedAt?: unknown;
  tags?: unknown;
  cover?: unknown;
  coverAlt?: unknown;
  draft?: unknown;
}

export interface MarkdownArticle {
  kind: "markdown";
  id: string;
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  tags: string[];
  cover: ProjectImage | null;
  body: string;
  draft: boolean;
}

export type ArticleListItem = ExternalArticle | MarkdownArticle;

const markdownFiles = import.meta.glob("../content/articles/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

function requiredString(value: unknown, field: string, source: string): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`${source}: "${field}" must be a nonempty string.`);
  }
  return value.trim();
}

function parseDate(value: unknown, source: string): string {
  const date = requiredString(value, "publishedAt", source);
  const parsed = new Date(`${date}T00:00:00Z`);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    Number.isNaN(parsed.getTime()) ||
    parsed.toISOString().slice(0, 10) !== date
  ) {
    throw new Error(`${source}: "publishedAt" must be a valid YYYY-MM-DD date.`);
  }
  return date;
}

function parseTags(value: unknown, source: string): string[] {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.some((tag) => typeof tag !== "string" || tag.trim() === "")) {
    throw new Error(`${source}: "tags" must be an array of nonempty strings.`);
  }
  return value.map((tag) => tag.trim());
}

/** Resolve public content paths against the deployment base, leaving external URLs untouched. */
export function resolveContentUrl(url: string): string {
  if (/^(?:[a-z]+:)?\/\//i.test(url) || url.startsWith("data:")) return url;
  return `${import.meta.env.BASE_URL}${url.replace(/^\/+/, "")}`;
}

export function parseMarkdownArticle(raw: string, source = "Markdown article"): MarkdownArticle {
  const match = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*(?:\r?\n|$)/);
  if (!match?.[1]) throw new Error(`${source}: missing YAML frontmatter block.`);
  const parsed: unknown = parseYaml(match[1]);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error(`${source}: YAML frontmatter must be a metadata object.`);
  }
  const attributes = parsed as ArticleFrontmatter;
  const body = raw.slice(match[0].length);
  const slug = requiredString(attributes.slug, "slug", source);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`${source}: "slug" must contain lowercase letters, numbers, and hyphens only.`);
  }

  const cover = typeof attributes.cover === "string" ? attributes.cover.trim() : "";
  const coverAlt = typeof attributes.coverAlt === "string" ? attributes.coverAlt.trim() : "";
  if (cover && !coverAlt) throw new Error(`${source}: "coverAlt" is required when "cover" is set.`);
  if (attributes.draft !== undefined && typeof attributes.draft !== "boolean") {
    throw new Error(`${source}: "draft" must be true or false.`);
  }

  return {
    kind: "markdown",
    id: `markdown:${slug}`,
    slug,
    title: requiredString(attributes.title, "title", source),
    description: requiredString(attributes.description, "description", source),
    publishedAt: parseDate(attributes.publishedAt, source),
    tags: parseTags(attributes.tags, source),
    cover: cover ? { src: resolveContentUrl(cover), alt: coverAlt } : null,
    body: body.trim(),
    draft: attributes.draft ?? false,
  };
}

const parsedArticles = Object.entries(markdownFiles).map(([source, raw]) =>
  parseMarkdownArticle(raw, source),
);

const slugs = new Set<string>();
for (const article of parsedArticles) {
  if (slugs.has(article.slug)) throw new Error(`Duplicate article slug: ${article.slug}`);
  slugs.add(article.slug);
}

export const markdownArticles = parsedArticles;
export const publishedMarkdownArticles = markdownArticles.filter((article) => !article.draft);

export function getPublishedArticleBySlug(slug: string): MarkdownArticle | undefined {
  return publishedMarkdownArticles.find((article) => article.slug === slug);
}

export const articles: ArticleListItem[] = [...publishedMarkdownArticles, ...externalArticles].sort(
  (a, b) => b.publishedAt.localeCompare(a.publishedAt),
);

export function formatArticleDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
