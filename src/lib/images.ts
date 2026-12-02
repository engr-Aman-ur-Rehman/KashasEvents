/**
 * Catalogue of real client photos (public/images/food). Originals: assets/client-originals.
 * Use these instead of stock photography. Where a shot is missing, use <ImagePlaceholder>.
 *
 * `use`:  "lead"    → strong enough for a hero / feature crop
 *         "support" → good inside smaller frames, timelines, rails
 *         "avoid"   → kitchen-pass or casual shots; keep for reference only
 * `cast`: true where venue LED lighting has left a purple colour cast (correction pending client OK).
 * `position`: CSS object-position focal point for cover crops.
 */
export interface Photo {
  src: string;
  width: number;
  height: number;
  alt: string;
  use: "lead" | "support" | "avoid";
  cast?: boolean;
  position?: string;
}

const p = (
  file: string,
  width: number,
  height: number,
  alt: string,
  use: Photo["use"],
  extra: Partial<Photo> = {},
): Photo => ({ src: `/images/food/${file}.jpg`, width, height, alt, use, ...extra });

export const photos = {
  overheadSpread: p(
    "overhead-chaat-kebab-tikka",
    1086,
    1448,
    "Gold-rimmed serving dishes of papri chaat, seekh kebabs and chicken tikka with lemon, set out on a black table with gold tongs",
    "lead",
    { position: "50% 55%" },
  ),
  tandoor: p(
    "tandoor-chicken-tikka",
    1200,
    1600,
    "Skewers of chicken tikka charring over glowing coals inside a clay tandoor",
    "lead",
    { position: "50% 70%" },
  ),
  lambLegPilauA: p(
    "lamb-leg-kabuli-pilau-a",
    1200,
    1600,
    "A whole slow-roasted leg of lamb carved on a silver platter of Kabuli pilau with carrots and raisins",
    "lead",
    { cast: true, position: "50% 60%" },
  ),
  lambLegPilauB: p(
    "lamb-leg-kabuli-pilau-b",
    1200,
    1600,
    "Carved leg of lamb resting on Kabuli pilau, topped with shredded carrot and raisins",
    "support",
    { cast: true },
  ),
  lambLegPilauC: p(
    "lamb-leg-kabuli-pilau-c",
    1200,
    1600,
    "Close-up of lamb on Kabuli pilau with cashews and carrot, a server's knife at the edge",
    "support",
    { position: "50% 60%" },
  ),
  lambLegSavoy: p(
    "lamb-leg-roast-savoy",
    847,
    1600,
    "A roasted leg of lamb laid on savoy cabbage leaves on a slate board, with a carving knife and tongs",
    "lead",
    { position: "50% 40%" },
  ),
  lambLegGlazed: p(
    "lamb-leg-glazed-slate",
    841,
    1600,
    "A glazed roast leg of lamb on slate, with knife and tongs beside it",
    "support",
  ),
  chapliKebab: p(
    "chapli-kebab",
    1200,
    1600,
    "Chapli kebabs on a white platter with fried green chillies and a lemon wedge",
    "support",
  ),
  papriChaat: p(
    "papri-chaat",
    1200,
    1600,
    "Papri chaat in fluted white dishes, layered with chutneys, sev, pomegranate and a mint leaf",
    "lead",
    { cast: true, position: "50% 60%" },
  ),
  russianSalad: p(
    "russian-salad-copper-handi",
    1600,
    1200,
    "Rows of copper handi bowls of creamy salad scattered with pomegranate seeds",
    "support",
  ),
  buffetSaladsChaat: p(
    "buffet-salads-chaat",
    1200,
    1600,
    "A buffet line of copper bowls and chaat dishes, each with a gold serving spoon",
    "support",
    { cast: true },
  ),
  canapeSamosaTray: p(
    "canape-samosa-tray",
    1200,
    1600,
    "A uniformed server carrying a silver tray of cocktail samosas",
    "support",
    { cast: true, position: "50% 65%" },
  ),
  canapeSpringRollTray: p(
    "canape-spring-roll-tray",
    1200,
    1600,
    "A server holding an ornate silver tray of spring rolls on cocktail sticks",
    "lead",
    { cast: true, position: "50% 55%" },
  ),
  welcomeMocktails: p(
    "welcome-mocktails-tray",
    1200,
    1600,
    "A gloved server carrying a gold tray of colourful welcome mocktails with striped straws",
    "lead",
    { cast: true, position: "50% 55%" },
  ),
  chefLadling: p(
    "chef-ladling-curry",
    1200,
    1600,
    "A chef ladling a slow-cooked lamb curry from a large steaming pot",
    "support",
  ),
  kheer: p(
    "kheer-terracotta",
    1200,
    1600,
    "Kheer topped with crushed pistachio in terracotta bowls with gold spoons",
    "support",
  ),
  dessertGulabJamun: p(
    "dessert-gulab-jamun-plated",
    1200,
    1600,
    "Rows of plated desserts: gulab jamun with a slice of kulfi and syrup",
    "support",
  ),
  dessertCheesecakeBrownie: p(
    "dessert-cheesecake-brownie",
    1600,
    1200,
    "Plates of cheesecake and chocolate brownie with chocolate sauce",
    "support",
  ),
  startersPlatters: p(
    "starter-platters-fried-and-malai",
    1200,
    1600,
    "Platters of crisp fried starters with lemon alongside creamy malai chicken",
    "support",
  ),
  tableSetting: p(
    "table-setting-round",
    1200,
    1600,
    "A round banquet table dressed with a white patterned cloth, folded napkins, glassware and sauces",
    "support",
  ),
  chilliBites: p(
    "chilli-bites-cups",
    1200,
    1600,
    "Chilli bites on cocktail sticks served in small paper cups on slate",
    "avoid",
  ),
  lambPotatoesPass: p(
    "lamb-potatoes-kitchen-pass",
    1200,
    1600,
    "Plates of lamb with baby potatoes and peppers on a kitchen pass",
    "avoid",
  ),
  terracottaBowlsPass: p(
    "terracotta-bowls-kitchen-pass",
    1600,
    1200,
    "Rows of terracotta bowls being filled on a kitchen pass",
    "avoid",
  ),
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

/** Short portrait clips (576×1024). Always muted, inline, preload="none", with a poster; paused under reduced motion. */
export const videos = {
  jalebiLive: {
    src: "/video/jalebi-live-station.mp4",
    poster: "/video/jalebi-live-station-poster.jpg", // frame at 4s
    width: 576,
    height: 1024,
    seconds: 12.6,
    label: "Jalebi batter piped in spirals into hot oil at a live station",
    cast: true,
  },
  lambLegA: {
    src: "/video/lamb-leg-savoy-a.mp4",
    width: 576,
    height: 1024,
    seconds: 2.3,
    label: "Camera passing over a roast leg of lamb on savoy cabbage",
    cast: false,
  },
  lambLegB: {
    src: "/video/lamb-leg-savoy-b.mp4",
    width: 576,
    height: 1024,
    seconds: 3.3,
    label: "Close pass over the glazed roast leg of lamb",
    cast: false,
  },
} as const;

/**
 * Openly licensed stand-ins for live stations we have no photo of yet
 * (client OK, Dec 2026). Not our food: every use must say "Illustrative
 * photo" and credit the photographer with the licence (CC BY / BY-SA
 * require it). Replace with the client's own photos as they arrive.
 * TODO(client): live station photos.
 */
export interface Credit {
  creator: string;
  licence: string;
  licenceUrl: string;
  source: string;
}

export const stockPhotos = {
  lambChamp: {
    src: "/images/stock/lamb-champ.jpg",
    width: 1000,
    height: 663,
    alt: "Grilled lamb chops on a white plate with salad and chutney",
    use: "support",
    position: "60% 50%",
    credit: {
      creator: "snowpea&bokchoi",
      licence: "CC BY 2.0",
      licenceUrl: "https://creativecommons.org/licenses/by/2.0/",
      source: "https://www.flickr.com/photos/28531775@N06/4476265011",
    },
  },
  chickenChamp: {
    src: "/images/stock/chicken-champ.jpg",
    width: 750,
    height: 1000,
    alt: "Charred pieces of grilled chicken with sliced onion and lemon",
    use: "support",
    credit: {
      creator: "mynameisharsha",
      licence: "CC BY-SA 2.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      source: "https://www.flickr.com/photos/27526538@N07/4901174391",
    },
  },
  tawaChicken: {
    src: "/images/stock/tawa-chicken.jpg",
    width: 1000,
    height: 662,
    alt: "Tawa chicken with green chillies, served in a white dish",
    use: "support",
    credit: {
      creator: "Ahsan Saeed",
      licence: "CC BY 2.0",
      licenceUrl: "https://creativecommons.org/licenses/by/2.0/",
      source: "https://www.flickr.com/photos/27310159@N03/16631203701",
    },
  },
  tawaKeema: {
    src: "/images/stock/tawa-keema.jpg",
    width: 1000,
    height: 750,
    alt: "Spiced mince cooking in a wide steel pan",
    use: "support",
    credit: {
      creator: "Utkarshsingh.1992",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/w/index.php?curid=40563112",
    },
  },
  takaTak: {
    src: "/images/stock/taka-tak.jpg",
    width: 1000,
    height: 750,
    alt: "Spiced mince with liver, finished with fresh coriander",
    use: "support",
    credit: {
      creator: "Karan Alimchandani",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/w/index.php?curid=40828002",
    },
  },
  halwaPuriChane: {
    src: "/images/stock/halwa-puri-chane.jpg",
    width: 1000,
    height: 965,
    alt: "Semolina halwa, spiced chickpeas and a golden puri on a white platter",
    use: "support",
    position: "50% 45%",
    credit: {
      creator: "Photobless rupinder",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/w/index.php?curid=40929083",
    },
  },
  golGappe: {
    src: "/images/stock/gol-gappe.jpg",
    width: 1000,
    height: 1000,
    alt: "A bowl of crisp gol gappe shells with spiced water, potato and onion",
    use: "support",
    credit: {
      creator: "Abhishekashra1992",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/w/index.php?curid=40727859",
    },
  },
  paniPuri: {
    src: "/images/stock/pani-puri.jpg",
    width: 768,
    height: 960,
    alt: "Filled pani puri with bowls of flavoured waters, chickpeas and onion",
    use: "support",
    position: "50% 72%",
    credit: {
      creator: "ThisTruthIsOutThere",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/w/index.php?curid=72325879",
    },
  },
} satisfies Record<string, Photo & { credit: Credit }>;
