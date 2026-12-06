# Architecture

## Runtime model

This is a TanStack Start application with real server-side rendering in the normal build, not a client-only Vite SPA. The same route modules render on the server and hydrate in the browser. All current content is public and bundled locally; there are no server functions, API routes, authentication flows, databases, or required secrets.

Two build modes share the same source:

- `bun run build`: SSR application with `dist/server/` and `dist/client/`, targeted by the existing Nitro/Cloudflare configuration.
- `bun run build:pages`: build-time prerendering with Nitro disabled for that build only. Static HTML and assets are written to `dist/client/`; no server runs after deployment.

`src/server.ts` and `src/start.ts` remain part of SSR and build-time rendering. They are not removed for static hosting.

## Responsibilities

| Area                    | Responsibility                                                                    |
| ----------------------- | --------------------------------------------------------------------------------- |
| `src/routes/`           | URL composition, metadata, loaders, and page-level state.                         |
| `src/components/`       | Reusable portfolio UI and shared `ui/` primitives.                                |
| `src/hooks/`            | Reusable browser/React behavior such as random quote selection and media queries. |
| `src/lib/`              | Typed content, content discovery/validation, quotes, and shared utilities.        |
| `src/content/articles/` | Markdown bodies and YAML frontmatter.                                             |
| `src/assets/`           | Active local media plus historical `.asset.json` pointer metadata.                |
| `src/test/`             | Vitest/jsdom behavior and content-contract tests.                                 |
| `scripts/`              | Small build-output tasks that run in Bun/Node, never in the browser.              |

The route tree is generated. Never edit `src/routeTree.gen.ts`; add or rename a route file and let the TanStack plugin regenerate it.

## Page composition

- `src/routes/__root.tsx` owns the document shell, Query provider, header, skip link, theme selection, and global error/not-found UI.
- `src/routes/index.tsx` composes the portrait, biography, social links, and `GirlSlideshow`.
- `src/routes/projects.tsx` owns the selected project, one controlled dialog, and focus restoration. Cards and details render the same `Project` record.
- `src/routes/articles.tsx` composes the quote and `ArticleList`.
- `src/routes/articles_.$slug.tsx` loads a bundled Markdown article by slug and renders `MarkdownArticle`. The trailing underscore keeps it independent of the list route; drafts and unknown slugs return not-found.
- `src/routes/404.tsx` prerenders the shared `NotFound` UI for GitHub Pages. The finalizer strips scripts only from `404.html`, because hydrating HTML generated for `/404` against an unknown URL mismatches router state; its ordinary links and styles need no JavaScript.
- `SiteHeader` owns navigation and the resume link. Article detail URLs keep the Articles tab active.

The route files were already small; they were not decomposed for its own sake. The broad dormant `components/ui/` library remains untouched.

## Content flow

### Projects

`src/lib/portfolio.ts` defines `Project`, `ProjectVideo`, and explicit project records. IDs and slugs are stable strings rather than array positions. Cards use the title/thumbnail/short description; the dialog uses descriptions, narrative, technologies, links, and video. Missing links remain null and missing media remains null.

### Articles

`src/lib/articles.ts` uses Vite `import.meta.glob(..., eager: true)` to include Markdown at build time. YAML frontmatter is validated when the module is evaluated, so malformed content fails development/tests/builds rather than rendering a broken row. Published local articles and external rows form one sorted union.

The Markdown renderer supports GFM but deliberately does not enable raw HTML. External rows keep their original new-tab destinations. An empty published collection renders an intentional empty state.

### Video network boundary

`ProjectVideo` renders only a poster button initially. It mounts a YouTube iframe or native `<video>` and attaches MP4/WebM sources only after Play. `preload="none"` is not treated as a guarantee because browser prefetch behavior varies. The activation key is derived from media identity, so changing projects returns to the poster without a stale player. Native playback supports controls, inline mobile playback, optional muted/loop settings, posters, and externally hosted URLs.

## Styling and assets

The shared gradient and procedural facets stay in `src/styles.css` with semantic tokens. About is purple, Projects blue, Articles green; the texture applies evenly across each page. Do not replace these with hardcoded component colors or per-page media requests.

Active media uses normal Vite imports from repository-owned WebP/PDF files, so generated URLs include the configured base path. Historical `.asset.json` files are inert metadata retained to avoid deleting remote objects used by older deployments; active code must not import them.

## Browser and SSR boundaries

- Quote selection starts at a deterministic SSR index and changes after mount. Storage failures fall back to in-memory history.
- Slideshow timers/listeners live in effects and pause for interaction, hidden documents, and reduced motion.
- Build configuration may read non-secret environment variables. No application browser module reads server secrets.
- Local content paths in Markdown are resolved against `import.meta.env.BASE_URL`; external URLs are preserved.

## Audit notes intentionally left for focused future work

These do not affect current pages and were not rewritten during content/deployment preparation:

- Six existing Fast Refresh warnings remain in shared UI primitives.
- The dormant sidebar skeleton uses render-time randomness; address it before adopting that component under SSR.
- The dormant carousel should remove its `reInit` listener as well as `select` when cleaned up.
- Server last-error capture is global rather than request-scoped; concurrent SSR errors can be misattributed in diagnostics.
