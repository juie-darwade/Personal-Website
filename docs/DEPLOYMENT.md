# Deployment

## Normal SSR build

```sh
bun install --frozen-lockfile
bun run build
bun run preview
```

The normal build preserves the existing TanStack Start/Nitro setup and emits `dist/server/` plus `dist/client/`. `dist/server/` requires a compatible server runtime; uploading this output directly to a static host is not supported.

## GitHub Pages compatibility

The current site has no runtime API, authentication, database, or per-visitor content, so every public route can be prerendered. `bun run build:pages` enables TanStack static prerendering, disables Nitro only for that build, emits route HTML and assets in `dist/client/`, and creates `404.html`.

The separate mode is intentional: the installed Nitro 3 beta `github_pages` preset was audited and failed its final Vite SSR build. TanStack's own static output works without that production-server step. The normal SSR build remains unchanged.

## One-time GitHub setup

1. Push the repository to GitHub with the default branch named `main` (or update `.github/workflows/deploy-pages.yml`).
2. In **Settings → Pages**, choose **GitHub Actions** as the source.
3. Run the **Deploy GitHub Pages** workflow or push to `main`.
4. The workflow installs the locked dependencies with Bun 1.4.5, runs tests and lint, builds static output, uploads `dist/client/`, and deploys it.

No Lovable secrets or other environment secrets are used.

## Repository subpaths and custom domains

For `https://<owner>.github.io/<repository>/`, the workflow sets `SITE_BASE_PATH=/<repository>/` automatically. For a repository named `<owner>.github.io`, it uses `/`.

To override the detected value, create a repository Actions variable named `SITE_BASE_PATH`:

- `/` for a custom domain or root user/organization site;
- `/my-repository/` for a project site, including both slashes.

Vite uses this value for asset URLs and TanStack Router uses the equivalent `basepath`. Markdown public-content paths use the same base. The favicon and internal error links are base-aware.

For a custom domain, configure the DNS/CNAME in GitHub Pages and set `SITE_BASE_PATH=/`. Do not commit a domain you do not control.

## Local static verification

Root deployment:

```sh
bun run build:pages
bun run preview:pages
```

Project-subpath deployment:

```sh
SITE_BASE_PATH=/portfolio/ bun run build:pages
SITE_BASE_PATH=/portfolio/ bun run preview:pages
```

Replace `portfolio` with the repository name. Test direct loads and refreshes of every route, a published Markdown article, and an unknown URL. Known routes have their own HTML. The concrete `/404` route is prerendered and copied to `404.html`; GitHub Pages serves it for unknown URLs. Scripts are stripped only from this fallback so it cannot hydrate against mismatched router state; its normal navigation links and stylesheet still work.

## External and Lovable dependencies

- Active images and the resume are local Vite assets; no running page requires `/__l5e/` media routes.
- `@lovable.dev/vite-tanstack-config` remains a build-time npm dependency and works outside Lovable. It does not require an account for this repository's builds.
- Optional browser error reporting tolerates missing Lovable globals and is not required for site functionality.
- Historical `.asset.json` pointers remain in the repository as unused metadata. They are not runtime dependencies; their remote objects were not deleted because older deployments may still reference them.
- YouTube playback, LinkedIn/Substack links, GitHub links, and any externally hosted MP4/WebM files naturally depend on those third-party hosts.

## Remaining deployment limitations

- Adding a non-Markdown route may require adding its concrete path to `pages` in `vite.config.ts`; always inspect the static output.
- Draft articles are not prerendered. Publish them before expecting a direct static URL.
- Actual YouTube playback can be affected by YouTube policies or bot checks even when the click-to-load integration and network gating are correct.
