/** Kashas Events — site-wide facts. Anything marked TBC must be confirmed by the client (see docs/TODO-CLIENT.md). */

export const SHOW_TESTIMONIALS = false; // keep false until real testimonials arrive

/** Faint دعوت (dawat) ornament in Nastaliq. TODO(client): approval pending; set false to remove it everywhere. */
export const SHOW_DAWAT_ORNAMENT = true;

export const site = {
  name: "Kashas Events",
  tagline: "The dawat comes to you.",
  description:
    "Outdoor and event catering from the family behind Kashas Royal and Imperial House. South Asian menus, live stations and full waiter service across London and Essex.",
  url: "https://kashasevents.com",
  areaServed: ["London", "Essex"],
  contact: {
    phone: "[TBC]", // TODO(client)
    whatsapp: "[TBC]", // TODO(client) — international format, e.g. 447XXXXXXXXX
    email: "[TBC]", // TODO(client)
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
