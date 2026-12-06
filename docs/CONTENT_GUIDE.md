# Content guide

## Add a project

Edit `src/lib/portfolio.ts` and copy an entry in `projects`. The card, dialog, links, and video UI require no changes.

### Project fields

| Field                                       | Meaning                                                                                  |
| ------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `id`, `slug`                                | Stable unique strings; do not derive them from array position.                           |
| `title`                                     | Card and dialog title.                                                                   |
| `shortDescription`                          | Optional card summary; use an empty string while unavailable.                            |
| `detailedDescription`                       | Dialog overview; use an empty string while unavailable.                                  |
| `thumbnail`                                 | `{ src, alt }` or null. Imported local images automatically respect the deployment base. |
| `video`                                     | Typed YouTube/native media, poster, muted, and loop settings, or null.                   |
| `technologies`                              | String array shown in the detail view when nonempty.                                     |
| `githubUrl`                                 | Full repository URL or null; null keeps the codebase button disabled.                    |
| `liveDemoUrl`                               | Full demo URL or null; null hides the demo link.                                         |
| `featured`                                  | Editorial flag for future ordering/filtering; it does not currently reorder cards.       |
| `problemStatement`, `solution`, `learnings` | Existing project narrative and bullet takeaways.                                         |

Example using the current first project:

```ts
import cover from "@/assets/wedding-highlight-cover.webp";

{
  id: "project-tpw-data-ingestion",
  slug: "tpw-data-ingestion-pipeline",
  title: "TPW : Data Ingestion Pipeline",
  shortDescription: "An overview of the data ingestion pipeline.",
  detailedDescription: "Describe the pipeline, its scope, and its architecture.",
  thumbnail: { src: cover, alt: "Data ingestion pipeline video preview" },
  video: {
    source: { kind: "youtube", videoId: "3MAGsIyAfIA" },
    poster: cover,
    muted: false,
    loop: false,
  },
  technologies: ["TypeScript"],
  githubUrl: "https://github.com/juie-darwade/repository-name",
  liveDemoUrl: null,
  featured: true,
  problemStatement: "Describe the problem this project solves.",
  solution: "Describe how you solved it.",
  learnings: ["First takeaway", "Second takeaway"],
}
```

Use real URLs only when they exist. Null and empty values are preferable to invented destinations.

## Video formats

YouTube (privacy-enhanced, loaded only after Play):

```ts
video: {
  source: { kind: "youtube", videoId: "3MAGsIyAfIA" },
  poster: cover,
  muted: false,
  loop: false,
}
```

Local or externally hosted MP4/WebM with alternatives:

```ts
video: {
  source: {
    kind: "native",
    sources: [
      { src: "https://cdn.example.com/project-demo.webm", type: "video/webm" },
      { src: "https://cdn.example.com/project-demo.mp4", type: "video/mp4" },
    ],
  },
  poster: cover,
  muted: true,
  loop: true,
}
```

For repository-hosted video, place the file in `public/videos/` and use `resolveContentUrl("videos/project-demo.mp4")` for each source. Keep the 45–60 second clips compressed. The component does not mount native sources until Play, regardless of their hosting location.

## Add a local Markdown article

Create `src/content/articles/my-article-slug.md`:

```md
---
slug: "my-article-slug"
title: "My article title"
description: "A concise summary for the list and social metadata."
publishedAt: "2026-12-04"
tags: ["engineering", "notes"]
cover: "images/my-cover.webp"
coverAlt: "A meaningful description of the cover"
draft: false
---

## First section

Write normal **Markdown** here, including lists, links, tables, and fenced code blocks.
```

- Use a unique lowercase hyphenated slug and a quoted ISO `YYYY-MM-DD` date.
- `tags` may be an empty array. `cover` and `coverAlt` may be empty strings when there is no cover.
- Put Markdown cover files in `public/images/`; the loader prefixes the active deployment base.
- Set `draft: true` to exclude the article from both the list and direct slug lookup.
- Raw HTML is not rendered. Use Markdown instead.
- Adding the file is enough; do not edit the Articles page or route tree. Static crawling discovers published article links.

`src/content/articles/example.md` is a non-public draft example.

## External articles

Keep LinkedIn/Substack rows in `externalArticles` in `src/lib/portfolio.ts`. They support title, description, publication date, tags, cover, source, and destination, and continue opening in a new tab. Local and external rows share the same list and intentional empty state.

## Quotes and other assets

Curated quote people and quotations live in `src/lib/quotes.ts`; add a person or quotation there. Selection remains random on each Articles page load and avoids immediate repeats even if browser storage is unavailable.

Active images and the resume use normal imports from `src/assets/`. Do not introduce new `/__l5e/` references. Historical `.asset.json` files are metadata only and are not used by the current application.
