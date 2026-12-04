import type { Metadata } from "next";
import { occasions } from "@/lib/occasions";
import { pageMetadata } from "@/lib/seo";
import { CourseTimeline } from "@/components/sections/CourseTimeline";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { IntroStatement } from "@/components/sections/IntroStatement";
import { LiveStations } from "@/components/sections/LiveStations";
import { MenuPreview } from "@/components/sections/MenuPreview";
import { Occasions } from "@/components/sections/Occasions";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { ServiceStyles } from "@/components/sections/ServiceStyles";
import { Trust } from "@/components/sections/Trust";

export function generateMetadata(): Metadata {
  return pageMetadata({
    absoluteTitle: "Kashas Events | Asian Wedding & Outdoor Caterers in London & Essex",
    description:
      "Outdoor and event catering from the family behind Kashas Royal and Imperial House: South Asian menus, live stations and waiter service across England and Wales.",
    path: "/",
  });
}

/**
 * Home. Grounds alternate so no two neighbours match:
 * ink · parchment · cream · cardamom · parchment · ink · cream · parchment · cream · parchment · (footer, ink)
 */
export default function Home() {
  return (
    <main id="main" tabIndex={-1} data-hero="dark" className="overflow-x-clip">
      <Hero />
      <IntroStatement />
      <CourseTimeline />
      <LiveStations />
      <ServiceStyles />
      <Occasions occasions={occasions.map(({ id, name, detail, photo }) => ({ id, name, detail, photo }))} />
      <MenuPreview />
      <Trust />
      <HowItWorks />
      <ServiceArea />
    </main>
  );
}
