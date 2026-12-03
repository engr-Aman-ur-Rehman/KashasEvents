"use client";

import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

/**
 * A horizontal scroll-snap row that starts in line with the page container and
 * runs off the right edge, so the next card always peeks. Swipe on touch;
 * previous/next buttons from 768px. The row itself is focusable, so the arrow
 * keys scroll it too.
 *
 * Children are the <li> items; give each `snap-start shrink-0` and a width.
 */
export function Rail({
  label,
  header,
  children,
  className,
}: {
  /** Accessible name for the row, e.g. "Live stations". */
  label: string;
  /** Heading block shown on the left of the controls. */
  header: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const id = useId();
  const ref = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft + el.clientWidth > el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const step = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: smooth ? "smooth" : "auto" });
  };

  const btn =
    "inline-flex size-12 items-center justify-center rounded-btn border border-(--accent) text-(--fg) transition-[background-color,opacity] duration-(--duration-quick) hover:bg-[color-mix(in_oklab,var(--accent)_18%,transparent)] active:bg-[color-mix(in_oklab,var(--accent)_32%,transparent)] disabled:opacity-30";

  return (
    <div className={className}>
      <div className="container-site flex items-end justify-between gap-8">
        <div className="min-w-0">{header}</div>
        <div className="hidden shrink-0 gap-3 md:flex">
          <button
            type="button"
            aria-controls={id}
            aria-label="Scroll back"
            disabled={atStart}
            onClick={() => step(-1)}
            className={btn}
          >
            <Icon name="arrow" className="rotate-180" />
          </button>
          <button
            type="button"
            aria-controls={id}
            aria-label="Scroll on"
            disabled={atEnd}
            onClick={() => step(1)}
            className={btn}
          >
            <Icon name="arrow" />
          </button>
        </div>
      </div>
      <ul
        id={id}
        ref={ref}
        role="list"
        aria-label={label}
        tabIndex={0}
        className={cn(
          "scrollbar-none mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pt-2 pb-6 md:mt-12 md:gap-7",
          // first card lines up with the container; the row bleeds off the right edge
          "pr-(--spacing-gutter) pl-[max(var(--spacing-gutter),calc((100vw-var(--container-site))/2+var(--spacing-gutter)))]",
          "scroll-pl-[max(var(--spacing-gutter),calc((100vw-var(--container-site))/2+var(--spacing-gutter)))]",
          "focus-visible:-outline-offset-2",
        )}
      >
        {children}
      </ul>
    </div>
  );
}
