import { useState } from "react";
import { Play } from "lucide-react";
import type { ProjectVideo as ProjectVideoData } from "@/lib/portfolio";

interface ProjectVideoProps {
  title: string;
  video: ProjectVideoData | null;
}

function mediaKey(video: ProjectVideoData): string {
  if (video.source.kind === "youtube") return `youtube:${video.source.videoId}`;
  return `native:${video.source.sources.map((source) => source.src).join("|")}`;
}

/**
 * Player mounting is the network boundary: before Play there is only a poster button,
 * so browsers cannot prefetch an iframe, MP4, or WebM resource. preload="none" alone
 * would not provide that guarantee across browsers.
 */
export function ProjectVideo({ title, video }: ProjectVideoProps) {
  const [activatedKey, setActivatedKey] = useState<string | null>(null);

  if (!video) {
    return (
      <div
        aria-label="Project video placeholder"
        className="flex aspect-video items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted text-muted-foreground"
      >
        <Play className="size-12" />
      </div>
    );
  }

  const key = mediaKey(video);
  const playing = activatedKey === key;
  const playerTitle = `${title} video`;

  if (!playing) {
    return (
      <button
        type="button"
        onClick={() => setActivatedKey(key)}
        aria-label={`Play the video for ${title}`}
        className="group relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-lg border border-border bg-muted"
      >
        {video.poster ? (
          <img
            src={video.poster}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover"
          />
        ) : null}
        <span className="relative flex size-16 items-center justify-center rounded-full bg-overlay/55 text-primary-foreground ring-1 ring-primary-foreground/40 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
          <Play className="size-7 translate-x-0.5" fill="currentColor" />
        </span>
      </button>
    );
  }

  if (video.source.kind === "youtube") {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${video.source.videoId}?autoplay=1&rel=0&playsinline=1`}
        title={playerTitle}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="aspect-video w-full rounded-lg border border-border"
      />
    );
  }

  return (
    <video
      aria-label={playerTitle}
      className="aspect-video w-full rounded-lg border border-border bg-muted"
      controls
      autoPlay
      playsInline
      preload="auto"
      poster={video.poster ?? undefined}
      muted={video.muted}
      loop={video.loop}
    >
      {video.source.sources.map((source) => (
        <source key={source.src} src={source.src} type={source.type} />
      ))}
      Your browser does not support this video. Use the video URL to open it directly.
    </video>
  );
}
