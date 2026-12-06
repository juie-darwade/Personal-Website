import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import girl from "@/assets/girl_torso.webp";
import learning from "@/assets/scene_learning.webp";
import travelling from "@/assets/scene_travelling.webp";
import building from "@/assets/scene_building.webp";

const scenes = [
  { src: learning, label: "Builder", width: 640, height: 434, x: 20, y: 26, rotation: -7 },
  { src: building, label: "Reader", width: 640, height: 482, x: 50, y: 12, rotation: 0 },
  { src: travelling, label: "Explorer", width: 410, height: 331, x: 80, y: 26, rotation: 7 },
];

export function GirlSlideshow() {
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setAutoPlay(!motion.matches && !document.hidden);
    update();
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    if (!autoPlay || interacting) return;
    setPicked(false);
    const pick = window.setTimeout(() => setPicked(true), 1400);
    const next = window.setTimeout(() => setActive((index) => (index + 1) % scenes.length), 4800);
    return () => {
      window.clearTimeout(pick);
      window.clearTimeout(next);
    };
  }, [active, autoPlay, interacting]);

  return (
    <div
      className="relative aspect-square w-full"
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocusCapture={() => setInteracting(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false);
      }}
    >
      <img
        src={girl}
        width={800}
        height={770}
        decoding="async"
        alt="Me, seen from behind, choosing what describes me best"
        className="absolute bottom-0 left-1/2 w-[62%] -translate-x-[60%] mix-blend-multiply [mask-image:linear-gradient(to_bottom,black_80%,transparent)]"
      />
      <div className="absolute left-0 top-[66%] max-w-[65%] rounded-lg bg-card/80 px-3 py-2 text-sm font-medium italic text-card-foreground shadow-sm sm:px-4 sm:text-base">
        What describes me best?
      </div>
      {scenes.map((scene, index) => {
        const isActive = index === active;
        const focused = isActive && picked;
        // Only geometric positioning is inline; visual roles use theme tokens.
        const position = focused
          ? {
              left: "50%",
              top: "28%",
              transform: "translate(-50%, -50%) rotate(0deg) scale(1.9)",
              opacity: 1,
              zIndex: 20,
            }
          : {
              left: `${scene.x}%`,
              top: `${scene.y}%`,
              transform: `translate(-50%, -50%) rotate(${scene.rotation}deg) scale(${isActive ? 1.08 : 1})`,
              opacity: picked ? 0.2 : isActive ? 1 : 0.75,
              zIndex: isActive ? 10 : 1,
            };
        return (
          <Button
            key={scene.label}
            variant="activity"
            aria-label={scene.label}
            aria-pressed={isActive}
            onClick={() => {
              setActive(index);
              setPicked(true);
            }}
            style={position}
            className={`absolute block h-auto w-[22%] rounded-lg whitespace-normal transition-[left,top,transform,opacity] duration-700 ease-in-out ${isActive ? "ring-2 ring-ring" : ""}`}
          >
            <img
              src={scene.src}
              alt=""
              width={scene.width}
              height={scene.height}
              decoding="async"
              className="aspect-square w-full object-cover"
            />
            <span className="block py-1 text-[10px] font-semibold">{scene.label}</span>
          </Button>
        );
      })}
    </div>
  );
}
