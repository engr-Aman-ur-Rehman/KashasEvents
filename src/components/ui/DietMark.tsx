import type { Diet } from "@/data/menu";
import { cn } from "@/lib/cn";

const label: Record<Diet, string> = {
  veg: "Vegetarian",
  "non-veg": "Non-vegetarian",
};

/**
 * The familiar South Asian food mark: a square with a dot (veg, green) or a
 * triangle (non-veg, chilli). Always on a parchment tile so it reads on any
 * ground, and always with text for screen readers.
 */
export function DietMark({
  diet,
  size = 14,
  className,
  showLabel = false,
}: {
  diet: Diet;
  size?: number;
  className?: string;
  /** Show the word beside the mark (used in filters and legends). */
  showLabel?: boolean;
}) {
  const veg = diet === "veg";
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-2 align-middle", className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 14 14"
        aria-hidden="true"
        focusable="false"
        className={veg ? "text-leaf" : "text-chilli"}
      >
        <rect x="0.75" y="0.75" width="12.5" height="12.5" rx="1.5" fill="var(--color-parchment)" stroke="currentColor" strokeWidth="1.5" />
        {veg ? <circle cx="7" cy="7" r="3" fill="currentColor" /> : <path d="M7 3.6 L10.4 9.8 H3.6 Z" fill="currentColor" />}
      </svg>
      {showLabel ? <span>{label[diet]}</span> : <span className="sr-only">{label[diet]}</span>}
    </span>
  );
}
