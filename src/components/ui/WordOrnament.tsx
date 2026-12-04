import { cn } from "@/lib/cn";

/**
 * Taste · Tradition · Service in eight of our guests' languages, as a faint
 * field behind the home hero (client's choice, Dec 2026).
 *
 * Served as one pre-drawn transparent image in brand gold
 * (public/images/ornament/word-field.webp, drawn from WordOrnamentText with
 * the real Noto script fonts by scripts/render-brand-images.py). Live text
 * would mean seven script fonts (about 750 KB) and a layout shift as each
 * arrived. Position and fade it from the parent, e.g. `absolute inset-0 opacity-[0.07]`.
 */
export function WordOrnament({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none select-none", className)}>
      <span className="sr-only">Taste, tradition and service.</span>
      <div
        aria-hidden="true"
        className="h-full w-full bg-[url(/images/ornament/word-field.webp)] [background-size:1420px_auto] bg-center bg-repeat md:[background-size:1600px_auto]"
      />
    </div>
  );
}
