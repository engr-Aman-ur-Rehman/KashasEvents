"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Fade + 16px rise, once, when the element enters the viewport.
 * The hidden state lives in CSS (globals.css, [data-reveal]) and only applies
 * when scripting is on and motion is allowed, so content never stays hidden.
 * `index` staggers siblings by 80ms.
 */
export function Reveal({
  children,
  index = 0,
  as: Tag = "div",
  className,
}: {
  children: ReactNode;
  index?: number;
  as?: "div" | "li" | "section" | "article" | "figure";
  className?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.setAttribute("data-shown", "");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-shown", "");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      data-reveal=""
      className={className}
      style={index ? ({ "--reveal-index": index } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
