import { createFileRoute } from "@tanstack/react-router";
import { ArticleList } from "@/components/ArticleList";
import { useRandomQuote } from "@/hooks/use-random-quote";
import { articles } from "@/lib/articles";

const description = "Juie's articles and reflections on tech, business and building.";

export const Route = createFileRoute("/articles")({
  head: () => ({
    meta: [
      { title: "Articles — Juie" },
      { name: "description", content: description },
      { property: "og:title", content: "Articles — Juie" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const quote = useRandomQuote();
  return (
    <main id="main-content" className="mx-auto max-w-[1400px] px-5 pt-6 pb-12 sm:px-8">
      <section
        className="mx-auto grid h-64 max-w-3xl grid-rows-[1fr_auto_1fr] text-center sm:h-48"
        aria-live="polite"
      >
        {quote ? (
          <div className="row-start-2">
            <p className="text-2xl font-medium italic leading-relaxed text-foreground sm:text-3xl">
              “{quote.quote}”
            </p>
            <p className="mt-4 text-sm font-semibold uppercase tracking-widest text-foreground">
              — {quote.author}
            </p>
          </div>
        ) : null}
      </section>
      <ArticleList items={articles} />
    </main>
  );
}
