import type { Diet } from "@/data/menu";

/**
 * Candidate diet marks (prototype). Same colours as before (leaf / chilli),
 * but the shape itself says what it is: a leaf for veg, a drumstick for non-veg.
 * Shapes differ as well as colours, so they still work for colour-blind guests.
 */

export type MarkStyle = "glyph" | "square" | "seal";

function Leaf() {
  return (
    <g>
      <path d="M5.2 18.8C4.6 10.4 10 4.6 19.4 4.4C19.6 13.6 13.8 19.4 5.2 18.8Z" fill="currentColor" />
      <path d="M6.2 17.8C9.5 14.2 12.6 11 16.6 7.4" fill="none" stroke="#F6F0E4" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M10.2 13.8L9.9 10.6M12.9 11.1L13.2 8.6M10.2 13.8L13.2 14.1" fill="none" stroke="#F6F0E4" strokeWidth="0.8" strokeLinecap="round" opacity="0.8" />
      <path d="M5.6 18.4L3.4 20.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
}

function Drumstick() {
  return (
    <g>
      <path
        d="M10.9 13.1C8.4 10.6 8.9 6.4 12 4.6C15 2.9 19 3.9 20.2 7.2C21.4 10.4 19.3 14.3 15.8 14.9C13.9 15.2 12.2 14.4 10.9 13.1Z"
        fill="currentColor"
      />
      <path d="M11.6 12.4L6.4 17.6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="4.6" cy="17.6" r="1.8" fill="currentColor" />
      <circle cx="6.4" cy="19.4" r="1.8" fill="currentColor" />
      <path d="M13.2 6.6C14.2 5.9 15.6 5.7 16.8 6.1" fill="none" stroke="#F6F0E4" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
    </g>
  );
}

const label: Record<Diet, string> = { veg: "Vegetarian", "non-veg": "Non-vegetarian" };

export function DietMarkOption({
  diet,
  style,
  size = 18,
}: {
  diet: Diet;
  style: MarkStyle;
  size?: number;
}) {
  const veg = diet === "veg";
  const color = veg ? "text-leaf" : "text-chilli";
  const glyph = veg ? <Leaf /> : <Drumstick />;

  return (
    <span className="inline-flex shrink-0 items-center align-middle">
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={color}>
        {style === "glyph" ? glyph : null}
        {style === "square" ? (
          <>
            <rect x="1" y="1" width="22" height="22" rx="2.5" fill="#F6F0E4" stroke="currentColor" strokeWidth="1.8" />
            <g transform="translate(4.2 4.2) scale(0.65)">{glyph}</g>
          </>
        ) : null}
        {style === "seal" ? (
          <>
            <circle cx="12" cy="12" r="11" fill="#F6F0E4" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.6" />
            <g transform="translate(4.8 4.8) scale(0.6)">{glyph}</g>
          </>
        ) : null}
      </svg>
      <span className="sr-only">{label[diet]}</span>
    </span>
  );
}
