import Image from "next/image";
import { menu, type MenuItem } from "@/data/menu";
import { photos, stockPhotos, videos, type Credit, type Photo } from "@/lib/images";
import { Button } from "@/components/ui/Button";
import { CapsuleCard } from "@/components/ui/PlateFrame";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { InViewVideo } from "@/components/ui/InViewVideo";
import { Rail } from "@/components/ui/Rail";
import { Section } from "@/components/ui/Section";

type Media =
  | { photo: Photo }
  | { stock: Photo & { credit: Credit } }
  | { video: (typeof videos)["jalebiLive"] }
  | { wanted: string };

/**
 * One sensory line per station, and what fills its plate. Stations come from
 * menu.ts; a station added there without an entry here still shows, with a
 * placeholder plate. Our own photos lead the row, then illustrative ones.
 * TODO(client): replace the illustrative (stock) photos with your own.
 */
const stationCopy: Record<string, { line: string; media: Media }> = {
  "Live BBQ": { line: "Skewers turning over glowing coals.", media: { photo: photos.tandoor } },
  Jalebi: { line: "Batter piped in spirals into hot oil, then into syrup.", media: { video: videos.jalebiLive } },
  "Lamb Champ": { line: "Lamb chops seared to order and served sizzling.", media: { stock: stockPhotos.lambChamp } },
  "Chicken Champ": {
    line: "Spiced chicken, seared while your guests watch.",
    media: { stock: stockPhotos.chickenChamp },
  },
  "Tawa Chicken": { line: "Chicken tossed on the great iron tawa.", media: { stock: stockPhotos.tawaChicken } },
  "Tawa Keema": { line: "Spiced mince fried on the tawa with green chilli.", media: { stock: stockPhotos.tawaKeema } },
  "Taka Tak": { line: "Named for the rhythm of the blades on the tawa.", media: { stock: stockPhotos.takaTak } },
  "Halwa Puri Chane": {
    line: "Puffed puris, semolina halwa and spiced chickpeas.",
    media: { stock: stockPhotos.halwaPuriChane },
  },
  "Gol Gappe": {
    line: "Crisp shells filled at the counter, eaten in one bite.",
    media: { stock: stockPhotos.golGappe },
  },
  "Pani Puri": { line: "Tangy spiced water poured into crisp puris.", media: { stock: stockPhotos.paniPuri } },
};

const mediaFor = (s: MenuItem): Media => stationCopy[s.name]?.media ?? { wanted: s.name };
const rank = (m: Media) => ("photo" in m || "video" in m ? 0 : "stock" in m ? 1 : 2);

function Shot({ photo }: { photo: Photo }) {
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes="(min-width: 1024px) 230px, 200px"
      className="object-cover"
      style={{ objectPosition: photo.position }}
    />
  );
}

function Fill({ media }: { media: Media }) {
  if ("photo" in media) return <Shot photo={media.photo} />;
  if ("stock" in media) return <Shot photo={media.stock} />;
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

const creditLink = "underline decoration-(--line) underline-offset-2 hover:decoration-(--accent)";

/** "Illustrative photo (cropped) by X, CC BY-SA 4.0": honest to guests, and what the licences ask for. */
function CreditNote({ credit }: { credit: Credit }) {
  return (
    <>
      Illustrative photo (cropped) by{" "}
      <a href={credit.source} className={creditLink}>
        {credit.creator}
      </a>
      ,{" "}
      <a href={credit.licenceUrl} className={creditLink}>
        {credit.licence}
      </a>
    </>
  );
}

/** "Cooked in front of your guests": the live stations as a rail of capsule cards on cardamom and jaali. */
export function LiveStations() {
  const course = menu.find((c) => c.id === "live-stations")!;
  const stations = [...course.items].sort((a, b) => rank(mediaFor(a)) - rank(mediaFor(b)));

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
                note={"stock" in media ? <CreditNote credit={media.stock.credit} /> : undefined}
              >
                <Fill media={media} />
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
