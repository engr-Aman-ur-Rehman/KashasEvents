import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { site } from "@/data/site";
import { occasions } from "@/lib/occasions";
import { cn } from "@/lib/cn";
import { MenuIdeas } from "@/components/menu/AddToMenu";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { TbcText } from "@/components/ui/TbcText";

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: "Occasions",
    description:
      "Asian wedding caterers for Nikkah, Mehndi, Barat and Walima, Hindu, Sikh and multicultural receptions, mehndi nights, private celebrations and corporate events.",
    path: "/occasions",
  });
}

/** The wedding as a programme: the order of events on a printed invitation. Cultural description, not claims. */
const programme = [
  { name: "Mehndi", line: "Music, henna and chaat late into the night." },
  { name: "Nikkah", line: "The ceremony, and the first meal together." },
  { name: "Barat", line: "The dhol, the arrival, the grand dinner." },
  { name: "Walima", line: "The reception that brings it all to a close." },
];

function Programme() {
  return (
    <Section tone="ink" aria-labelledby="programme-title" padded={false} className="py-16 md:py-24">
      <div className="container-site">
        <div className="text-center">
          <p className="eyebrow">The wedding, in four gatherings</p>
          <h2 id="programme-title" className="mt-4 text-h2">
            One kitchen, from the Mehndi to the <em className="text-saffron">Walima</em>.
          </h2>
        </div>
        <ol className="relative mt-14 grid gap-y-10 md:mt-16 md:grid-cols-4 md:gap-x-6">
          {/* the gold thread through the programme (desktop) */}
          <span
            aria-hidden="true"
            className="absolute top-[0.7rem] right-[12.5%] left-[12.5%] hidden h-px bg-gold/60 md:block"
          />
          {programme.map((p) => (
            <li key={p.name} className="relative flex flex-col items-center text-center">
              <span aria-hidden="true" className="relative size-3.5 rotate-45 border border-gold bg-ink">
                <span className="absolute inset-[3px] bg-gold" />
              </span>
              <h3 className="mt-6 font-display text-[clamp(2.25rem,1.8rem+1.6vw,3.25rem)] leading-none font-bold">
                {p.name}
              </h3>
              <p className="mt-3 max-w-[15rem] text-(--fg-muted)">{p.line}</p>
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-12 max-w-xl text-center text-small text-(--fg-muted)">
          Every family does it differently, and the order changes from wedding to wedding. Tell us yours and we&rsquo;ll
          plan a menu for each day.
        </p>
      </div>
    </Section>
  );
}

export default function OccasionsPage() {
  return (
    <main id="main" tabIndex={-1} className="overflow-x-clip">
      <Section tone="parchment" padded={false} className="pt-12 pb-12 md:pt-20 md:pb-16">
        <div className="container-site">
          <h1 className="max-w-4xl text-h1">
            Weddings, mehndis and every gathering in <em className="text-(--accent-text)">between</em>.
          </h1>
          <p className="mt-5 max-w-2xl text-lede text-(--fg-muted)">
            We cater weddings, cultural nights, private celebrations, corporate events and community gatherings, at your
            venue, marquee or home, anywhere in {site.areaServed.join(" and ")}.
          </p>
          <nav aria-label="Occasions on this page" className="mt-8">
            <ul className="flex flex-wrap gap-2">
              {occasions.map((o) => (
                <li key={o.id}>
                  <a
                    href={`#${o.id}`}
                    className="inline-flex min-h-10 items-center rounded-btn border border-(--line) px-3.5 text-small font-medium hover:border-(--accent)"
                  >
                    {o.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Section>

      <Programme />

      {occasions.map((o, i) => {
        const flip = i % 2 === 1;
        return (
          <Section
            key={o.id}
            id={o.id}
            tone={i % 2 ? "cream" : "parchment"}
            aria-labelledby={`${o.id}-title`}
            padded={false}
            className="py-[clamp(3.5rem,2rem+5vw,7rem)]"
          >
            <div className="container-site grid items-start gap-y-10 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-x-14 lg:gap-x-20">
              {/* sticky outer, positioned inner: next/image fill needs a relative parent */}
              <div className={cn("md:sticky md:top-[calc(var(--header-h)+2rem)]", flip && "md:order-2")}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-img md:aspect-[4/5]">
                  <Image
                    src={o.photo.src}
                    alt={o.photo.alt}
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: o.photo.position }}
                  />
                  <span aria-hidden="true" className="absolute inset-3 rounded-[2px] border border-parchment/60" />
                </div>
              </div>

              <div className={cn(flip && "md:order-1")}>
                <h2 id={`${o.id}-title`} className="text-h1">
                  {o.name}
                </h2>
                <p className="mt-5 max-w-xl text-lede text-(--fg-muted)">
                  {o.intro ?? (
                    <>
                      Community and religious gatherings{" "}
                      <TbcText note="Which community and religious gatherings you cater for" />
                    </>
                  )}
                </p>

                <h3 className="mt-10 border-b border-(--line) pb-2 text-[1.25rem] font-semibold">
                  Ideas from our menu
                </h3>
                <div className="mt-3">
                  <MenuIdeas items={o.ideas} />
                </div>

                <div className="mt-10">
                  <Button href={`/enquire?occasion=${o.id}`}>{o.cta}</Button>
                </div>
              </div>
            </div>
          </Section>
        );
      })}
    </main>
  );
}
