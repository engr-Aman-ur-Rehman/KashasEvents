import type { MetadataRoute } from "next";
import { site } from "@/data/site";

/** For "Add to Home Screen": the K monogram on cardamom. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "Kashas Events",
    description: site.description,
    start_url: "/",
    display: "browser",
    background_color: "#F6F0E4",
    theme_color: "#1A1813",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
