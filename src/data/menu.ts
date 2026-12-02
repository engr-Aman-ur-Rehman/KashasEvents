/**
 * Kashas Events — catering menu (single source of truth).
 * Transcribed from the client's printed "Kashas Royal Menu" PDF, with spelling
 * corrections listed in docs/CONTENT.md §4 (pending client approval).
 *
 * Pricing model (see docs/CONTENT.md §3):
 *  - tier "included"  → part of the standard menu choice
 *  - tier "exclusive" → premium item with a supplement (shown as "+£X per guest") [TBC per-guest]
 *  - tier "priced"    → individually priced item (canapés / premium welcome drinks)
 *  - tier "onRequest" → price on request (live stations, sajji)
 */

export type Diet = "veg" | "non-veg";
export type Tier = "included" | "exclusive" | "priced" | "onRequest";

export interface MenuItem {
  id: string;
  name: string;
  diet: Diet;
  tier: Tier;
  /** Price in GBP (supplement or item price). Omit for included / on-request items. */
  price?: number;
  /** Optional short description — leave empty until client approves wording. */
  note?: string;
  /** Marks house signatures ("Kashas Special"). */
  signature?: boolean;
}

export interface Course {
  id: string;
  title: string;
  /** Short line shown under the course title. */
  intro?: string;
  /** Selection rule, if any. */
  rule?: { type: "chooseAny"; count: number; appliesTo: Tier };
  offer?: string;
  items: MenuItem[];
}

const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const make = (
  course: string,
  diet: Diet,
  tier: Tier,
  list: Array<string | [string, number] | [string, number, Partial<MenuItem>]>,
): MenuItem[] =>
  list.map((entry) => {
    if (typeof entry === "string") {
      return { id: `${course}-${slug(entry)}`, name: entry, diet, tier };
    }
    const [name, price] = entry;
    const extra = entry.length === 3 ? entry[2] : {};
    return { id: `${course}-${slug(name)}`, name, diet, tier, price, ...extra };
  });

