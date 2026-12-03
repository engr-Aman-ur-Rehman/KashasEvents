import Image from "next/image";
import type { Credit } from "@/lib/images";
import type { StationMedia } from "@/lib/stations";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { InViewVideo } from "./InViewVideo";

/** What fills a live station's plate: our photo, an illustrative one, the clip, or a placeholder. */
export function StationFill({ media, sizes }: { media: StationMedia; sizes: string }) {
  if ("photo" in media || "stock" in media) {
    const photo = "photo" in media ? media.photo : media.stock;
    return (
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition: photo.position }}
      />
    );
  }
  if ("video" in media) {
    return <InViewVideo src={media.video.src} poster={media.video.poster} label={media.video.label} />;
  }
  return (
    <ImagePlaceholder
      caption={media.wanted}
      className="items-center justify-center text-center [&_.eyebrow]:text-[0.625rem] [&>span:first-child]:hidden [&>span:last-child]:m-[14%]"
    />
  );
}

const link = "underline decoration-(--line) underline-offset-2 hover:decoration-(--accent)";

/** "Illustrative photo (cropped) by X, CC BY-SA 4.0": honest to guests, and what the licences ask for. */
export function PhotoCredit({ credit }: { credit: Credit }) {
  return (
    <>
      Illustrative photo (cropped) by{" "}
      <a href={credit.source} className={link}>
        {credit.creator}
      </a>
      ,{" "}
      <a href={credit.licenceUrl} className={link}>
        {credit.licence}
      </a>
    </>
  );
}
