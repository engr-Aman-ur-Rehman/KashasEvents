import type { Metadata } from "next";
import type { MenuItem } from "@/data/menu";
import { numberWord } from "@/lib/menu-selection";
import { pageMetadata } from "@/lib/seo";
import { groupedStations, liveStations, mediaFor, stationAnchor, stationCopy } from "@/lib/stations";
import { videos } from "@/lib/images";
import { cn } from "@/lib/cn";
import { AddToMenuButton } from "@/components/menu/AddToMenu";
import { Button } from "@/components/ui/Button";
import { DietMark } from "@/components/ui/DietMark";
import { InViewVideo } from "@/components/ui/InViewVideo";
import { DishThali, DoilyThali, Plate } from "@/components/ui/PlateFrame";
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

/** Diet in words, then "Price on request". */
function Kicker({ station }: { station: MenuItem }) {
  return (
    <p className="flex items-center gap-2.5 text-small text-(--fg-muted)">
      <DietMark diet={station.diet} size={18} showLabel />
      <span aria-hidden="true">·</span>
      Price on request
    </p>
  );
}

/** The first station of a group: a large editorial block. */
function Featured({ station, flip }: { station: MenuItem; flip: boolean }) {
  const copy = stationCopy[station.name];
  const media = mediaFor(station);
  const anchor = stationAnchor(station);
  return (
    <article
      id={anchor}
      aria-labelledby={`${anchor}-title`}
      className="grid items-center gap-y-8 md:grid-cols-2 md:gap-x-16"
    >
      <figure className={cn("mx-auto w-full max-w-[18rem] md:max-w-[26rem]", flip && "md:order-2")}>
        <DishThali diet={station.diet}>
          <StationFill media={media} sizes="(min-width: 768px) 30vw, 70vw" />
        </DishThali>
        {"stock" in media ? (
          <figcaption className="mt-3 text-center text-[0.75rem] text-(--fg-muted)">
            <PhotoCredit credit={media.stock.credit} />
          </figcaption>
        ) : null}
      </figure>
      <div className={cn(flip && "md:order-1")}>
        <Kicker station={station} />
        <h3 id={`${anchor}-title`} className="mt-4 text-h1">
          {station.name}
        </h3>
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
        <AddToMenuButton item={station} className="mt-8" />
      </div>
    </article>
  );
}

/** The rest of a group: compact ruled rows, a small plate beside the words. */
function Row({ station }: { station: MenuItem }) {
  const copy = stationCopy[station.name];
  const media = mediaFor(station);
  const anchor = stationAnchor(station);
  return (
    <article
      id={anchor}
      aria-labelledby={`${anchor}-title`}
      className="grid grid-cols-[6rem_minmax(0,1fr)] gap-x-5 border-t border-(--line) py-8 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-x-8"
    >
      <div>
        <Plate>
          <StationFill media={media} sizes="136px" />
        </Plate>
      </div>
      <div>
        <Kicker station={station} />
        <h3 id={`${anchor}-title`} className="mt-2 text-[clamp(1.75rem,1.4rem+1.2vw,2.5rem)] leading-tight font-bold">
          {station.name}
        </h3>
        {copy ? (
          <>
            <p className="mt-2 max-w-md">{copy.line}</p>
            <p className="mt-1 max-w-md text-small text-(--fg-muted)">{copy.more}</p>
            <p className="mt-3 text-small">
              <span className="font-semibold">Great for:</span>{" "}
              <span className="text-(--fg-muted)">{copy.greatFor.join(" / ")}</span>
            </p>
          </>
        ) : null}
        <AddToMenuButton item={station} size="sm" className="mt-5" />
        {"stock" in media ? (
          <p className="mt-3 text-[0.6875rem] text-(--fg-muted)">
            <PhotoCredit credit={media.stock.credit} />
          </p>
        ) : null}
      </div>
    </article>
  );
}

export default function LiveStationsPage() {
  const count = numberWord(liveStations().length);
  const groups = groupedStations();
  const jalebi = videos.jalebiLive;

  return (
    <main id="main" tabIndex={-1} data-hero="dark" className="overflow-x-clip">
      {/* Hero: a station already cooking, in the doily thali, and the stations by group */}
      <Section
        tone="cardamom"
        padded={false}
        aria-labelledby="ls-title"
        className="pt-[calc(var(--header-h)+var(--spacing-page))] pb-section-sm"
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
            <nav aria-label="Stations on this page" className="mt-10 grid max-w-2xl gap-x-8 gap-y-6 sm:grid-cols-3">
              {groups.map((g) => (
                <div key={g.id}>
                  <a
                    href={`#${g.id}`}
                    className="eyebrow inline-flex min-h-6 items-center hover:text-parchment active:opacity-70"
                  >
                    {g.title}
                  </a>
                  <ul className="mt-2 space-y-1">
                    {g.stations.map((s) => (
                      <li key={s.id} className="flex items-center gap-2.5">
                        <Lozenge />
                        <a
                          href={`#${stationAnchor(s)}`}
                          className="font-display text-[1.125rem] hover:text-saffron active:opacity-70"
                        >
                          {s.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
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

      {/* One section per group: a featured station, then the rest as rows */}
      {groups.map((g, i) => {
        const [first, ...rest] = g.stations;
        return (
          <Section key={g.id} id={g.id} tone={i % 2 ? "cream" : "parchment"} aria-labelledby={`${g.id}-title`}>
            <div className="container-site">
              <header className="mb-12 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3 border-b border-(--line) pb-6 md:mb-16">
                <h2 id={`${g.id}-title`} className="text-h2">
                  {g.title}
                </h2>
                {g.line ? <p className="max-w-sm text-(--fg-muted) md:text-right">{g.line}</p> : null}
              </header>
              <Featured station={first} flip={i % 2 === 1} />
              {rest.length ? (
                <div className="mt-14 grid gap-x-14 md:mt-20 lg:grid-cols-2">
                  {rest.map((s) => (
                    <Row key={s.id} station={s} />
                  ))}
                </div>
              ) : null}
            </div>
          </Section>
        );
      })}

      <Section tone="cardamom" padded={false} className="py-section-sm text-center">
        <div className="container-site">
          <p className="font-display text-h2">Stations are only part of the evening.</p>
          <p className="mx-auto mt-4 max-w-md text-(--fg-muted)">
            Add starters, mains and desserts, and send the whole menu with your enquiry.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/menu">Build the rest of your menu</Button>
          </div>
        </div>
      </Section>
    </main>
  );
}
