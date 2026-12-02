"use client";

import { useEffect, useRef } from "react";

/**
 * Marks the site header with data-scrolled once the page has moved past the
 * top. Watches a small sentinel with IntersectionObserver rather than
 * listening to every scroll event.
 */
export function HeaderScrollWatch({ headerId }: { headerId: string }) {
  const sentinel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const header = document.getElementById(headerId);
    const el = sentinel.current;
    if (!header || !el) return;
    const io = new IntersectionObserver(([entry]) => {
      header.toggleAttribute("data-scrolled", !entry.isIntersecting);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [headerId]);

  // Absolute to the document: render it outside the fixed header.
  return <div ref={sentinel} aria-hidden="true" className="pointer-events-none absolute top-0 left-0 h-12 w-px" />;
}
