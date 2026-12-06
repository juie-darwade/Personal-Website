import { describe, expect, it } from "vitest";
import { projects } from "@/lib/portfolio";

describe("Project content", () => {
  it("uses stable unique IDs and slugs", () => {
    expect(new Set(projects.map((project) => project.id)).size).toBe(projects.length);
    expect(new Set(projects.map((project) => project.slug)).size).toBe(projects.length);
    expect(
      projects.every((project) => typeof project.id === "string" && project.id.length > 0),
    ).toBe(true);
  });

  it("keeps Project 1 as the documented featured YouTube example", () => {
    const project = projects[0];
    expect(project?.title).toBe("TPW : Data Ingestion Pipeline");
    expect(project?.featured).toBe(true);
    expect(project?.video?.source).toEqual({ kind: "youtube", videoId: "3MAGsIyAfIA" });
    expect(project?.thumbnail?.src).toMatch(/\.webp$/);
  });

  it("uses only valid optional links and nonempty native source lists", () => {
    for (const project of projects) {
      for (const url of [project.githubUrl, project.liveDemoUrl]) {
        if (url !== null) expect(() => new URL(url)).not.toThrow();
      }
      if (project.video?.source.kind === "native") {
        expect(project.video.source.sources.length).toBeGreaterThan(0);
        expect(
          project.video.source.sources.every((source) =>
            ["video/mp4", "video/webm"].includes(source.type),
          ),
        ).toBe(true);
      }
    }
  });
});
