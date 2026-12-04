"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * A short muted clip that plays only while at least half of it is on screen,
 * never under prefers-reduced-motion (the poster stays), and with a
 * pause/play button (WCAG 2.2.2: moving content longer than 5s must be
 * pausable). Once the guest pauses, it stays paused. preload="none", so
 * nothing downloads until it first plays.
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
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !still.matches && !userPaused.current) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.5 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      video.play().catch(() => {});
    } else {
      userPaused.current = true;
      video.pause();
    }
  };

  return (
    <>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={cn("h-full w-full object-cover", className)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause video" : "Play video"}
        className="absolute bottom-[9%] left-1/2 inline-flex size-10 -translate-x-1/2 items-center justify-center rounded-full bg-ink/70 text-parchment transition-colors hover:bg-ink/90 active:bg-ink focus-visible:outline-offset-2"
      >
        <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
          {playing ? <path d="M4 2.5h2.6v11H4zM9.4 2.5H12v11H9.4z" /> : <path d="M5 2.8v10.4L13.2 8z" />}
        </svg>
      </button>
    </>
  );
}
