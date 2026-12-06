import { Link } from "@tanstack/react-router";
import { FileText } from "lucide-react";
import resumeAsset from "@/assets/juie-darwade-resume.pdf";
import { Button } from "@/components/ui/button";

const tabs = [
  { to: "/", label: "About Me" },
  { to: "/projects", label: "Projects" },
  { to: "/articles", label: "Articles" },
] as const;

export function SiteHeader() {
  return (
    <header className="relative z-10 w-full border-b border-header-border bg-header px-4 py-10 sm:px-8 sm:py-12">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-center gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <nav
          aria-label="Main navigation"
          className="flex w-fit max-w-full gap-1 rounded-full bg-header-foreground/10 p-2 ring-1 ring-header-foreground/15 sm:gap-2 lg:col-start-2"
        >
          {tabs.map((t) => (
            <Link
              key={t.to}
              to={t.to}
              preload="viewport"
              activeOptions={{ exact: t.to === "/" }}
              className="rounded-full px-4 py-3 text-sm font-medium text-header-foreground/80 transition-colors hover:text-header-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-header-foreground sm:px-10 sm:py-4 sm:text-base"
              activeProps={{ className: "bg-header-foreground !text-header" }}
            >
              {t.label}
            </Link>
          ))}
        </nav>

        <Button asChild variant="header" className="h-11 px-4 lg:justify-self-end">
          <a
            href={resumeAsset}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Juie Darwade’s resume (opens in a new tab)"
          >
            <FileText className="h-4 w-4" />
            View Resume
          </a>
        </Button>
      </div>
    </header>
  );
}
