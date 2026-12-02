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
 * Taste · Tradition · Service in eight of our guests' languages, set small.
 *
 * layout="rows"  → three centred lines, one per value, each led by the English
 *                  word in tracked capitals. For the band above the footer.
 * layout="field" → all 24 words flowing as one faint texture. For behind a hero.
 *
 * Decorative: hidden from screen readers, which get the English values once.
 */
export function WordOrnament({
  layout = "rows",
  repeat = 1,
  className,
}: {
  layout?: "rows" | "field";
  /** field only: how many times to run through all 24 words, to fill a large area evenly. */
  repeat?: number;
  className?: string;
}) {
  const sr = <span className="sr-only">Taste, tradition and service.</span>;

  if (layout === "field") {
    return (
      <div className={cn("pointer-events-none select-none", className)}>
        {sr}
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

  return (
    <div className={cn("select-none", className)}>
      {sr}
      <div aria-hidden="true" className="space-y-3 text-(--accent) md:space-y-2">
        {values.map((v) => (
          <p
            key={v.id}
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 leading-[2.1] md:gap-x-5"
          >
            <span className="eyebrow mr-1 w-full text-center md:w-auto md:text-left">{v.english}</span>
            {languages.map((l, i) => (
              <Fragment key={l.id}>
                {i > 0 ? <Lozenge /> : null}
                <Word value={v.id} langId={l.id} />
              </Fragment>
            ))}
          </p>
        ))}
      </div>
    </div>
  );
}
