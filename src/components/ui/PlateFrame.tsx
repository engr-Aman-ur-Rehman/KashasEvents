import { useId, type ReactNode } from "react";
import type { Diet } from "@/data/menu";
import { cn } from "@/lib/cn";
import { DietMark } from "./DietMark";

/**
 * Food frames, seen from above: the dish sits in a brass (or clay) thali.
 * These replace the arch. Children fill the round photo area: next/image with
 * `fill` + object-cover, or <ImagePlaceholder>. Overhead photos work best.
 *
 *   Plate       → the round thali on its own
 *   DoilyThali  → the thali on a scalloped lace doily (the signature frame)
 *   LeafThali   → the thali on a banana leaf
 *   WaveCard    → a menu card whose photo ends in a soft wave
 *   CapsuleCard → a tall card with the thali breaking out of the top
 */

const brass =
  "conic-gradient(from 210deg, #7F6120, #E3B45C 12%, #C89B3C 25%, #7F6120 40%, #C89B3C 55%, #E3B45C 68%, #C89B3C 80%, #7F6120)";
const clay =
  "conic-gradient(from 210deg, color-mix(in oklab, #8E2F23 55%, #7F6120), color-mix(in oklab, #8E2F23 30%, #C89B3C) 15%, color-mix(in oklab, #8E2F23 60%, #1A1813) 45%, color-mix(in oklab, #8E2F23 35%, #7F6120) 70%, color-mix(in oklab, #8E2F23 55%, #7F6120))";

export function Plate({
  children,
  finish = "brass",
  beaded = true,
  className,
}: {
  children: ReactNode;
  finish?: "brass" | "clay";
  /** A ring of embossed beads around the rim, like a hammered brass thali. */
  beaded?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn("relative aspect-square rounded-full p-[6%]", className)}
      style={{ background: finish === "brass" ? brass : clay, boxShadow: "0 16px 32px -18px rgb(26 24 19 / 0.65)" }}
    >
      {beaded ? (
        <svg aria-hidden="true" viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full">
          <circle cx="50" cy="50" r="47" fill="none" stroke="#F6F0E4" strokeOpacity="0.5" strokeWidth="1.3" strokeLinecap="round" strokeDasharray="0.01 2.46" />
          <circle cx="50" cy="50" r="44.6" fill="none" stroke="#1A1813" strokeOpacity="0.35" strokeWidth="0.35" />
        </svg>
      ) : null}
      <div className="relative h-full w-full overflow-hidden rounded-full bg-(--surface)">
        {children}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_0_1px_rgb(246_240_228/0.25),inset_0_10px_24px_rgb(26_24_19/0.45)]"
        />
      </div>
    </div>
  );
}

/* ── Doily ───────────────────────────────────────────────────────────── */

const SCALLOPS = 22;
const doily = (() => {
  const c = 100;
  const r0 = 85; // where scallops meet
  const step = (2 * Math.PI) / SCALLOPS;
  const chord = 2 * r0 * Math.sin(step / 2);
  const rr = (chord / 2) * 1.02;
  const pt = (a: number, r: number) => `${(c + r * Math.cos(a)).toFixed(2)} ${(c + r * Math.sin(a)).toFixed(2)}`;
  let edge = `M${pt(0, r0)}`;
  for (let i = 1; i <= SCALLOPS; i++) edge += `A${rr.toFixed(2)} ${rr.toFixed(2)} 0 0 1 ${pt(i * step, r0)}`;
  edge += "Z";
  const loops = Array.from({ length: SCALLOPS }, (_, i) => {
    const a = (i + 0.5) * step;
    return { cx: c + 86 * Math.cos(a), cy: c + 86 * Math.sin(a) };
  });
  const petals = Array.from({ length: SCALLOPS }, (_, i) => {
    const a = i * step;
    return `M${pt(a, 76)}Q${pt(a + step / 2, 70)} ${pt(a + step, 76)}`;
  }).join("");
  return { edge, loops, petals };
})();

/** The signature frame: a beaded brass thali on a scalloped lace doily. */
export function DoilyThali({
  children,
  finish = "brass",
  className,
}: {
  children: ReactNode;
  finish?: "brass" | "clay";
  className?: string;
}) {
  return (
    <div className={cn("relative aspect-square", className)}>
      <svg aria-hidden="true" viewBox="0 0 200 200" className="absolute inset-0 h-full w-full overflow-visible">
        <path d={doily.edge} fill="#F6F0E4" stroke="var(--accent)" strokeOpacity="0.55" strokeWidth="0.6" />
        <g fill="none" stroke="var(--accent)" strokeOpacity="0.55" strokeWidth="0.7">
          {doily.loops.map((l, i) => (
            <circle key={i} cx={l.cx.toFixed(2)} cy={l.cy.toFixed(2)} r="5.2" />
          ))}
          <path d={doily.petals} />
          <circle cx="100" cy="100" r="79.5" strokeDasharray="0.01 2.6" strokeLinecap="round" strokeWidth="1.1" />
        </g>
      </svg>
      <div className="absolute inset-[16.5%]">
        <Plate finish={finish}>{children}</Plate>
      </div>
    </div>
  );
}

