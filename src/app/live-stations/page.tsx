import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { numberWord } from "@/lib/menu-selection";
import { liveStations, mediaFor, stationAnchor, stationCopy } from "@/lib/stations";
import { videos } from "@/lib/images";
import { cn } from "@/lib/cn";
import { AddToMenuButton } from "@/components/menu/AddToMenu";
import { Button } from "@/components/ui/Button";
import { DietMark } from "@/components/ui/DietMark";
import { InViewVideo } from "@/components/ui/InViewVideo";
import { DishThali, DoilyThali } from "@/components/ui/PlateFrame";
import { Section } from "@/components/ui/Section";
import { PhotoCredit, StationFill } from "@/components/ui/StationMedia";

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: "Live stations",
    description:
      "Live tawa, champ, BBQ, jalebi and gol gappe stations for weddings, mehndis and events, cooked in front of your guests by our own chefs, from kitchens in Romford and Croydon.",
    path: "/live-stations",
  });
}

function Lozenge() {
  return <span aria-hidden="true" className="inline-block size-1.5 shrink-0 rotate-45 bg-gold" />;
}

export default function LiveStationsPage() {
  const stations = liveStations();
  const count = numberWord(stations.length);
  const jalebi = videos.jalebiLive;

  return (
    <main id="main" tabIndex={-1} data-hero="dark" className="overflow-x-clip">
      {/* Hero: a station already cooking, in the doily thali */}
      <Section
        tone="cardamom"
        padded={false}
        aria-labelledby="ls-title"
        className="pt-[calc(var(--header-h)+2.5rem)] pb-16 md:pt-[calc(var(--header-h)+4.5rem)] md:pb-24"
      >
        <div className="container-site grid items-center gap-y-12 md:grid-cols-[1.1fr_0.9fr] md:gap-x-12">
          <div>
            <h1 id="ls-title" className="text-display">
              Cooked in front of your <em className="text-saffron">guests</em>.
            </h1>
            <p className="mt-6 max-w-xl text-lede text-(--fg-muted)">
              {count.charAt(0).toUpperCase() + count.slice(1)} live stations, each cooked to order by our chefs at your
              venue. Add the ones you&rsquo;d like to your menu; every station is priced on request.
            </p>
            <nav aria-label="Stations on this page" className="mt-10 max-w-xl">
              <p className="font-display text-[1.125rem] leading-[2.1] md:text-[1.25rem]">
                {stations.map((s) => (
                  // every name carries its own diamond, so wrapped lines still read as a list
                  <span key={s.id} className="mr-3 inline-flex items-center gap-3 whitespace-nowrap">
                    <Lozenge />
                    <a href={`#${stationAnchor(s)}`} className="hover:text-saffron">
                      {s.name}
                    </a>
                  </span>
                ))}
              </p>
            </nav>
          </div>
          <div className="mx-auto w-full max-w-md md:max-w-none">
            <DoilyThali>
              <InViewVideo src={jalebi.src} poster={jalebi.poster} label={jalebi.label} />
            </DoilyThali>
            <p className="mt-4 text-center text-small text-(--fg-muted)">Jalebi, piped to order</p>
          </div>
        </div>
      </Section>

      {/* One editorial block per station, sides alternating */}
      {stations.map((s, i) => {
        const copy = stationCopy[s.name];
        const media = mediaFor(s);
        const flip = i % 2 === 1;
        return (
          <Section
            key={s.id}
            id={stationAnchor(s)}
            tone={i % 2 ? "cream" : "parchment"}
            padded={false}
            aria-labelledby={`${stationAnchor(s)}-title`}
            className="py-[clamp(3.5rem,2rem+5vw,7rem)]"
          >
            <div className="container-site grid items-center gap-y-8 md:grid-cols-2 md:gap-x-16">
              <figure className={cn("mx-auto w-full max-w-[26rem]", flip && "md:order-2")}>
                <DishThali diet={s.diet}>
                  <StationFill media={media} sizes="(min-width: 768px) 30vw, 70vw" />
                </DishThali>
                {"stock" in media ? (
                  <figcaption className="mt-3 text-center text-[0.75rem] text-(--fg-muted)">
                    <PhotoCredit credit={media.stock.credit} />
                  </figcaption>
                ) : null}
              </figure>
              <div className={cn(flip && "md:order-1")}>
                <p className="flex items-center gap-2.5 text-small text-(--fg-muted)">
                  <DietMark diet={s.diet} size={20} showLabel />
                  <span aria-hidden="true">·</span>
                  Price on request
                </p>
                <h2 id={`${stationAnchor(s)}-title`} className="mt-4 text-h1">
                  {s.name}
                </h2>
                {copy ? (
                  <>
                    <p className="mt-5 max-w-md text-lede">{copy.line}</p>
                    <p className="mt-2 max-w-md text-(--fg-muted)">{copy.more}</p>
                    <p className="mt-6 text-small">
                      <span className="font-semibold">Great for:</span>{" "}
                      <span className="text-(--fg-muted)">{copy.greatFor.join(" / ")}</span>
                    </p>
                  </>
                ) : null}
                <AddToMenuButton item={s} className="mt-8" />
              </div>
            </div>
          </Section>
        );
      })}

      <Section tone="parchment" padded={false} className="border-t border-(--line) py-16 text-center md:py-20">
        <div className="container-site">
          <p className="font-display text-h3">Stations are only part of the evening.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Button href="/menu">Build the rest of your menu</Button>
          </div>
        </div>
      </Section>
    </main>
  );
}
