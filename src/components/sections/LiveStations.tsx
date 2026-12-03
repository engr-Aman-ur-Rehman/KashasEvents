import { liveStations, mediaFor, stationCopy } from "@/lib/stations";
import { Button } from "@/components/ui/Button";
import { CapsuleCard } from "@/components/ui/PlateFrame";
import { Rail } from "@/components/ui/Rail";
import { Section } from "@/components/ui/Section";
import { PhotoCredit, StationFill } from "@/components/ui/StationMedia";

/** "Cooked in front of your guests": the live stations as a rail of capsule cards on cardamom and jaali. */
export function LiveStations() {
  const stations = liveStations();
  return (
    <Section tone="cardamom" aria-labelledby="stations-title" className="overflow-hidden">
      <Rail
        label="Live stations"
        header={
          <>
            <h2 id="stations-title" className="text-h1">
              Cooked in front of your <em className="text-saffron">guests</em>.
            </h2>
            <p className="mt-5 max-w-(--container-prose) text-lede text-(--fg-muted)">
              Our chefs cook to order at your venue, so the sizzle is part of the evening. Each station is priced on
              request.
            </p>
          </>
        }
      >
        {stations.map((s) => {
          const media = mediaFor(s);
          return (
            <li key={s.id} className="w-[15rem] shrink-0 snap-start sm:w-[16rem] lg:w-[17rem]">
              <CapsuleCard
                title={s.name}
                diet={s.diet}
                meta={stationCopy[s.name]?.line}
                note={"stock" in media ? <PhotoCredit credit={media.stock.credit} /> : undefined}
              >
                <StationFill media={media} sizes="(min-width: 1024px) 230px, 200px" />
              </CapsuleCard>
            </li>
          );
        })}
      </Rail>
      <div className="container-site mt-6">
        <Button href="/live-stations" variant="text">
          See every live station
        </Button>
      </div>
    </Section>
  );
}
