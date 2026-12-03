import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/data/site";
import { AreaMap } from "@/components/sections/ServiceArea";
import { FamilyOfVenues, HygieneBlock } from "@/components/sections/TrustBlocks";
import { GoldRule } from "@/components/ui/GoldRule";
import { Icon } from "@/components/ui/Icon";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Section } from "@/components/ui/Section";
import { TbcText } from "@/components/ui/TbcText";

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: "About us",
    description:
      "Kashas Events is the outdoor and event catering arm of the family behind Kashas Royal, Imperial House Banqueting and Kashas Suite Croydon, with kitchens in Romford and Croydon.",
    path: "/about",
  });
}

/**
 * The family story is the client's to tell. Until it arrives, each paragraph
 * is a visible [TBC] naming what belongs there. Never fill these in.
 * TODO(client): family story, founders' names, years, family photo.
 */
const story = [
  {
    note: "Family story: how the family began in hospitality",
    prompt: "How the family began in hospitality, and when.",
  },
  {
    note: "Family story: opening the venues",
    prompt: "Opening Kashas Royal in Romford, then Imperial House Banqueting and Kashas Suite in Croydon.",
  },
  {
    note: "Family story: why Kashas Events",
    prompt: "Why the family started Kashas Events, and what matters most to them when feeding guests.",
  },
];

export default function AboutPage() {
  return (
    <main id="main" tabIndex={-1} className="overflow-x-clip">
      {/* Intro */}
      <Section tone="parchment" padded={false} className="pt-12 pb-14 md:pt-20 md:pb-20">
        <div className="container-site grid gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-x-16">
          <h1 className="text-h1">
            Our family, our kitchens, our <em className="text-(--accent-text)">team</em>.
          </h1>
          <p className="text-lede text-(--fg-muted)">
            For years our family has fed weddings, mehndis and celebrations of hundreds of guests in our own halls in
            Romford and Croydon. Kashas Events brings that same kitchen and the same team to wherever you&rsquo;re
            celebrating, with the same care for every plate.
          </p>
        </div>
      </Section>

      {/* The family story: placeholders until the client writes it */}
      <Section tone="cream" aria-labelledby="story-title">
        <div className="container-site grid items-start gap-y-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-x-16">
          <div>
            <p className="eyebrow">The family story</p>
            <GoldRule align="start" className="mt-4" />
            <h2 id="story-title" className="mt-6 text-h2">
              Where it <em className="text-(--accent-text)">began</em>.
            </h2>
            <div className="mt-8 max-w-xl space-y-5 text-lede">
              {story.map((p) => (
                <p key={p.note} className="text-(--fg-muted)">
                  <TbcText note={p.note}>
                    <span className="italic">{p.prompt}</span>
                  </TbcText>
                </p>
              ))}
            </div>
          </div>
          <ImagePlaceholder
            ratio="4 / 5"
            caption="The family, past and present, at Kashas Royal"
            className="bg-parchment"
          />
        </div>
      </Section>

      {/* Kitchens & offices */}
      <Section tone="parchment" aria-labelledby="kitchens-title">
        <div className="container-site grid items-center gap-y-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-x-16">
          <div>
            <h2 id="kitchens-title" className="text-h2">
              Our kitchens &amp; <em className="text-(--accent-text)">offices</em>.
            </h2>
            <p className="mt-5 max-w-md text-(--fg-muted)">
              Two kitchens, in Romford in east London and Croydon in south London. From here our team travels with the
              food anywhere in {site.areaServed.join(" and ")}.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {site.offices.map((o) => (
                <li key={o.id} className="rounded-card border border-(--line) bg-(--surface) p-6">
                  <h3 className="text-[1.5rem] leading-tight">{o.town}</h3>
                  <p className="mt-1 text-small text-(--fg-muted)">{o.label}</p>
                  <address className="mt-3 not-italic">
                    {o.street}, {o.town} <span className="whitespace-nowrap">{o.postcode}</span>
                  </address>
                  <a
                    href={o.mapsUrl}
                    className="link-gold mt-3 inline-flex min-h-10 items-center gap-1.5 text-small text-(--accent-text)"
                  >
                    <Icon name="pin" width={16} height={16} />
                    Open in Google Maps
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <AreaMap />
        </div>
      </Section>

      {/* Family of venues, as a family tree */}
      <Section tone="cream" aria-labelledby="venues-title">
        <div className="container-site">
          <FamilyOfVenues tree headingId="venues-title" />
        </div>
      </Section>

      {/* Hygiene */}
      <Section tone="parchment" aria-labelledby="hygiene-title">
        <div className="container-site">
          <HygieneBlock headingId="hygiene-title" />
        </div>
      </Section>

      {/* The team */}
      <Section tone="cream" aria-labelledby="team-title" padded={false} className="py-[clamp(4rem,2.5rem+5vw,7.5rem)]">
        <div className="container-site">
          <div>
            <h2 id="team-title" className="text-h2">
              The team you&rsquo;ll <em className="text-(--accent-text)">meet</em>.
            </h2>
            <p className="mt-4 max-w-xl text-(--fg-muted)">
              Our own chefs cook, and our own staff serve, from the first canapé to the last cup of chai.
            </p>
          </div>
          {/* 4:3 on phones, a wide 16:7 from tablets */}
          <div className="relative mt-10 aspect-[4/3] md:aspect-[16/7]">
            <ImagePlaceholder
              caption="The Kashas Events team, chefs and servers together in uniform"
              className="bg-parchment"
            />
          </div>
        </div>
      </Section>
    </main>
  );
}
