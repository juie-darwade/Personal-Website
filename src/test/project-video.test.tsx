import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectVideo } from "@/components/ProjectVideo";
import type { ProjectVideo as ProjectVideoData } from "@/lib/portfolio";

const nativeVideo: ProjectVideoData = {
  source: {
    kind: "native",
    sources: [
      { src: "https://cdn.example.com/demo.webm", type: "video/webm" },
      { src: "https://cdn.example.com/demo.mp4", type: "video/mp4" },
    ],
  },
  poster: "/poster.webp",
  muted: true,
  loop: true,
};

describe("ProjectVideo", () => {
  it("mounts native MP4/WebM sources only after explicit activation", () => {
    render(<ProjectVideo title="Native demo" video={nativeVideo} />);

    expect(screen.queryByLabelText("Native demo video")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Play the video for Native demo" }));

    const player = screen.getByLabelText("Native demo video");
    expect(player).toHaveAttribute("controls");
    expect(player).toHaveAttribute("playsinline");
    expect((player as HTMLVideoElement).muted).toBe(true);
    expect((player as HTMLVideoElement).loop).toBe(true);
    const sources = player.querySelectorAll("source");
    expect(sources).toHaveLength(2);
    expect(sources[0]).toHaveAttribute("src", "https://cdn.example.com/demo.webm");
    expect(sources[0]).toHaveAttribute("type", "video/webm");
    expect(sources[1]).toHaveAttribute("src", "https://cdn.example.com/demo.mp4");
    expect(sources[1]).toHaveAttribute("type", "video/mp4");
  });

  it("returns to the poster when the media identity changes", () => {
    const youtube: ProjectVideoData = {
      source: { kind: "youtube", videoId: "first-video" },
      poster: null,
      muted: false,
      loop: false,
    };
    const { rerender } = render(<ProjectVideo title="First" video={youtube} />);
    fireEvent.click(screen.getByRole("button", { name: "Play the video for First" }));
    expect(screen.getByTitle("First video")).toBeInTheDocument();

    rerender(<ProjectVideo title="Second" video={nativeVideo} />);
    expect(screen.queryByLabelText("Second video")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Play the video for Second" })).toBeInTheDocument();
  });
});
