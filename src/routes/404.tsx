import { createFileRoute } from "@tanstack/react-router";
import { NotFound } from "@/components/NotFound";

// GitHub Pages serves this prerendered page as 404.html for unknown URLs.
// Keeping the same markup as the router's not-found boundary avoids hydration mismatches.
export const Route = createFileRoute("/404")({
  head: () => ({
    meta: [
      { title: "Page not found — Juie Darwade" },
      { name: "description", content: "The requested page could not be found." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Page not found — Juie Darwade" },
      { property: "og:description", content: "The requested page could not be found." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: NotFound,
});
