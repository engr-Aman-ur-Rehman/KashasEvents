import Image from "next/image";
import { photos } from "@/lib/images";
import { cn } from "@/lib/cn";
import { Section } from "@/components/ui/Section";

/** docs/CONTENT.md §5, Service styles. Numbered like the set menus on a printed banquet card. */
const styles = [
  {
    title: "Welcome drinks & canapés",
    text: "Mocktails, fresh juices and passed bites as guests arrive.",
  },
  {
    title: "Three-course banquet",
    text: "Starters, mains with rice, naan and sundries, then dessert, with waiter service.",
    featured: true,
  },
  {
    title: "Live stations",
    text: "Champ, tawa, BBQ, jalebi and gol gappe, cooked in front of your guests.",
  },
  {
    title: "Chai & desserts",
    text: "Kashmiri pink chai, karak and masala chai alongside gajar halwa, ras malai and falooda.",
  },
];

/**
 * Editorial list, not cards: the heading holds still on the left (desktop)
 * while the four styles run down the right, ruled like a menu card. The
 * banquet row carries a photograph.
 */
export function ServiceStyles() {
  const table = photos.tableSetting;
  return (
    <Section tone="parchment" aria-labelledby="styles-title">
      <div className="container-site grid gap-y-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-x-20">
        <header className="lg:sticky lg:top-[calc(var(--header-h)+3rem)] lg:self-start">
          <h2 id="styles-title" className="text-h1">
            Four ways to <em className="text-(--accent-text)">serve</em>.
          </h2>
          <p className="mt-5 max-w-sm text-lede text-(--fg-muted)">
            Choose one, or bring them together across the day.
          </p>
        </header>

        <ol className="border-b border-(--line)">
          {styles.map((s, i) => (
            <li
              key={s.title}
              className={cn(
                "grid grid-cols-[4.25rem_minmax(0,1fr)] gap-x-5 border-t border-(--line) py-8 sm:grid-cols-[6rem_minmax(0,1fr)] md:py-10",
                s.featured && "md:py-12",
              )}
            >
              <p
                aria-hidden="true"
                className="font-display text-[clamp(3rem,2.2rem+3vw,5.5rem)] leading-[0.8] font-semibold text-(--accent-text)"
              >
                <span className="mr-0.5 align-top text-[0.26em] font-normal tracking-wide italic">No.</span>
                {i + 1}
              </p>
              <div
                className={cn(s.featured && "md:grid md:grid-cols-[minmax(0,1fr)_14rem] md:items-start md:gap-x-10")}
              >
                <div>
                  <h3 className="text-[clamp(1.5rem,1.25rem+1vw,2.25rem)] leading-tight">
                    <span className="sr-only">{i + 1}. </span>
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-md text-(--fg-muted)">{s.text}</p>
                </div>
                {s.featured ? (
                  <figure className="relative mt-6 aspect-[4/5] w-full max-w-[16rem] overflow-hidden rounded-img md:mt-0">
                    <Image
                      src={table.src}
                      alt={table.alt}
                      fill
                      sizes="(min-width: 768px) 224px, 256px"
                      className="object-cover"
                      style={{ objectPosition: table.position }}
                    />
                    <span aria-hidden="true" className="absolute inset-2 rounded-[2px] border border-parchment/60" />
                  </figure>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
