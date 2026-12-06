import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ProjectDetails } from "@/components/ProjectDetails";
import type { Project } from "@/lib/portfolio";

const project: Project = {
  id: "project-tpw",
  slug: "tpw-data-ingestion-pipeline",
  title: "TPW : Data Ingestion Pipeline",
  shortDescription: "Pipeline overview",
  detailedDescription: "Detailed pipeline overview",
  thumbnail: { src: "/project-cover.webp", alt: "Pipeline video preview" },
  video: {
    source: { kind: "youtube", videoId: "3MAGsIyAfIA" },
    poster: "/project-cover.webp",
    muted: false,
    loop: false,
  },
  technologies: ["TypeScript"],
  githubUrl: null,
  liveDemoUrl: null,
  featured: true,
  problemStatement: "Problem",
  solution: "Solution",
  learnings: ["Learning"],
};

describe("Project video loading", () => {
  it("does not create the YouTube player until the visitor clicks play", () => {
    render(<ProjectDetails project={project} />);

    expect(screen.queryByTitle("TPW : Data Ingestion Pipeline video")).not.toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "Play the video for TPW : Data Ingestion Pipeline" }),
    );

    const player = screen.getByTitle("TPW : Data Ingestion Pipeline video");
    expect(player).toHaveAttribute(
      "src",
      "https://www.youtube-nocookie.com/embed/3MAGsIyAfIA?autoplay=1&rel=0&playsinline=1",
    );
    expect(player).toHaveAttribute("loading", "lazy");
  });
});
