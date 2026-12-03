import { menu, type MenuItem } from "@/data/menu";
import { photos, stockPhotos, videos, type Credit, type Photo } from "./images";

/**
 * Live stations: words and pictures for each station in menu.ts. Used by the
 * home page rail and /live-stations. A station added to menu.ts without an
 * entry here still shows, with a placeholder plate and no copy.
 *
 * Copy is ours (client asked us to write it, Dec 2026): sensory, no claims
 * about process or service. "Great for" are suggestions, not facts; listed
 * in docs/TODO-CLIENT.md for approval.
 * TODO(client): replace the illustrative (stock) photos with your own.
 */
export type StationMedia =
  | { photo: Photo }
  | { stock: Photo & { credit: Credit } }
  | { video: (typeof videos)["jalebiLive"] }
  | { wanted: string };

export interface StationCopy {
  line: string;
  more: string;
  greatFor: string[];
  media: StationMedia;
}

export const stationCopy: Record<string, StationCopy> = {
  "Live BBQ": {
    line: "Skewers turning over glowing coals.",
    more: "Tikka and kebabs come off the grill in batches, smoky and charred at the edges.",
    greatFor: ["Mehndi nights", "Walima", "Corporate evenings"],
    media: { photo: photos.tandoor },
  },
  Jalebi: {
    line: "Batter piped in spirals into hot oil, then into syrup.",
    more: "Served warm and sticky, straight from the karahi to the plate.",
    greatFor: ["Mehndi nights", "Eid parties", "Sangeet"],
    media: { video: videos.jalebiLive },
  },
  "Lamb Champ": {
    line: "Lamb chops seared to order and served sizzling.",
    more: "Each batch goes straight from the grill to your guests' plates.",
    greatFor: ["Walima", "Barat", "Gala dinners"],
    media: { stock: stockPhotos.lambChamp },
  },
  "Chicken Champ": {
    line: "Spiced chicken, seared while your guests watch.",
    more: "Charred at the edges, tender inside, and hard to walk past.",
    greatFor: ["Mehndi nights", "Birthdays", "Corporate evenings"],
    media: { stock: stockPhotos.chickenChamp },
  },
  "Tawa Chicken": {
    line: "Chicken tossed on the great iron tawa.",
    more: "Green chilli, tomato and spice, cooked down in front of the queue.",
    greatFor: ["Mehndi nights", "Dholki", "Engagements"],
    media: { stock: stockPhotos.tawaChicken },
  },
  "Tawa Keema": {
    line: "Spiced mince fried on the tawa with green chilli.",
    more: "Best scooped up hot, the moment it leaves the tawa.",
    greatFor: ["Dholki", "Eid parties", "Late-night gatherings"],
    media: { stock: stockPhotos.tawaKeema },
  },
  "Taka Tak": {
    line: "Named for the rhythm of the blades on the tawa.",
    more: "Chopped, spiced and seared in front of your guests: as much a show as a dish.",
    greatFor: ["Mehndi nights", "Sangeet", "Barat"],
    media: { stock: stockPhotos.takaTak },
  },
  "Halwa Puri Chane": {
    line: "Puffed puris, semolina halwa and spiced chickpeas.",
    more: "The Lahori breakfast favourite, with the puris puffed as you watch.",
    greatFor: ["Aqiqah", "Eid gatherings", "Community gatherings"],
    media: { stock: stockPhotos.halwaPuriChane },
  },
  "Gol Gappe": {
    line: "Crisp shells filled at the counter, eaten in one bite.",
    more: "Tangy, spicy, cold and crunchy, all at once.",
    greatFor: ["Mehndi nights", "Sangeet", "Birthdays"],
    media: { stock: stockPhotos.golGappe },
  },
  "Pani Puri": {
    line: "Tangy spiced water poured into crisp puris.",
    more: "Chickpeas, potato and onion in a crisp shell, eaten in one go.",
    greatFor: ["Mehndi nights", "Engagements", "Corporate evenings"],
    media: { stock: stockPhotos.paniPuri },
  },
};

export const mediaFor = (s: MenuItem): StationMedia => stationCopy[s.name]?.media ?? { wanted: s.name };

/** Own photos and video first, then illustrative photos, then placeholders. */
const rank = (m: StationMedia) => ("photo" in m || "video" in m ? 0 : "stock" in m ? 1 : 2);

export function liveStations(): MenuItem[] {
  const course = menu.find((c) => c.id === "live-stations")!;
  return [...course.items].sort((a, b) => rank(mediaFor(a)) - rank(mediaFor(b)));
}

/** Anchor id for a station on /live-stations, e.g. "lamb-champ". */
export const stationAnchor = (s: MenuItem) => s.id.replace(/^live-stations-/, "");
