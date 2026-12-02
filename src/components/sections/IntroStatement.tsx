import { taglines } from "@/data/site";
import { GoldRule } from "@/components/ui/GoldRule";
import { Section } from "@/components/ui/Section";

/**
 * The opening statement under the hero. Left-aligned in the same two
 * columns as the hero, so the thali overhanging from above has the right
 * column to itself. On phones the thali sits above, so the top padding
 * grows with the overhang (the hero's -mb-[34%] of the column width).
 */
export function IntroStatement() {
  return (
    <Section
      tone="parchment"
      aria-labelledby="intro-title"
      className="pt-[calc(var(--spacing-section)+30vw)] md:pt-section"
    >
      <div className="container-site grid md:grid-cols-[1.1fr_0.9fr] md:gap-x-10 lg:gap-x-16">
        <div className="max-w-[42rem]">
          <p className="eyebrow">From the family behind Kashas Royal and Imperial House</p>
          <GoldRule align="start" className="mt-5" />
          <h2
            id="intro-title"
            className="mt-8 text-[clamp(1.875rem,1.4rem+2vw,3.25rem)] leading-[1.12] font-semibold text-balance"
          >
            {taglines.intro}
          </h2>
        </div>
        {/* Desktop: the story sits under the overhanging thali, level with the end of the statement */}
        <p className="mt-8 max-w-(--container-prose) text-lede text-(--fg-muted) md:mt-0 md:self-end">
          For years our family has fed weddings, mehndis and celebrations of hundreds of guests in our own halls in
          Romford and Croydon. Kashas Events brings that same kitchen and the same team to wherever you&rsquo;re
          celebrating, with the same care for every plate.
        </p>
      </div>
    </Section>
  );
}
