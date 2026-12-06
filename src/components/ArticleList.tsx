import { Link } from "@tanstack/react-router";
import { ImageIcon } from "lucide-react";
import { formatArticleDate, type ArticleListItem } from "@/lib/articles";

const rowClassName =
  "grid grid-cols-[80px_minmax(0,1fr)] gap-4 rounded-lg py-6 transition-colors hover:bg-accent sm:grid-cols-[128px_minmax(0,1fr)] sm:gap-5 sm:px-4";

function ArticleRow({ article }: { article: ArticleListItem }) {
  const source = article.kind === "external" ? article.source : "Article";
  return (
    <>
      {article.cover ? (
        <div className="flex aspect-square items-center justify-center overflow-hidden rounded-lg bg-background">
          <img
            src={article.cover.src}
            alt={article.cover.alt}
            className="h-full w-full object-contain"
            width={1200}
            height={747}
            decoding="async"
          />
        </div>
      ) : (
        <div className="flex aspect-square items-center justify-center rounded-lg border-2 border-dashed border-border bg-card/60 text-muted-foreground">
          <ImageIcon className="h-8 w-8" />
        </div>
      )}
      <div className="min-w-0">
        <h2 className="text-lg font-bold text-foreground sm:text-xl">{article.title}</h2>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-foreground/80">
          {article.description}
        </p>
        <p className="mt-3 text-xs font-semibold text-foreground/80">
          Posted{" "}
          <time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt)}</time> |{" "}
          <span>{source}</span>
        </p>
      </div>
    </>
  );
}

/** External articles keep their destination; Markdown slugs use typed client navigation. */
export function ArticleList({ items }: { items: ArticleListItem[] }) {
  if (items.length === 0) {
    return (
      <section className="mx-auto mt-10 max-w-3xl rounded-lg border-2 border-dashed border-border bg-card/50 px-6 py-12 text-center">
        <h2 className="text-xl font-semibold">No articles published yet</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          New writing will appear here as soon as it is published.
        </p>
      </section>
    );
  }

  return (
    <ul className="mx-auto mt-4 max-w-4xl divide-y divide-border">
      {items.map((article) => (
        <li key={article.id}>
          {article.kind === "external" ? (
            <a
              href={article.href}
              target="_blank"
              rel="noopener noreferrer"
              className={rowClassName}
            >
              <ArticleRow article={article} />
            </a>
          ) : (
            <Link
              to="/articles/$slug"
              params={{ slug: article.slug }}
              preload="intent"
              className={rowClassName}
            >
              <ArticleRow article={article} />
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
