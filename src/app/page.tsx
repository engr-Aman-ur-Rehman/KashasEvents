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
      <Occasions />
      <MenuPreview />
      <Trust />
      <HowItWorks />
      <ServiceArea />
    </main>
  );
}
