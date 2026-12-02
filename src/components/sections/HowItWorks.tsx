import { cn } from "@/lib/cn";
import { Section } from "@/components/ui/Section";

/** docs/CONTENT.md §5, How it works. A real sequence, so the steps are numbered. */
const steps = [
  { title: "Tell us about your event.", text: "Date, guests, venue and the kind of food you love." },
  { title: "Taste and shape your menu.", text: "A private tasting and consultation with our team." },
  { title: "We plan every detail.", text: "Timings, service style, live stations and dietary needs." },
  {
    title: "We cook, serve and clear.",
    text: "Our own chefs and staff, from the first canapé to the last cup of chai.",
  },
];

/**
 * Four steps on one thin gold line: across the page from 768px (a single
 * rule through the numbered rings), down the left on phones.
 */
export function HowItWorks() {
  return (
    <Section tone="cream" aria-labelledby="how-title" className="py-[clamp(4rem,2.5rem+5vw,7.5rem)]">
      <div className="container-site">
        <h2 id="how-title" className="max-w-3xl text-h2">
          From first call to the last cup of <em className="text-(--accent-text)">chai</em>.
        </h2>

        <ol className="relative mt-12 grid gap-y-10 md:mt-16 md:grid-cols-4 md:gap-x-8">
          {/* Desktop: one rule from the first ring's centre to the last (4 columns, 2rem gaps) */}
          <span
            aria-hidden="true"
            className="absolute top-6 right-[calc(25%-3rem)] left-6 hidden h-px bg-(--accent) md:block"
          />
          {steps.map((s, i) => (
            <li key={s.title} className="relative pl-16 md:pl-0">
              {/* Phones: a segment down to the next ring */}
              {i < steps.length - 1 ? (
                <span aria-hidden="true" className="absolute top-12 -bottom-10 left-6 w-px bg-(--accent) md:hidden" />
              ) : null}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-0 left-0 flex size-12 items-center justify-center rounded-full border border-(--accent) bg-(--ground) font-display text-[1.375rem] leading-none font-bold text-(--accent-text) md:relative",
                )}
              >
                {i + 1}
              </span>
              <h3 className="pt-2.5 text-[1.375rem] leading-snug md:mt-6 md:pt-0">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-2 max-w-xs text-(--fg-muted)">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
