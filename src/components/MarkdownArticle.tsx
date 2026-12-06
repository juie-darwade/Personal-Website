import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/** Raw HTML is deliberately not enabled; article files render as safe Markdown only. */
export function MarkdownArticle({ body }: { body: string }) {
  return (
    <article className="mx-auto mt-8 max-w-3xl text-foreground">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => <h2 className="mt-8 text-2xl font-bold">{children}</h2>,
          h3: ({ children }) => <h3 className="mt-6 text-xl font-semibold">{children}</h3>,
          p: ({ children }) => <p className="mt-4 leading-7 text-foreground/85">{children}</p>,
          ul: ({ children }) => <ul className="mt-4 list-disc space-y-2 pl-6">{children}</ul>,
          ol: ({ children }) => <ol className="mt-4 list-decimal space-y-2 pl-6">{children}</ol>,
          blockquote: ({ children }) => (
            <blockquote className="mt-6 border-l-4 border-border pl-4 italic">
              {children}
            </blockquote>
          ),
          a: ({ children, href }) => (
            <a
              href={href}
              className="font-medium underline underline-offset-4"
              target={href?.startsWith("http") ? "_blank" : undefined}
              rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              {children}
            </a>
          ),
          pre: ({ children }) => (
            <pre className="mt-4 overflow-x-auto rounded-lg bg-card/70 p-4 text-sm">{children}</pre>
          ),
          table: ({ children }) => (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left">{children}</table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border-b border-border p-2 font-semibold">{children}</th>
          ),
          td: ({ children }) => <td className="border-b border-border p-2">{children}</td>,
        }}
      >
        {body}
      </ReactMarkdown>
    </article>
  );
}
