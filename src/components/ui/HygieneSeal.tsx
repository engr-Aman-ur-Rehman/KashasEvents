import { useId } from "react";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

const rimText = {
  fill: "#E3B45C",
  fontFamily: "var(--font-sans)",
  fontSize: 10.5,
  fontWeight: 600,
  letterSpacing: 2.4,
} as const;

/**
 * Our own seal for the food hygiene rating, in brand colours: the rating set
 * like a wax seal, "Food hygiene rating" over the top of the rim and the
 * council along the bottom (both reading upright). Deliberately nothing like
 * the FSA's green-and-black rating sticker, which we must not imitate.
 */
export function HygieneSeal({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  const { rating, label, authority } = site.hygiene;
  return (
    <svg
      viewBox="0 0 200 200"
      role="img"
      aria-label={`Food hygiene rating ${rating} out of 5, ${label}, ${authority}`}
      className={cn("block h-auto w-full", className)}
    >
      <defs>
        {/* over the top, left to right */}
        <path id={`top-${id}`} d="M23 100A77 77 0 0 1 177 100" />
        {/* under the bottom, left to right, so the letters stand upright */}
        <path id={`bottom-${id}`} d="M14 100A86 86 0 0 0 186 100" />
      </defs>
      <circle cx="100" cy="100" r="97" fill="#1A1813" />
      <circle cx="100" cy="100" r="91" fill="none" stroke="#C89B3C" strokeWidth="1" />
      <circle cx="100" cy="100" r="64" fill="none" stroke="#C89B3C" strokeWidth="0.9" />
      <circle
        cx="100"
        cy="100"
        r="58.5"
        fill="none"
        stroke="#C89B3C"
        strokeOpacity="0.7"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeDasharray="0.01 3.2"
      />
      <text {...rimText}>
        <textPath href={`#top-${id}`} startOffset="50%" textAnchor="middle">
          FOOD HYGIENE RATING
        </textPath>
      </text>
      <text {...rimText}>
        <textPath href={`#bottom-${id}`} startOffset="50%" textAnchor="middle">
          {authority.toUpperCase()}
        </textPath>
      </text>
      {/* lozenges at 3 and 9 o'clock between the two inscriptions */}
      <path d="M18.5 96.5L22 100l-3.5 3.5L15 100z" fill="#C89B3C" />
      <path d="M181.5 96.5L185 100l-3.5 3.5L178 100z" fill="#C89B3C" />
      <text
        x="100"
        y="117"
        textAnchor="middle"
        fill="#F6F0E4"
        fontFamily="var(--font-display)"
        fontSize="68"
        fontWeight="700"
      >
        {rating}
      </text>
      <text
        x="100"
        y="133"
        textAnchor="middle"
        fill="#E3B45C"
        fontFamily="var(--font-sans)"
        fontSize="8"
        fontWeight="600"
        letterSpacing="2"
      >
        OUT OF 5
      </text>
      <text
        x="100"
        y="150"
        textAnchor="middle"
        fill="#F6F0E4"
        fontFamily="var(--font-display)"
        fontSize="13"
        fontStyle="italic"
      >
        {label}
      </text>
    </svg>
  );
}
