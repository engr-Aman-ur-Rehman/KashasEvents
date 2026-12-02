import Image from "next/image";
import { menu, type MenuItem } from "@/data/menu";
import { photos, videos, type Photo } from "@/lib/images";
import { Button } from "@/components/ui/Button";
import { CapsuleCard } from "@/components/ui/PlateFrame";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { InViewVideo } from "@/components/ui/InViewVideo";
import { Rail } from "@/components/ui/Rail";
import { Section } from "@/components/ui/Section";

type Media = { photo: Photo } | { video: (typeof videos)["jalebiLive"] } | { wanted: string };

/**
 * One sensory line per station, and what fills its plate. Stations come from
 * menu.ts; a station added there without an entry here still shows, with a
 * placeholder plate. Photographed stations lead the row.
 * TODO(client): photos of each live station (see shot list).
 */
const stationCopy: Record<string, { line: string; media: Media }> = {
  "Live BBQ": { line: "Skewers turning over glowing coals.", media: { photo: photos.tandoor } },
  Jalebi: { line: "Batter piped in spirals into hot oil, then into syrup.", media: { video: videos.jalebiLive } },
  "Lamb Champ": {
    line: "Lamb chops seared to order and served sizzling.",
    media: { wanted: "Lamb champ on the grill" },
  },
  "Chicken Champ": {
    line: "Spiced chicken, seared while your guests watch.",
    media: { wanted: "Chicken champ searing" },
  },
  "Tawa Chicken": { line: "Chicken tossed on the great iron tawa.", media: { wanted: "Tawa chicken in the pan" } },
  "Tawa Keema": {
    line: "Spiced mince fried on the tawa with green chilli.",
    media: { wanted: "Tawa keema with chilli" },
  },
  "Taka Tak": {
    line: "Named for the rhythm of the blades on the tawa.",
    media: { wanted: "Taka tak blades on the tawa" },
  },
  "Halwa Puri Chane": {
    line: "Puffed puris, semolina halwa and spiced chickpeas.",
    media: { wanted: "Puris puffing in the karahi" },
  },
  "Gol Gappe": {
    line: "Crisp shells filled at the counter, eaten in one bite.",
    media: { wanted: "Gol gappe being filled" },
  },
  "Pani Puri": {
    line: "Tangy spiced water poured into crisp puris.",
    media: { wanted: "Pani puri with spiced water" },
  },
};

function Fill({ station }: { station: MenuItem }) {
  const media = stationCopy[station.name]?.media ?? { wanted: station.name };
  if ("photo" in media) {
    return (
      <Image
        src={media.photo.src}
        alt={media.photo.alt}
        fill
        sizes="(min-width: 1024px) 230px, 200px"
        className="object-cover"
        style={{ objectPosition: media.photo.position }}
      />
    );
  }
  if ("video" in media) {
    return <InViewVideo src={media.video.src} poster={media.video.poster} label={media.video.label} />;
  }
  return (
    <ImagePlaceholder
      caption={media.wanted}
      className="items-center justify-center text-center [&>span:first-child]:hidden [&>span:last-child]:m-[14%] [&_.eyebrow]:text-[0.625rem]"
    />
  );
}

/** "Cooked in front of your guests": the live stations as a rail of capsule cards on cardamom and jaali. */
export function LiveStations() {
  const course = menu.find((c) => c.id === "live-stations")!;
  const rank = (s: MenuItem) => {
    const m = stationCopy[s.name]?.media;
    return m && !("wanted" in m) ? 0 : 1;
  };
  const stations = [...course.items].sort((a, b) => rank(a) - rank(b));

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
        {stations.map((s) => (
          <li key={s.id} className="w-[15rem] shrink-0 snap-start sm:w-[16rem] lg:w-[17rem]">
            <CapsuleCard title={s.name} diet={s.diet} meta={stationCopy[s.name]?.line}>
              <Fill station={s} />
            </CapsuleCard>
          </li>
        ))}
      </Rail>
      <div className="container-site mt-6">
        <Button href="/live-stations" variant="text">
          See every live station
        </Button>
      </div>
    </Section>
  );
}
