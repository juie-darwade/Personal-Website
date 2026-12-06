# Development

## Reproducible setup

Use Bun 1.4.5 and Node.js 22.12 or newer (the installed Vite version requires it). Bun is the package manager; do not replace `bun.lock` with npm, pnpm, or Yarn lockfiles.

```sh
git clone <this-repository-url>
cd <repository-name>
bun install --frozen-lockfile
bun run dev
```

No `.env` file is needed. `SITE_BASE_PATH` is a non-secret build setting used only for static hosting under a subpath.

## Routine checks

```sh
bun run test          # all unit/component/content tests
bun run lint          # ESLint plus Prettier rules
bun run build         # normal SSR/Cloudflare build
bun run build:pages   # static prerender and 404 output
```

Run the checks relevant to your change, and run all four before deployment work. The current shared UI library has six known Fast Refresh warnings; do not hide them with broad lint suppressions. New errors should be fixed.

Use `bun run test:watch` while editing and `bun run format` when you intend to format the whole repository. For a narrower change, run `bunx prettier --write <paths>` on only those files.

## Testing conventions

Tests live in `src/test/` and use Vitest, Testing Library, and jsdom. Prefer observable behavior and concrete content contracts:

- no iframe/video/source before explicit Play;
- correct YouTube, MP4, and WebM mounting after Play;
- unique stable project IDs and valid optional links;
- Markdown metadata validation, draft exclusion, and slug lookup;
- route matching, empty content, quote storage failure, and focus behavior.

Do not add snapshot/copy/styling tests that cannot catch a behavioral regression. Browser network checks are still required for the no-prefetch guarantee because jsdom does not perform real media loading.

## Adding or changing a route

1. Add the correctly named file under `src/routes/`.
2. Ensure `createFileRoute(...)` exactly matches the generated route ID.
3. Give each content route its own title, description, Open Graph metadata, `og:type`, and `twitter:card`.
4. Render `<Outlet />` in every parent layout.
5. Create destination route files in the same change as new `Link`/`navigate` calls.
6. Never hand-edit `src/routeTree.gen.ts`.

For static hosting, published Markdown links are discovered by the prerender crawler. Verify a direct request for every new non-Markdown route and add it to the explicit `pages` list in `vite.config.ts` when automatic discovery is insufficient.

## Local static verification

Root-hosted build:

```sh
bun run build:pages
bun run preview:pages
```

Repository-subpath build:

```sh
SITE_BASE_PATH=/portfolio/ bun run build:pages
SITE_BASE_PATH=/portfolio/ bun run preview:pages
```

Check `/portfolio/`, `/portfolio/projects`, `/portfolio/articles`, any published Markdown article, an unknown URL, the resume, and every image. Confirm no HTML or JavaScript references `/__l5e/` or root-relative `/assets/` when a subpath is configured.

## Future AI coding sessions

Start with `AGENTS.md`, `README.md`, and the relevant document in `docs/`. Keep changes incremental. Do not migrate frameworks, redesign pages, remove placeholder content, or change deployment behavior unless requested. Preserve the two build modes and run their respective verification.
