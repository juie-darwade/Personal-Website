import { createFileRoute } from "@tanstack/react-router";
import { Github, Linkedin } from "lucide-react";
import { GirlSlideshow } from "@/components/GirlSlideshow";
import profilePhoto from "@/assets/profile_photo.webp";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "preload", as: "image", href: profilePhoto, fetchpriority: "high" }],
    meta: [
      { title: "About Me — Juie Darwade" },
      {
        name: "description",
        content:
          "Juie Darwade — an engineer who uses technology to solve problems she finds interesting, and a reader of tech blogs and business case studies.",
      },
      { property: "og:title", content: "About Me — Juie Darwade" },
      {
        property: "og:description",
        content:
          "Juie Darwade — an engineer who uses technology to solve problems she finds interesting, and a reader of tech blogs and business case studies.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main
      id="main-content"
      className="mx-auto grid max-w-[1400px] items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[minmax(320px,1fr)_1.5fr]"
    >
      <div className="text-left lg:-translate-y-10">
        <div className="mb-6 aspect-square w-84 max-w-full overflow-hidden rounded-3xl border-2 border-border bg-card/50 shadow-sm">
          <img
            src={profilePhoto}
            alt="Portrait of Juie Darwade"
            width={896}
            height={672}
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
        </div>
        <h1 className="text-4xl font-bold sm:text-5xl">Hi, I am Juie</h1>
        <p className="mt-4 max-w-md text-lg text-foreground">
          I love reading tech blogs, business case studies and penning my thoughts. As an engineer I
          see technology as means to solve interesting problems.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button asChild variant="surface" className="h-11 rounded-full px-5">
            <a
              href="https://www.linkedin.com/in/juie-darwade-3baa02150/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
          </Button>
          <Button asChild variant="surface" className="h-11 rounded-full px-5">
            <a href="https://github.com/juie-darwade" target="_blank" rel="noopener noreferrer">
              <Github className="h-4 w-4" /> GitHub
            </a>
          </Button>
        </div>
      </div>
      <div className="mx-auto w-full max-w-[720px]">
        <GirlSlideshow />
      </div>
    </main>
  );
}
