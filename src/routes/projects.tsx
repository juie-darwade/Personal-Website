import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { ImageIcon } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ProjectDetails } from "@/components/ProjectDetails";
import { projects, type Project } from "@/lib/portfolio";

const description = "Explore Juie Darwade’s engineering projects, solutions, and lessons learned.";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Juie Darwade" },
      { name: "description", content: description },
      { property: "og:title", content: "Projects — Juie Darwade" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

/** Page composition owns selection and focus; cards/details consume only project data. */
function Page() {
  const [project, setProject] = useState<Project | null>(null);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement | null>(null);
  return (
    <main id="main-content" className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8">
      <h1 className="text-4xl font-bold">Projects</h1>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((item, index) => (
          <Button
            key={item.id}
            variant="surface"
            aria-haspopup="dialog"
            className="group block h-auto overflow-hidden rounded-lg p-0 text-left whitespace-normal transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-lg"
            onClick={(event) => {
              trigger.current = event.currentTarget;
              setProject(item);
              setOpen(true);
            }}
          >
            <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-muted/70 text-muted-foreground">
              {item.thumbnail ? (
                <img
                  src={item.thumbnail.src}
                  alt={item.thumbnail.alt}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              ) : (
                <ImageIcon className="size-10" />
              )}
            </div>
            <div className="min-h-20 px-5 py-4">
              <div className="text-lg font-semibold">{item.title}</div>
              {item.shortDescription ? (
                <p className="mt-1 text-sm font-normal text-muted-foreground">
                  {item.shortDescription}
                </p>
              ) : null}
            </div>
          </Button>
        ))}
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        {project ? (
          <DialogContent
            className="max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-lg sm:max-w-5xl"
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              trigger.current?.focus();
            }}
          >
            <DialogTitle className="pr-8 text-2xl leading-snug">{project.title}</DialogTitle>
            <DialogDescription className={project.detailedDescription ? "" : "sr-only"}>
              {project.detailedDescription || "Project details"}
            </DialogDescription>
            <ProjectDetails project={project} />
          </DialogContent>
        ) : null}
      </Dialog>
    </main>
  );
}
