import { cn } from "@/lib/cn";

/**
 * Stand-in for a photo we don't have yet (see the shot list in docs/BRAND.md §7).
 * Fills its parent by default; pass `ratio` to give it its own shape.
 * Never replace this with stock photography.
 */
export function ImagePlaceholder({
  caption,
  ratio,
  className,
}: {
  /** What the real photo should show, e.g. "Kashmiri pink chai being poured". */
  caption: string;
  ratio?: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Photograph to come: ${caption}`}
      className={cn(
        "grain flex items-end bg-cream text-ink",
        ratio ? "relative w-full" : "absolute inset-0",
        className,
      )}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      <span aria-hidden="true" className="absolute inset-2.5 border border-gold/70" />
      <span aria-hidden="true" className="relative m-6 max-w-[22ch] sm:m-8">
        <span className="eyebrow block text-gold-deep">Photograph to come</span>
        <span className="mt-2 block font-display text-lg leading-snug italic">{caption}</span>
      </span>
    </div>
  );
}
