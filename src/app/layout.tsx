import type { Metadata, Viewport } from "next";
import { bodoni, hanken } from "./fonts";
import { site } from "@/data/site";
import { OG_IMAGE } from "@/lib/seo";
import { organisationGraph } from "@/lib/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Kashas Events | Asian Wedding & Outdoor Caterers in London & Essex",
    template: "%s | Kashas Events, Asian Wedding & Event Caterers, London & Essex",
  },
  description: site.description,
  applicationName: site.name,
  // fallback for routes without their own (e.g. not-found); pages set theirs via pageMetadata()
  openGraph: { type: "website", locale: "en_GB", siteName: site.name, images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#1A1813",
  // lets the mobile action bar sit above the home indicator (env(safe-area-inset-bottom))
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" data-scroll-behavior="smooth" className={`${bodoni.variable} ${hanken.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only rounded-btn bg-gold font-semibold text-ink focus:not-sr-only focus:px-5 focus:py-3 focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus-visible:outline-ink"
        >
          Skip to content
        </a>
        <JsonLd data={organisationGraph()} />
        <SiteHeader />
        {/* Every page renders <main id="main" tabIndex={-1}>; add data-hero="dark" when it opens on a dark hero. */}
        <div className="flex-1">{children}</div>
        <SiteFooter />
        <MobileActionBar />
      </body>
    </html>
  );
}
