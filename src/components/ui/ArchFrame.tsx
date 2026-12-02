import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Mughal mehrab arch. The signature shape: use on at most 1–2 images per page.
 * Children fill the frame (use next/image with `fill`, or <ImagePlaceholder>).
 *
 * The crown keeps its proportions at any width; only the straight sides stretch.
 */
export function ArchFrame({
  children,
  ratio = "3 / 4",
  keyline = false,
  className,
  style,
}: {
  children: ReactNode;
  /** CSS aspect-ratio of the whole frame. */
  ratio?: string;
  /** A thin gold arch drawn just inside the image edge. */
  keyline?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={cn("@container relative", className)} style={{ aspectRatio: ratio, ...style }}>
      <div className="arch absolute inset-0 overflow-hidden bg-(--surface)">{children}</div>
      {keyline ? <ArchKeyline /> : null}
    </div>
  );
}

/** Gold outline that follows the arch, inset from the image edge. */
function ArchKeyline() {
  return (
    <div aria-hidden="true" className="@container pointer-events-none absolute inset-2.5 sm:inset-3.5">
      <svg
        viewBox="0 0 100 56"
        preserveAspectRatio="xMidYMin meet"
        className="absolute inset-x-0 top-0 h-auto w-full overflow-visible"
      >
        <path
          d="M0 56V31C0 15 20 9.5 37 5.4C43.5 3.8 47.6 2.4 50 0C52.4 2.4 56.5 3.8 63 5.4C80 9.5 100 15 100 31V56"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          opacity="0.9"
        />
      </svg>
      {/* -0.5px so the 1px border sits centred on the edge, like the SVG stroke above it */}
      <div className="absolute -inset-x-[0.5px] top-[55.5cqw] -bottom-[0.5px] border-x border-b border-gold/90" />
    </div>
  );
}
