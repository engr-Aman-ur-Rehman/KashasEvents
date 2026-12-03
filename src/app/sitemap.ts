import type { MetadataRoute } from "next";
import { site } from "@/data/site";

/** Public pages only (the style guide is internal and noindex). */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
    { path: "/", priority: 1, changeFrequency: "monthly" },
    { path: "/menu", priority: 0.9, changeFrequency: "monthly" },
    { path: "/live-stations", priority: 0.8, changeFrequency: "monthly" },
    { path: "/occasions", priority: 0.8, changeFrequency: "monthly" },
    { path: "/enquire", priority: 0.8, changeFrequency: "yearly" },
    { path: "/about", priority: 0.6, changeFrequency: "yearly" },
    { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
  ];
  return pages.map(({ path, priority, changeFrequency }) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    priority,
    changeFrequency,
  }));
}
