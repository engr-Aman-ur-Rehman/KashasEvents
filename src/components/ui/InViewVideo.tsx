"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

/**
 * A short muted clip that plays only while at least half of it is on screen,
 * and never under prefers-reduced-motion (the poster stays). preload="none",
 * so nothing downloads until it is first played.
 */
export function InViewVideo({
  src,
  poster,
  label,
  className,
}: {
  src: string;
  poster: string;
  /** What the clip shows, for screen readers. */
  label: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !still.matches) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.5 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
