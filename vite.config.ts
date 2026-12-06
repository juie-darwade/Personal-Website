// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const isPagesBuild = process.env["GITHUB_PAGES"] === "true";
const base = process.env["SITE_BASE_PATH"] ?? "/";
const basePrefix = base === "/" ? "" : base.replace(/\/$/, "");
const staticPath = (path: string) => `${basePrefix}${path}` || "/";

export default defineConfig({
  vite: { base },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    server: { entry: "server" },
    // Static mode is additive: the normal build still produces the SSR/Cloudflare bundle.
    // Base-aware explicit paths avoid duplicate unbased/based renders overwriting HTML.
    // Crawling discovers future /articles/$slug pages from published article links.
    ...(isPagesBuild
      ? {
          pages: ["/", "/projects", "/articles", "/404"].map((path) => ({
            path: staticPath(path),
          })),
          prerender: {
            enabled: true,
            autoStaticPathsDiscovery: false,
            crawlLinks: true,
            failOnError: true,
          },
        }
      : {}),
  },
  // Nitro 3 beta's github_pages preset currently fails its final Vite SSR build here.
  // TanStack's own prerender output is static and does not need a production server.
  ...(isPagesBuild ? { nitro: false as const } : {}),
});
