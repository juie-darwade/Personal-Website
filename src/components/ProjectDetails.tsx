import { Code2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectVideo } from "@/components/ProjectVideo";
import type { Project } from "@/lib/portfolio";

/** Pure project presentation: all narrative, links, and media come from the record. */
export function ProjectDetails({ project }: { project: Project }) {
  return (
    <div className="grid gap-8 md:grid-cols-[1fr_auto_1fr]">
      <div className="space-y-5">
        <ProjectVideo key={project.id} title={project.title} video={project.video} />
        <div className="flex flex-wrap gap-x-5">
          <Button
            asChild={Boolean(project.githubUrl)}
            variant="link"
            disabled={!project.githubUrl}
            className="h-11 px-0"
          >
            {project.githubUrl ? (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Code2 /> View codebase
              </a>
            ) : (
              <span className="inline-flex items-center gap-2">
                <Code2 /> View codebase
              </span>
            )}
          </Button>
          {project.liveDemoUrl ? (
            <Button asChild variant="link" className="h-11 px-0">
              <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink /> Live demo
              </a>
            </Button>
          ) : null}
        </div>
        <section>
          <h3 className="text-lg font-semibold">Problem statement</h3>
          <p className="mt-2 text-muted-foreground">{project.problemStatement}</p>
        </section>
      </div>
      <div className="hidden w-px bg-border md:block" />
      <div className="space-y-6 border-t border-border pt-6 md:border-0 md:pt-0">
        <section>
          <h3 className="text-lg font-semibold">Solution:</h3>
          <p className="mt-2 text-muted-foreground">{project.solution}</p>
        </section>
        <section>
          <h3 className="text-lg font-semibold">My Learning:</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
            {project.learnings.map((learning) => (
              <li key={learning}>{learning}</li>
            ))}
          </ul>
        </section>
        {project.technologies.length > 0 ? (
          <section>
            <h3 className="text-lg font-semibold">Technologies:</h3>
            <ul className="mt-2 flex flex-wrap gap-2" aria-label="Technologies used">
              {project.technologies.map((technology) => (
                <li
                  key={technology}
                  className="rounded-full bg-card/70 px-3 py-1 text-xs font-medium"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </div>
  );
}
