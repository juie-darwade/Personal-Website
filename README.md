# Juie Darwade — Personal Portfolio

A React 19 and TypeScript portfolio built with TanStack Start/Router, Vite 8, Tailwind CSS 4, and Bun. It supports the original SSR deployment and a fully static GitHub Pages build without changing frameworks.

## Quick start

Prerequisites: **Bun 1.4.5** and **Node.js 22.12 or newer** for build tooling.

```sh
git clone <this-repository-url>
cd <repository-name>
bun install --frozen-lockfile
bun run dev
```

Vite prints the local URL. No account, database, API key, or environment file is required for normal development.

## Commands

| Command                         | Purpose                                            |
| ------------------------------- | -------------------------------------------------- |
| `bun install --frozen-lockfile` | Install exactly the locked dependencies.           |
| `bun run dev`                   | Start the TanStack Start development server.       |
| `bun run test`                  | Run all Vitest tests once.                         |
| `bun run test:watch`            | Run tests while editing.                           |
| `bun run lint`                  | Run ESLint and Prettier checks.                    |
| `bun run build`                 | Build the normal SSR/Cloudflare output in `dist/`. |
| `bun run preview`               | Preview the normal production build.               |
| `bun run build:pages`           | Prerender static hosting output in `dist/client/`. |
| `bun run preview:pages`         | Preview a root-hosted static build.                |
| `bun run format`                | Format the repository with Prettier.               |

For a GitHub Pages repository-subpath test:

```sh
SITE_BASE_PATH=/portfolio/ bun run build:pages
SITE_BASE_PATH=/portfolio/ bun run preview:pages
```

Replace `/portfolio/` with the repository name. Use `/` for a root user/organization site or custom domain.

## Content and maintenance

- Projects and external article links: `src/lib/portfolio.ts`
- Local Markdown articles: `src/content/articles/`
- Curated quotes: `src/lib/quotes.ts`
- Shared visual tokens and page textures: `src/styles.css`

See [the content guide](docs/CONTENT_GUIDE.md) for copyable project, video, and article examples. Adding a project or Markdown article does not require editing its card component.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Development and checks](docs/DEVELOPMENT.md)
- [Content guide](docs/CONTENT_GUIDE.md)
- [Deployment and GitHub Pages](docs/DEPLOYMENT.md)

## For Claude Code and other coding agents

Read `AGENTS.md` and the documents above before editing. Preserve the existing design and interactions, keep content separate from rendering, never hand-edit `src/routeTree.gen.ts`, and run the relevant tests plus both production builds for deployment changes.

Active images and the resume are repository-owned. The project still uses the standalone `@lovable.dev/vite-tanstack-config` npm wrapper and optional Lovable-compatible error reporting, but neither requires a Lovable account for local development or GitHub Pages builds.
