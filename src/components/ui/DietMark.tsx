import type { Diet } from "@/data/menu";
import { cn } from "@/lib/cn";

const label: Record<Diet, string> = {
  veg: "Vegetarian",
  "non-veg": "Non-vegetarian",
};

/** Veg: a leaf with its midrib and veins. */
function Leaf() {
  return (
    <g>
      <path d="M5.4 18.6C4.7 10.4 10.1 4.7 19.4 4.5C19.6 13.6 13.8 19.3 5.4 18.6Z" fill="currentColor" />
      <path
        d="M6.4 17.6C9.7 14.1 12.8 10.9 16.7 7.4"
        fill="none"
        stroke="#F6F0E4"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M10.3 13.7L10 10.5M13.1 10.9L13.4 8.5M10.3 13.7L13.4 14M13.1 10.9L16.1 11.2"
        fill="none"
        stroke="#F6F0E4"
        strokeWidth="0.85"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path d="M5.8 18.2L3.6 20.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </g>
  );
}

/** Non-veg: a chicken leg, plump meat tapering to the bone and its knuckle. */
function ChickenLeg() {
  return (
    <g>
      {/* meat: a long teardrop on the diagonal, tapering into the bone */}
      <path
        d="M20.4 3.4C22.9 5.8 22 10.6 18.6 13.8C15.6 16.6 12 17 10.4 15.2L9.2 14C7.4 12.2 7.9 8.6 10.8 5.6C14 2.3 18 1.1 20.4 3.4Z"
        fill="currentColor"
      />
      {/* skin highlight */}
      <path
        d="M12.4 6.6C13.7 5 15.6 4.1 17.6 4.2"
        fill="none"
        stroke="#F6F0E4"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* bone */}
      <path d="M10.2 14.6L5.8 19" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      {/* knuckle */}
      <circle cx="3.95" cy="18.75" r="1.85" fill="currentColor" />
      <circle cx="6.05" cy="20.85" r="1.85" fill="currentColor" />
      {/* the bone's paler line, so it reads as bone, not meat */}
      <path d="M9.3 15.5L6.4 18.4" stroke="#F6F0E4" strokeWidth="0.8" strokeLinecap="round" opacity="0.6" />
    </g>
  );
}

/**
 * Diet seal: a small round stamp, like a mark on a printed menu card.
 * Leaf (green) for vegetarian, chicken leg (chilli) for non-vegetarian.
 * Shape and colour both differ, so it reads without colour vision.
 * Always on a parchment disc so it works on any ground.
 */
export function DietMark({
  diet,
  size = 20,
  className,
  showLabel = false,
}: {
  diet: Diet;
  size?: number;
  className?: string;
  /** Show the word beside the seal (filters, legends). */
  showLabel?: boolean;
}) {
  const veg = diet === "veg";
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-2 align-middle", className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
        className={veg ? "text-leaf" : "text-chilli"}
      >
        <circle cx="12" cy="12" r="11.1" fill="#F6F0E4" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="0.55" opacity="0.55" />
        <g transform="translate(4.1 4.1) scale(0.66)">{veg ? <Leaf /> : <ChickenLeg />}</g>
      </svg>
      {showLabel ? <span>{label[diet]}</span> : <span className="sr-only">{label[diet]}</span>}
    </span>
  );
}
