<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Keep the shared page gradient and procedural texture in global CSS, with semantic theme variables, so all tabs share a consistent surface without extra media requests.
- Page facet texture lives in .page-surface::after (inline SVG, applied evenly across the page); no image requests.
- Per-tab colour schemes are classes (e.g. .theme-blue for /projects, .theme-green for /articles) applied to .page-surface in __root; facets recoloured via hue-rotate.
- Articles page quotes come from a curated list in src/lib/quotes.ts (people chosen by the owner), not a live API; add people there. A new quote is picked at random on every page load, never the same one twice in a row (nextQuoteIndex in src/lib/quotes.ts).

- Keep editable article and project data in src/lib/portfolio.ts, separate from rendering, so content changes do not alter page structure.
- Use one controlled project dialog per page and restore focus to its opener; only the selected project needs a mounted detail view.
- Preload visible navigation routes and prioritize the portrait; keep media dimensions stable and serve optimized repository-owned image assets.
- Activity animation pauses while interacting, when the document is hidden, and for reduced-motion preferences; browser storage failures must not break quote selection.

## Independent maintenance and deployment

- Read README.md and the relevant docs/ guide before editing; future Claude Code sessions should preserve these conventions and run focused verification.
- Project records and external articles live in src/lib/portfolio.ts. Local Markdown articles live in src/content/articles and are loaded/validated by src/lib/articles.ts; adding content must not require card-component edits.
- ProjectVideo is the media network boundary: no iframe, native video element, or media source exists before explicit Play. Preserve YouTube and MP4/WebM support, poster behavior, mobile inline playback, and media-change reset.
- Active images and the resume use repository-owned Vite assets. Historical .asset.json pointers are unused metadata; do not add new /__l5e/ runtime references or delete remote assets that older deployments may use.
- Keep the normal SSR/Cloudflare build intact. GITHUB_PAGES=true selects static prerendering with Nitro disabled only for that build; SITE_BASE_PATH controls Vite/Router/Markdown base URLs for repository subpaths or root hosting.
- Never hand-edit src/routeTree.gen.ts. Add the route file and let TanStack regenerate it; verify direct static URLs for new content.
- Do not redesign pages or mass-refactor dormant UI primitives during content, documentation, or deployment tasks.
