import type { Metadata } from "next";
import { site } from "@/data/site";

/**
 * Per-page metadata (docs/CONTENT.md §6). Titles use the layout's template:
 * "{title} | Kashas Events, Asian Wedding & Event Caterers, London & Essex".
 *
 * Next merges metadata shallowly, so a page that sets openGraph replaces the
 * layout's openGraph entirely. That's why the shared image is named here
 * for every page, not left to inheritance.
 */
export const OG_IMAGE = {
  url: "/og/kashas-events.jpg",
  width: 1200,
  height: 630,
  alt: "Kashas Events: authentic taste, timeless tradition, and dedicated service, wherever you celebrate.",
};

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle,
}: {
  /** Page name; the layout template adds the brand. */
  title?: string;
  description: string;
  /** Canonical path, e.g. "/menu". */
  path: string;
  /** Use exactly this title (the home page). */
  absoluteTitle?: string;
}): Metadata {
  const fullTitle = absoluteTitle ?? `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_GB",
      siteName: site.name,
      url: path,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
