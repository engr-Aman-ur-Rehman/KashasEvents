"use client";

import { useRef, type KeyboardEvent } from "react";
import type { Course } from "@/data/menu";
import { cn } from "@/lib/cn";

/**
 * Every course as a tab. One scrollable row at all sizes: chips on phones,
 * underlined tabs from 1024px. The count beside a course shows how many of
 * its dishes are on the menu. Arrow keys, Home and End move between tabs.
 */
export function CourseNav({
  courses,
  active,
  counts,
  onSelect,
  idFor,
}: {
  courses: readonly Course[];
  active: string;
  counts: Record<string, number>;
  onSelect: (id: string) => void;
  idFor: (courseId: string) => { tab: string; panel: string };
}) {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = courses.length;
    const next =
      e.key === "ArrowRight"
        ? (i + 1) % n
        : e.key === "ArrowLeft"
          ? (i - 1 + n) % n
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? n - 1
              : null;
    if (next === null) return;
    e.preventDefault();
    const id = courses[next].id;
    onSelect(id);
    refs.current[id]?.focus();
    refs.current[id]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  return (
    <div
      role="tablist"
      aria-label="Courses"
      className="scrollbar-none -mx-(--spacing-gutter) flex gap-2 overflow-x-auto px-(--spacing-gutter) py-3 lg:mx-0 lg:gap-7 lg:px-0 lg:py-0"
    >
      {courses.map((c, i) => {
        const on = c.id === active;
        const ids = idFor(c.id);
        const n = counts[c.id] ?? 0;
        return (
          <button
            key={c.id}
            ref={(el) => {
              refs.current[c.id] = el;
            }}
            type="button"
            role="tab"
            id={ids.tab}
            aria-selected={on}
            aria-controls={ids.panel}
            tabIndex={on ? 0 : -1}
            onClick={() => onSelect(c.id)}
            onKeyDown={(e) => onKey(e, i)}
            className={cn(
              "flex shrink-0 items-center gap-2 whitespace-nowrap transition-colors duration-(--duration-quick) active:opacity-70 lg:focus-visible:-outline-offset-2",
              // phones: chips
              "min-h-10 rounded-btn border px-3.5 text-small font-medium",
              on ? "border-ink bg-ink text-parchment" : "border-(--line) text-(--fg) hover:border-(--accent)",
              // desktop: underlined tabs
              "lg:min-h-14 lg:rounded-none lg:border-0 lg:border-b-2 lg:bg-transparent lg:px-0 lg:font-display lg:text-[1.125rem] lg:font-semibold",
              on
                ? "lg:border-(--accent) lg:text-(--fg)"
                : "lg:border-transparent lg:text-(--fg-muted) lg:hover:text-(--fg)",
            )}
          >
            {c.title}
            {n ? (
              <span
                className={cn(
                  "inline-flex min-w-5 items-center justify-center rounded-full px-1.5 font-sans text-[0.6875rem] leading-5 font-semibold",
                  on ? "bg-gold text-ink" : "bg-(--line) text-ink",
                )}
              >
                {n}
                <span className="sr-only"> chosen</span>
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
