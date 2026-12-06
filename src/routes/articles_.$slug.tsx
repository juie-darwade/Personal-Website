import {
  createFileRoute,
  Link,
  notFound,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { MarkdownArticle } from "@/components/MarkdownArticle";
import { formatArticleDate, getPublishedArticleBySlug } from "@/lib/articles";

const fallbackTitle = "Article — Juie Darwade";

export const Route = createFileRoute("/articles_/$slug")({
  loader: ({ params }) => {
    const article = getPublishedArticleBySlug(params.slug);
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.title} — Juie Darwade` : fallbackTitle },
      {
        name: "description",
        content: loaderData?.description ?? "An article by Juie Darwade.",
      },
      {
        property: "og:title",
        content: loaderData ? `${loaderData.title} — Juie Darwade` : fallbackTitle,
      },
      {
        property: "og:description",
        content: loaderData?.description ?? "An article by Juie Darwade.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
    ],
  }),
  component: ArticlePage,
  errorComponent: ArticleError,
  notFoundComponent: ArticleNotFound,
});

function ArticlePage() {
  const article = Route.useLoaderData();
  return (
    <main id="main-content" className="mx-auto max-w-[1100px] px-5 py-12 sm:px-8">
      <Link
        to="/articles"
        className="inline-flex items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
      >
        <ArrowLeft className="size-4" /> All articles
      </Link>
      <header className="mx-auto mt-8 max-w-3xl">
        <h1 className="text-4xl font-bold leading-tight">{article.title}</h1>
        <p className="mt-4 text-lg text-foreground/80">{article.description}</p>
        <p className="mt-4 text-sm font-semibold text-foreground/75">
          Published{" "}
          <time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt)}</time>
        </p>
        {article.tags.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Article tags">
            {article.tags.map((tag) => (
              <li key={tag} className="rounded-full bg-card/70 px-3 py-1 text-xs font-medium">
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
        {article.cover ? (
          <img
            src={article.cover.src}
            alt={article.cover.alt}
            className="mt-8 w-full rounded-lg border border-border object-cover"
            width={1200}
            height={747}
          />
        ) : null}
      </header>
      <MarkdownArticle body={article.body} />
    </main>
  );
}

function ArticleNotFound() {
  return (
    <main id="main-content" className="mx-auto max-w-3xl px-5 py-16 text-center sm:px-8">
      <h1 className="text-3xl font-bold">Article not found</h1>
      <p className="mt-3 text-muted-foreground">This article is unavailable or still a draft.</p>
      <Link to="/articles" className="mt-6 inline-block font-medium underline underline-offset-4">
        Back to articles
      </Link>
    </main>
  );
}

function ArticleError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <main id="main-content" className="mx-auto max-w-3xl px-5 py-16 text-center sm:px-8">
      <h1 className="text-3xl font-bold">This article didn’t load</h1>
      <button
        type="button"
        onClick={() => {
          router.invalidate();
          reset();
        }}
        className="mt-6 font-medium underline underline-offset-4"
      >
        Try again
      </button>
    </main>
  );
}
