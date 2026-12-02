import { CourseTimeline } from "@/components/sections/CourseTimeline";
import { Hero } from "@/components/sections/Hero";
import { IntroStatement } from "@/components/sections/IntroStatement";

/** Home. First half (Step 4): hero, intro, course timeline. The rest follows in Step 5. */
export default function Home() {
  return (
    <main id="main" tabIndex={-1} data-hero="dark" className="overflow-x-clip">
      <Hero />
      <IntroStatement />
      <CourseTimeline />
    </main>
  );
}
