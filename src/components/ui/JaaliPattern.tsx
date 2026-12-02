import { useId } from "react";
import { cn } from "@/lib/cn";

/**
 * Original geometric lattice: eight-point stars joined edge to edge, as if
 * cut in a stone jaali screen. For dark grounds only, at 4–6% opacity.
 * Sits absolutely behind section content; the parent needs `relative isolate`.
 */
export function JaaliPattern({
  className,
  opacity = 0.06,
  size = 56,
}: {
  className?: string;
  opacity?: number;
  size?: number;
}) {
  const id = useId();
  // Tile is 40×40 units; star centred at (20,20).
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none absolute inset-0 -z-10 h-full w-full text-(--accent)", className)}
      style={{ opacity }}
    >
      <defs>
        <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse" viewBox="0 0 40 40">
          <g fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinejoin="round">
            {/* the star: two interlaced squares */}
            <path d="M20 8 L32 20 L20 32 L8 20 Z" />
            <path d="M11.5 11.5 H28.5 V28.5 H11.5 Z" />
            {/* inner octagon */}
            <path d="M16.5 11.5 H23.5 L28.5 16.5 V23.5 L23.5 28.5 H16.5 L11.5 23.5 V16.5 Z" opacity="0.6" />
            {/* bridges to neighbouring stars */}
            <path d="M20 0 V8 M20 32 V40 M0 20 H8 M32 20 H40" />
            <path d="M0 0 L11.5 11.5 M40 0 L28.5 11.5 M0 40 L11.5 28.5 M40 40 L28.5 28.5" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
