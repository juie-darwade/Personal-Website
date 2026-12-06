# Independent maintenance and deployment preparation

## Verified current architecture

- React 19.2, TypeScript 5.8, Vite 8.1, TanStack Start/Router, TanStack Query, Tailwind CSS 4, Nitro 3 beta, Vitest 4 and Bun 1.4.5. This is a real SSR TanStack Start app, not a plain Vite SPA.
- Three small page routes: `/`, `/projects`, `/articles`; shared shell/header in `src/routes/__root.tsx`; reusable UI in `src/components`; content in `src/lib/portfolio.ts`; quotes in `src/lib/quotes.ts`.
- No active Supabase, authentication, database, server functions, API routes, secrets or required environment variables. Query and CSRF middleware are infrastructure, not evidence of a backend feature.
- The Articles page is not empty: it has the quote area and four external-link rows, one real article and three placeholders. They will be preserved.
- Routes are not oversized. No broad route/component rewrite is justified. The main coupling is `ProjectDetails.tsx` combining YouTube lifecycle with narrative content, plus hardcoded project narratives and article metadata.
- Eight active media imports use Lovable `/__l5e/assets-v1/...` pointers; only the favicon is repository-owned. These URLs will not work on an independent static host.
- Optional Lovable browser error reporting tolerates missing Lovable globals. The npm build wrapper works outside Lovable and can remain.

## Baseline checks already run

- `bun run test`: 3 files, 8 tests passed.
- `bun run lint`: passed with 0 errors and 6 existing Fast Refresh warnings in UI primitives.
- `bun run build`: passed, producing a Cloudflare server bundle and client assets, but no static HTML.
- External `github_pages` Nitro preset experiment: prerendering started, then the current Nitro/Vite combination failed during its final SSR build.
- Separate TanStack static-only experiment: generated `index.html`, `projects/index.html`, and `articles/index.html`; the build then failed when link crawling received 404s for Lovable asset URLs. This confirms static deployment is viable after asset and configuration work.

## Intended changes after approval

### 1. Content-driven projects

- Extend the existing content module rather than rewriting page components. Use explicit, stable project records with:
  - string ID/slug, title, short description, detailed description;
  - thumbnail URL and meaningful alt text;
  - typed video source and optional poster;
  - technologies, GitHub URL, live demo URL and featured flag;
  - existing problem statement, solution and learning takeaways, so current detail functionality is not lost.
- Keep Project 1’s real title, cover and YouTube video. Use it as the documented example entry; leave missing content/links explicitly empty rather than inventing real accomplishments.
- Render cards and details entirely from these records. `View codebase` will use the GitHub URL and remain disabled when absent; demo links appear only when supplied.
- Add focused validation tests for unique IDs, required fields and link/media shapes.

### 2. Markdown articles without disrupting existing links

- Add `src/content/articles/` for Markdown files with frontmatter: title, description, ISO publication date, tags, optional cover/alt, slug and draft status.
- Add a small build-time content loader using Vite raw imports and browser-safe frontmatter/Markdown packages. No filesystem access or server API at runtime.
- Add `/articles/$slug` for local Markdown bodies, with route metadata, safe rendering (no raw HTML by default), not-found handling and automatic static discovery from article links.
- Preserve the current four external article rows and their destinations. Local and external articles will share one list model; external rows still open in a new tab.
- Include a draft example Markdown file for documentation, not a new public placeholder article.
- Extract the small quote hook only if needed to keep the route readable; otherwise leave it alone.
- Add a designed-by-existing-styles empty state that appears only when there are no published entries. Make image alt text and display dates data-driven.

### 3. Reusable click-to-play video

- Extract `ProjectVideo` from `ProjectDetails.tsx`; keep the current 16:9 layout, poster button, accessible label and YouTube privacy-enhanced embed.
- Support YouTube plus native MP4/WebM sources, including externally hosted media URLs, poster images, optional muted/loop behavior, native controls and mobile inline playback.
- Render only the poster/button initially. Mount the iframe/video and attach media sources only after explicit Play activation; `preload="none"` is an additional hint, not the guarantee.
- Reset playback when the project/media changes or the dialog closes. Add tests proving no player exists before Play and covering MP4/WebM source creation and media changes.

### 4. Independent static assets and GitHub Pages

- Materialize the eight active images/PDF as repository-owned files under `src/assets/` and change imports to normal Vite asset URLs. Preserve dimensions, formats and visual appearance. Leave historical unused pointer files and remote objects untouched; document that they are not runtime dependencies.
- Preserve the normal SSR/Cloudflare build. Add a separate static build mode using TanStack prerendering with Nitro disabled only for that mode; do not use the failing Nitro GitHub Pages preset.
- Configure static discovery for all public routes and future Markdown detail pages. Add `404.html` output for unknown static-host requests.
- Add repository-subpath support through Vite’s base URL and TanStack Router’s `basepath`; fix favicon and other root-relative internal URLs. A custom-domain/root deployment will use `/` without code edits.
- Add `build:pages` and a GitHub Actions workflow that uses Bun, `bun install --frozen-lockfile`, tests, lint, static build, and deploys the generated static directory to GitHub Pages. Auto-detect a repository subpath, with an override for root/custom-domain sites.
- Add `.nojekyll` handling so Vite assets are served correctly.

### 5. Documentation and future AI-agent maintenance

- Replace the Lovable-centric README quick start with exact Bun commands for clone, install, dev, tests, lint, normal build, static build and preview. Record the verified Bun/Node versions and add a `packageManager` declaration without changing the lockfile format.
- Create:
  - `docs/ARCHITECTURE.md`: actual request/render model, file responsibilities, content flow, video flow and design constraints.
  - `docs/DEVELOPMENT.md`: setup, checks, testing conventions and common maintenance tasks.
  - `docs/CONTENT_GUIDE.md`: complete project and Markdown article examples, asset rules, drafts and external articles.
  - `docs/DEPLOYMENT.md`: normal SSR output versus GitHub Pages static output, base paths, workflow setup, custom domains and remaining limitations.
- Preserve the existing Lovable block and design rules in `AGENTS.md`; add concise instructions for Claude Code/other agents: read docs first, never edit generated route trees, preserve themes/interactions, keep content separate, and run focused verification.
- Add useful comments/JSDoc to the content types, Markdown loader, video component, static configuration and non-obvious quote/server behavior. Do not annotate every self-explanatory UI primitive.

### 6. Final verification and report

- Run the full tests, lint, normal production build and GitHub Pages static build.
- Serve the static output under a test repository subpath and verify direct loads/refreshes of `/`, `/projects`, `/articles`, a local article and 404 behavior.
- Exercise project dialog/focus restoration, external and local articles, empty-state rendering, resume/portrait/images, reduced motion and mobile layouts.
- Monitor network requests to confirm no YouTube/native video request before Play. Test native playback where possible; YouTube’s bot check may mean actual YouTube playback remains explicitly unverified.
- Inspect generated HTML and asset references for root-path leaks, missing files and unintended Lovable runtime URLs.
- Finish with the requested original architecture summary, changes, final folder structure, remaining Lovable dependencies, exact commands, GitHub Pages assessment and any blockers.

## Explicitly not changing

- No framework/router/build-tool migration and no lockfile replacement.
- No visual redesign, theme changes or removal of current content/functionality.
- No mass deletion or refactor of the dormant shadcn/Radix UI library.
- No rewrite of Query, server error handling or working route composition; unrelated dormant issues will be documented rather than expanded into this task.