/* ── Banana leaf ─────────────────────────────────────────────────────── */

const leafGreen = "color-mix(in oklab, #3E7A3A 60%, #2F3B26)";

/** The thali resting on a banana leaf: a nod to South Indian and Sri Lankan service. */
export function LeafThali({ children, className }: { children: ReactNode; className?: string }) {
  const clipId = `leaf-${useId().replace(/:/g, "")}`;
  const veins = Array.from({ length: 15 }, (_, i) => {
    const x = 28 + i * 10;
    return `M${x} 60L${x - 13} 22M${x} 60L${x - 13} 98`;
  }).join("");
  return (
    <div className={cn("relative aspect-[5/4]", className)}>
      <svg aria-hidden="true" viewBox="0 0 200 120" className="absolute inset-0 h-full w-full">
        <g transform="rotate(-12 100 60)">
          <path d="M6 60C30 16 150 8 196 56C150 108 30 104 6 60Z" fill={leafGreen} />
          <path d="M6 60C30 16 150 8 196 56C150 108 30 104 6 60Z" fill="none" stroke="#C89B3C" strokeOpacity="0.5" strokeWidth="0.6" />
          <clipPath id={clipId}>
            <path d="M6 60C30 16 150 8 196 56C150 108 30 104 6 60Z" />
          </clipPath>
          <g clipPath={`url(#${clipId})`} stroke="#F6F0E4" strokeOpacity="0.16" strokeWidth="0.6">
            <path d={veins} />
          </g>
          <path d="M6 60L196 56" stroke="#F6F0E4" strokeOpacity="0.4" strokeWidth="1.4" />
        </g>
      </svg>
      <div className="absolute top-[10%] left-1/2 w-[62%] -translate-x-1/2">
        <Plate>{children}</Plate>
      </div>
    </div>
  );
}

/* ── Cards ───────────────────────────────────────────────────────────── */

const waveMask = `url("data:image/svg+xml;utf8,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'><path d='M0 0H100V86C84 97 66 78 50 87S16 97 0 86Z'/></svg>",
)}")`;

/** A dish card whose photo ends in a soft wave. */
export function WaveCard({
  children,
  title,
  diet,
  meta,
  className,
}: {
  children: ReactNode;
  title: string;
  diet?: Diet;
  /** One short line under the name, e.g. the course or "+£3 per guest". */
  meta?: string;
  className?: string;
}) {
  return (
    <figure className={cn("overflow-hidden rounded-card border border-(--line) bg-(--surface)", className)}>
      <div
        className="relative aspect-[4/3.6]"
        style={{ WebkitMask: `${waveMask} center / 100% 100% no-repeat`, mask: `${waveMask} center / 100% 100% no-repeat` }}
      >
        {children}
      </div>
      <figcaption className="px-5 pt-1 pb-5 text-center">
        <span className="flex items-center justify-center gap-2.5">
          {diet ? <DietMark diet={diet} size={20} /> : null}
          <span className="font-display text-h3 leading-tight font-bold">{title}</span>
        </span>
        {meta ? <span className="mt-1.5 block text-small text-(--accent-text)">{meta}</span> : null}
      </figcaption>
    </figure>
  );
}

/** A tall card with the thali breaking out of the top, as on a printed menu. */
export function CapsuleCard({
  children,
  title,
  diet,
  meta,
  badge,
  className,
}: {
  children: ReactNode;
  title: string;
  diet?: Diet;
  meta?: string;
  /** Sits on the plate's shoulder, e.g. <SpecialBadge/> or a diet seal. */
  badge?: ReactNode;
  className?: string;
}) {
  return (
    <figure className={cn("relative pt-[6%]", className)}>
      <div className="rounded-full border border-(--accent)/70 px-[9%] pt-[9%] pb-[22%] text-center">
        <div className="relative">
          <Plate>{children}</Plate>
          {badge ? <span className="absolute -top-1 -right-2">{badge}</span> : null}
        </div>
        <figcaption className="mt-7">
          {diet ? <DietMark diet={diet} size={22} className="mb-3" /> : null}
          <span className="block font-display text-h3 leading-tight font-bold">{title}</span>
          {meta ? <span className="mt-2 block text-small text-(--fg-muted)">{meta}</span> : null}
        </figcaption>
      </div>
    </figure>
  );
}
