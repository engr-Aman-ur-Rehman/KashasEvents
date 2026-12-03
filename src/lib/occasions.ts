import { dish } from "./dishes";
import { photos, type Photo } from "./images";
import type { MenuItem } from "@/data/menu";

/**
 * Occasions (docs/CONTENT.md §5): used by the home page tabs and /occasions.
 * `detail` is the approved list; `intro` is page copy built only from it.
 * `ideas` are suggestions from menu.ts ("Ideas from our menu"), not claims
 * about what is most ordered. null means not confirmed yet.
 */
export interface Occasion {
  id: string;
  name: string;
  detail: string | null;
  intro: string | null;
  photo: Photo;
  ideas: MenuItem[];
  cta: string;
}

export const occasions: Occasion[] = [
  {
    id: "weddings",
    name: "Weddings",
    detail: "Nikkah, Mehndi, Barat, Walima, Hindu, Sikh and multicultural receptions.",
    intro:
      "A wedding is never one meal. There's the Mehndi with its music and late nights, the Nikkah, the Barat arriving with the dhol, and the Walima to close it all. We cater each one, and for Hindu, Sikh and multicultural receptions too, so the menu can change from one day to the next while the kitchen and the team stay the same.",
    photo: photos.lambLegPilauA,
    ideas: [
      dish("starters", "Kashas Special Lamb Leg"),
      dish("mains", "Mughlai Lamb Korma"),
      dish("mains", "Chicken Karahi"),
      dish("rice", "Kabuli Pilau"),
      dish("desserts", "Gajar Halwa & Ice Cream"),
      dish("desserts", "Ras Malai"),
    ],
    cta: "Plan your wedding menu",
  },
  {
    id: "cultural-nights",
    name: "Cultural nights",
    detail: "Mehndi, Dholki, Jago and Sangeet: chaat stations, live tawa and late-night chai.",
    intro:
      "Mehndi, Dholki, Jago and Sangeet nights run late and loud. Chaat stations, a live tawa and late-night chai keep everyone fed between the songs.",
    photo: photos.buffetSaladsChaat,
    ideas: [
      dish("live-stations", "Gol Gappe"),
      dish("live-stations", "Tawa Chicken"),
      dish("live-stations", "Jalebi"),
      dish("starters", "Papri Chaat"),
      dish("starters", "Samosa Chaat"),
      dish("drinks", "Pink Tea (Kashmiri Chai)"),
    ],
    cta: "Plan your mehndi menu",
  },
  {
    id: "private",
    name: "Private celebrations",
    detail: "Engagements, Aqiqah, birthdays, anniversaries and baby showers.",
    intro:
      "Engagements, Aqiqah, birthdays, anniversaries and baby showers: smaller gatherings with the same care, at home, in a marquee or at the venue of your choice.",
    photo: photos.canapeSamosaTray,
    ideas: [
      dish("canapes", "Veg Cocktail Samosa"),
      dish("starters", "Chicken Tikka"),
      dish("mains", "Paneer Karahi"),
      dish("rice", "Lamb Biryani"),
      dish("desserts", "Kheer"),
      dish("welcome-drinks", "Mango Juice"),
    ],
    cta: "Plan your celebration",
  },
  {
    id: "corporate",
    name: "Corporate",
    detail: "Office lunches, Eid and Diwali staff parties, gala dinners and award evenings.",
    intro:
      "Office lunches, Eid and Diwali staff parties, gala dinners and award evenings, cooked by our own chefs and served by our own team.",
    photo: photos.startersPlatters,
    ideas: [
      dish("canapes", "Veg Spring Roll"),
      dish("canapes", "Chicken Tempura"),
      dish("mains", "Butter Chicken"),
      dish("rice", "Pilau Rice"),
      dish("desserts", "Brownie & Ice Cream"),
      dish("drinks", "Coffee"),
    ],
    cta: "Plan your company event",
  },
  {
    id: "community",
    name: "Community gatherings",
    detail: null, // TODO(client): confirm the community & religious gatherings you cater for
    intro: null,
    photo: photos.russianSalad,
    ideas: [
      dish("rice", "Chicken Biryani"),
      dish("mains", "Dal Makhni"),
      dish("live-stations", "Halwa Puri Chane"),
      dish("desserts", "Zarda (Sweet Rice)"),
      dish("desserts", "Kheer"),
      dish("drinks", "Tea"),
    ],
    cta: "Plan your gathering",
  },
];
