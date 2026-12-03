/** Kashas Events — site-wide facts. Anything marked TBC must be confirmed by the client (see docs/TODO-CLIENT.md). */

export const SHOW_TESTIMONIALS = false; // keep false until real testimonials arrive

/** The faint taste · tradition · service field behind the home hero headline. Set false to remove it. */
export const SHOW_HERO_ORNAMENT = true;

/** Supporting line under the hero tagline (docs/CONTENT.md §5). */
export const heroSupport =
  "Cooked fresh and served by our own team at your venue, marquee or home, across London and Essex.";

/**
 * Approved taglines (client, Dec 2026). Never use the word "dawat" anywhere on
 * the site: a close competitor trades under that name.
 *   hero   → home hero: headline + line beneath
 *   brand  → site-wide tagline: meta description, OG image, footer
 *   intro  → opens the home page intro statement
 */
export const taglines = {
  hero: {
    headline: "You host the gathering.",
    accent: "gathering",
    line: "We bring the taste, the tradition, and the service.",
  },
  brand: "Authentic taste, timeless tradition, and dedicated service, wherever you celebrate.",
  intro: "From our kitchen to your celebration: unforgettable taste, proud tradition, and effortless service.",
} as const;

export const site = {
  name: "Kashas Events",
  tagline: taglines.brand,
  description:
    "Outdoor and event catering from the family behind Kashas Royal and Imperial House. South Asian menus, live stations and full waiter service across London and Essex.",
  url: "https://kashasevents.com",
  /** Where we cater (client, Dec 2026). Kitchens and core market: London and Essex. */
  areaServed: ["England", "Wales"],
  homeArea: ["London", "Essex"],
  contact: {
    // Client, Dec 2026. Calls and WhatsApp on the same mobile.
    phone: "07931 813422",
    whatsapp: "447931813422", // international format for wa.me
    email: "contact@kashasroyal.com",
  },
  offices: [
    {
      id: "romford",
      label: "Romford kitchen & office",
      street: "12 Bridge Close",
      town: "Romford",
      postcode: "RM7 0AU",
      mapsUrl: "https://maps.google.com/?q=12+Bridge+Close+Romford+RM7+0AU",
    },
    {
      id: "croydon",
      label: "Croydon kitchen & office",
      street: "31 Imperial Way",
      town: "Croydon",
      postcode: "CR0 4RL",
      mapsUrl: "https://maps.google.com/?q=31+Imperial+Way+Croydon+CR0+4RL",
    },
  ],
  hygiene: { rating: 5, label: "Very Good", authority: "Havering Council" }, // TBC wording
  halal: null as string | null, // TODO(client): confirm halal wording before showing
  social: {
    instagram: "[TBC]", // TODO(client): Kashas Events handle
  },
  family: [
    {
      name: "Kashas Royal",
      area: "Romford",
      capacity: "Up to 400 guests",
      url: "https://kashasroyal.com",
      // Venue reviews (docs/BRAND.md): show only as Kashas Royal's, never as the caterer's.
      reviews: "rated 4.4 out of 5 on Google (130+ reviews) and 4.8 on Tagvenue",
    },
    {
      name: "Imperial House Banqueting",
      area: "Croydon",
      capacity: "Up to 350 guests",
      url: "https://ihbanqueting.com",
    },
    {
      name: "Kashas Suite Croydon",
      area: "Croydon",
      capacity: "Up to 150 guests",
      url: "https://ihbanqueting.com/suites#kashas",
    },
  ],
  nav: [
    { label: "Menu", href: "/menu" },
    { label: "Live Stations", href: "/live-stations" },
    { label: "Occasions", href: "/occasions" },
    { label: "About", href: "/about" },
  ],
} as const;
