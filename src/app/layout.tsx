import type { Metadata, Viewport } from "next";
import { bodoni, hanken } from "./fonts";
import { site } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Kashas Events | Asian Wedding & Outdoor Caterers in London & Essex",
    template: "%s | Kashas Events, Asian Wedding & Event Caterers, London & Essex",
  },
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: "#1A1813",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${bodoni.variable} ${hanken.variable}`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