export const menu: Course[] = [
  {
    id: "welcome-drinks",
    title: "Welcome Drinks",
    intro: "Fresh juices on arrival, or upgrade to our signature mocktails.",
    offer: "Special offer: choose any 3 drinks or canapés for £5", // [TBC] per guest?
    items: [
      ...make("welcome-drinks", "veg", "included", ["Mango Juice", "Tropical Juice", "Guava Juice"]),
      ...make("welcome-drinks", "veg", "priced", [
        ["Classic Mojito", 1],
        ["Strawberry Mojito", 1],
        ["Blue Lagoon", 1],
        ["Mint Margarita", 1],
        ["Piña Colada", 1.5],
        ["Rainbow Paradise", 1.5],
        ["Sun Kissed", 1.5],
        ["Berry Breeze", 1],
        ["Love on a Beach", 1],
      ]),
    ],
  },
  {
    id: "canapes",
    title: "Canapés",
    intro: "Passed bites while your guests mingle.",
    offer: "Special offer: choose any 3 drinks or canapés for £5", // [TBC] per guest?
    items: [
      ...make("canapes", "veg", "priced", [
        ["Veg Cocktail Samosa", 1],
        ["Pani Puri", 1],
        ["Veg Spring Roll", 1],
        ["Aloo Tikki", 1],
        ["Veg Cutlets", 1.5],
        ["Mogo Chips", 1.5],
        ["Veg Mini Burger", 1.5],
        ["Papri Chaat", 1.5],
        ["Veg Dynamite", 1.5],
        ["Chilli Paneer", 1.5],
        ["Veg Money Bag", 1.5],
        ["Cheese Balls", 1.5],
        ["Mozzarella Sticks", 1.5],
        ["Veg Sliders", 1.5],
      ]),
      ...make("canapes", "non-veg", "priced", [
        ["Meat Samosa", 1],
        ["Kebab Bites", 1],
        ["Sesame Chicken Bites", 1.5],
        ["Chicken Pakora", 1.5],
        ["Prawn Tempura", 1.5],
        ["Chicken Tempura", 1.5],
        ["Fish & Chips", 2],
        ["Nuggets & Chips", 1.5],
        ["Soup & Crackers", 1.5],
        ["Dynamite Chicken", 1.5],
        ["Devil Chicken", 1.5],
        ["Mutton Roll", 1.5],
        ["Mini Burger", 2],
        ["Chicken Sliders", 1.5],
      ]),
    ],
  },
  {
    id: "starters",
    title: "Starters",
    intro: "Choose any three from our classics, or add an exclusive selection.",
    rule: { type: "chooseAny", count: 3, appliesTo: "included" },
    items: [
      ...make("starters", "veg", "included", [
        "Papri Chaat",
        "Aloo Tikki Chaat",
        "Chana Chaat",
        "Samosa Chaat",
        "Dahi Bhalle",
        "Punjabi Samosa",
        "Veg Rolls",
        "Aloo Tikki",
        "Veg Cutlets",
        "Chilli Paneer",
        "Chilli Mogo",
        "Veg Noodles",
        "Veg Manchurian",
        "Veg Hara Bhara Kebab",
      ]),
      ...make("starters", "non-veg", "included", [
        "Chicken Kebab",
        "Chicken Hara Bhara Kebab",
        "Lamb Kebab",
        "Lamb Hara Bhara Kebab",
        "Chapli Kebab",
        "Chicken Tikka",
        "Murgh Malai Tikka",
        "Chicken Leg",
        "Chilli Chicken",
        "Chicken Dynamite",
      ]),
      ...make("starters", "non-veg", "exclusive", [
        ["Fish Lahori", 2],
        ["Amritsari Fish", 2],
        ["Chicken Steak with Black Pepper Sauce", 3],
        ["Lamb Steak", 4],
        ["Afghani Lamb Tikka", 4],
        ["Lamb Chops", 3],
        ["Lamb Shank", 6],
        ["Kashas Special Tawa Chicken", 2, { signature: true }],
        ["Kashas Special Lamb Leg", 8, { signature: true }],
      ]),
    ],
  },
  {
    id: "live-stations",
    title: "Live Stations",
    intro: "Cooked in front of your guests. Price on request.",
    items: [
      ...make("live-stations", "non-veg", "onRequest", [
        "Lamb Champ",
        "Chicken Champ",
        "Tawa Chicken",
        "Tawa Keema",
        "Taka Tak",
        "Live BBQ",
      ]),
      ...make("live-stations", "veg", "onRequest", [
        "Halwa Puri Chane",
        "Jalebi",
        "Gol Gappe",
        "Pani Puri",
      ]),
    ],
  },
  {
    id: "mains",
    title: "Mains",
    intro: "Slow-cooked karahis, kormas and handis, made fresh for every event.",
    items: [
      ...make("mains", "veg", "included", [
        "Palak Paneer",
        "Mutter Paneer",
        "Shahi Paneer",
        "Paneer Karahi",
        "Paneer Butter Masala",
        "Aloo Palak",
        "Aloo Mutter",
        "Aloo Bhindi",
        "Aloo Baingan",
        "Aloo Gobi",
        "Dal Makhni",
        "Chana Daal",
        "Tarka Daal",
        "Lahori Chane",
        "Mix Veg",
      ]),
      ...make("mains", "non-veg", "included", [
        "Chicken Karahi",
        "Butter Chicken",
        "Achari Chicken",
        "Chicken Jalfrezi",
        "Palak Chicken",
        "Chicken Tikka Masala",
        "Mughlai Chicken Korma",
        "Mughlai Chicken Handi",
        "Lamb Karahi",
        "Achar Gosht",
        "Daal Gosht",
        "Palak Gosht",
        "Lamb Bhuna",
        "Mughlai Lamb Korma",
        "Lamb White Korma",
      ]),
      ...make("mains", "non-veg", "exclusive", [
        ["Namak Mandi", 2],
        ["Anda Kofta", 2],
        ["Lamb Charsi Karahi", 2],
        ["Murgh Malai Handi", 2],
        ["Mutter Keema", 2],
        ["Lamb Kunna", 3],
        ["Shahi Haleem", 3],
        ["Nihari", 4],
      ]),
      ...make("mains", "non-veg", "onRequest", ["Chicken Sajji", "Lamb Sajji"]),
    ],
  },
  {
    id: "rice",
    title: "Rice",
    items: [
      ...make("rice", "veg", "included", [
        "Paneer Biryani",
        "Green Peas / Chickpea Rice",
        "Pilau Rice",
        "Zeera Rice",
        "Plain Pilau",
        "Veg Biryani",
      ]),
      ...make("rice", "non-veg", "included", [
        "Lamb Biryani",
        "Lamb Pilau",
        "Kabuli Pilau",
        "Chicken Biryani",
        "Chicken Pilau",
        "Sindhi Biryani",
      ]),
    ],
  },
  {
    id: "naan",
    title: "Naan & Breads",
    items: [
      ...make("naan", "veg", "included", ["Plain Naan", "Butter Naan", "Fresh Puri"]),
      ...make("naan", "veg", "exclusive", [
        ["Garlic Naan", 0.5],
        ["Sesame Naan", 0.5],
        ["Coriander Naan", 0.5],
        ["Chapati", 1],
      ]),
    ],
  },
  {
    id: "sundries",
    title: "Sundries",
    items: [
      ...make("sundries", "veg", "included", [
        "Mint Sauce",
        "Chilli Sauce",
        "Zeera Raita",
        "Cucumber Raita",
        "Cucumber & Tomato Raita",
        "Green Salad",
        "Achar Onion Salad",
      ]),
      ...make("sundries", "veg", "exclusive", [
        ["Boondi Raita", 0.5],
        ["Mango Chutney", 0.5],
        ["Aloo Bukhara Chutney", 0.5],
        ["Russian Salad", 1],
        ["Pasta Salad", 1],
      ]),
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    items: [
      ...make("desserts", "veg", "included", [
        "Gajar Halwa & Ice Cream",
        "Gulab Jamun & Ice Cream",
        "Doughnuts & Ice Cream",
        "Baklava & Ice Cream",
        "Brownie & Ice Cream",
        "Kheer",
        "Suji Halwa",
        "Zarda (Sweet Rice)",
      ]),
      ...make("desserts", "veg", "exclusive", [
        ["Ras Malai", 2],
        ["Rabri Falooda", 2],
        ["Pista Falooda", 2],
        ["Strawberry Cheesecake", 2],
        ["Mango Cheesecake", 2],
        ["Milk Cake", 2],
        ["Chocolate Samosa", 2],
        ["Kashas Special: Gajar Halwa, Kulfi & Cheesecake", 2, { signature: true }],
      ]),
    ],
  },
  {
    id: "drinks",
    title: "Soft & Hot Drinks",
    items: [
      ...make("drinks", "veg", "included", [
        "Cola",
        "Water",
        "Juice",
        "Tea",
        "Pink Tea (Kashmiri Chai)",
        "Masala Tea",
        "Karak Tea",
        "Desi Tea",
        "English Tea",
        "Coffee",
      ]),
    ],
  },
];

/** Display helper: "+£2 per guest", "£1.50", "Price on request", or "" for included items. */
export function formatPrice(item: MenuItem): string {
  if (item.tier === "onRequest") return "Price on request";
  if (item.price === undefined) return "";
  const p = item.price < 1 ? `${Math.round(item.price * 100)}p` : `£${item.price.toFixed(item.price % 1 ? 2 : 0)}`;
  return item.tier === "exclusive" ? `+${p} per guest` : p;
}
