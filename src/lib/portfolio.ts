import articlePhoto from "@/assets/ai-wallet-article.webp";
import projectOneCover from "@/assets/wedding-highlight-cover.webp";

export interface ProjectImage {
  src: string;
  alt: string;
}

export type NativeVideoType = "video/mp4" | "video/webm";

export interface NativeVideoSource {
  src: string;
  type: NativeVideoType;
}

/** YouTube IDs and remote/local MP4/WebM URLs use the same click-to-play UI. */
export type ProjectVideoSource =
  { kind: "youtube"; videoId: string } | { kind: "native"; sources: NativeVideoSource[] };

export interface ProjectVideo {
  source: ProjectVideoSource;
  /** Shown before activation. No player or video source is mounted before Play. */
  poster: string | null;
  muted: boolean;
  loop: boolean;
}

export interface Project {
  /** Stable identifiers: never derive them from array position. */
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  thumbnail: ProjectImage | null;
  video: ProjectVideo | null;
  technologies: string[];
  githubUrl: string | null;
  liveDemoUrl: string | null;
  featured: boolean;
  problemStatement: string;
  solution: string;
  learnings: string[];
}

function placeholderProject(number: number): Project {
  return {
    id: `project-${number}`,
    slug: `project-${number}`,
    title: `Project ${number}`,
    shortDescription: "",
    detailedDescription: "",
    thumbnail: null,
    video: null,
    technologies: [],
    githubUrl: null,
    liveDemoUrl: null,
    featured: false,
    problemStatement: "Describe the problem this project solves.",
    solution: "Describe how you solved it.",
    learnings: ["Takeaway one", "Takeaway two", "Takeaway three"],
  };
}

/**
 * Add a project by copying an entry. Card and detail components need no changes.
 * Empty strings and null links intentionally represent content still to be supplied.
 */
export const projects: Project[] = [
  {
    id: "project-tpw-data-ingestion",
    slug: "tpw-data-ingestion-pipeline",
    title: "TPW : Data Ingestion Pipeline",
    shortDescription: "An overview of the data ingestion pipeline.",
    detailedDescription:
      "Add a detailed overview of the pipeline, its scope, and its architecture.",
    thumbnail: {
      src: projectOneCover,
      alt: "Preview frame for the TPW Data Ingestion Pipeline video",
    },
    video: {
      source: { kind: "youtube", videoId: "3MAGsIyAfIA" },
      poster: projectOneCover,
      muted: false,
      loop: false,
    },
    technologies: [],
    githubUrl: null,
    liveDemoUrl: null,
    featured: true,
    problemStatement: "Describe the problem this project solves.",
    solution: "Describe how you solved it.",
    learnings: ["Takeaway one", "Takeaway two", "Takeaway three"],
  },
  placeholderProject(2),
  placeholderProject(3),
  placeholderProject(4),
  placeholderProject(5),
  placeholderProject(6),
];

export interface ExternalArticle {
  kind: "external";
  id: string;
  title: string;
  description: string;
  publishedAt: string;
  tags: string[];
  cover: ProjectImage | null;
  href: string;
  source: string;
}

/** External rows retain their existing new-tab behavior alongside local Markdown articles. */
export const externalArticles: ExternalArticle[] = [
  {
    kind: "external",
    id: "ai-holds-the-wallet",
    title: "Who's really in control when AI holds the wallet?",
    description:
      "Agentic commerce has changed how customers discover brands. You're no longer optimizing for a click, you now want to be cited in an AI summary, which is a much more nuanced optimization problem.",
    publishedAt: "2026-12-01",
    tags: ["AI", "commerce"],
    cover: {
      src: articlePhoto,
      alt: "A robot holding money while comparing online purchases",
    },
    source: "LinkedIn",
    href: "https://www.linkedin.com/pulse/whos-really-control-when-ai-holds-wallet-juie-darwade-tabac/",
  },
  {
    kind: "external",
    id: "article-2",
    title: "Article 2",
    description:
      "A short opening line of the article goes here, giving readers a taste of what it's about before they click through to read the rest…",
    publishedAt: "2026-11-12",
    tags: [],
    cover: null,
    source: "LinkedIn",
    href: "https://www.linkedin.com/in/juie-darwade-3baa02150/",
  },
  {
    kind: "external",
    id: "article-3",
    title: "Article 3",
    description:
      "A short opening line of the article goes here, giving readers a taste of what it's about before they click through to read the rest…",
    publishedAt: "2026-10-30",
    tags: [],
    cover: null,
    source: "Substack",
    href: "https://substack.com",
  },
  {
    kind: "external",
    id: "article-4",
    title: "Article 4",
    description:
      "A short opening line of the article goes here, giving readers a taste of what it's about before they click through to read the rest…",
    publishedAt: "2026-10-15",
    tags: [],
    cover: null,
    source: "LinkedIn",
    href: "https://www.linkedin.com/in/juie-darwade-3baa02150/",
  },
];
