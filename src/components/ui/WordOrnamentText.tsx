import { Fragment } from "react";
import { languages, values, words, type Value } from "@/data/words";
import { scriptFont } from "@/app/script-fonts";
import { cn } from "@/lib/cn";

function Lozenge() {
  return (
    <svg width="6" height="6" viewBox="0 0 8 8" aria-hidden="true" className="shrink-0 opacity-60">
      <path d="M4 0L8 4L4 8L0 4Z" fill="currentColor" />
    </svg>
  );
}

function Word({ value, langId }: { value: Value; langId: string }) {
  const l = languages.find((x) => x.id === langId)!;
  return (
    <span
      lang={l.lang}
      dir={l.dir}
      className={cn(scriptFont[l.script], "whitespace-nowrap", l.script === "nastaliq" && "text-[0.92em]")}
    >
      {words[value][langId][0]}
    </span>
  );
}

/**
 * The live-text version, for the style guide and for drawing the image that
 * the site actually uses (scripts/render-brand-images.py → WordOrnament).
 * It loads seven script fonts, so it is not used on public pages.
 *
 * Taste · Tradition · Service in eight of our guests' languages, set small:
 * all 24 words flowing as one faint field behind a hero headline (the layout
 * the client chose, Dec 2026). Position and fade it from the parent, e.g.
 * `absolute inset-0 -z-10 opacity-[0.07]`.
 *
 * Decorative: hidden from screen readers, which get the English values once.
 */
export function WordOrnamentText({
  repeat = 1,
  className,
}: {
  /** How many times to run through all 24 words, to fill a large area evenly. */
  repeat?: number;
  className?: string;
}) {
  return (
    <div className={cn("pointer-events-none select-none", className)}>
      <span className="sr-only">Taste, tradition and service.</span>
      <p
        aria-hidden="true"
        className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-center leading-[2.2] text-(--accent)"
      >
        {Array.from({ length: repeat }).flatMap((_, r) =>
          // offset each pass so the same word never stacks above itself
          [...values.slice(r % 3), ...values.slice(0, r % 3)].flatMap((v) =>
            languages.map((l) => (
              <Fragment key={`${r}-${v.id}-${l.id}`}>
                <Word value={v.id} langId={l.id} />
                <Lozenge />
              </Fragment>
            )),
          ),
        )}
      </p>
    </div>
  );
}
