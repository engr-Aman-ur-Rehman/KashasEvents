import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { WordOrnament } from "@/components/ui/WordOrnament";
import { Wordmark } from "@/components/ui/Wordmark";
import { taglines } from "@/data/site";

/** Temporary holding page. Replaced by the real home page in Step 4. */
export default function Home() {
  const { headline, accent, line } = taglines.hero;
  const [before, after] = headline.split(accent);
  return (
    <main id="main">
      <Section tone="ink" className="flex min-h-dvh items-center overflow-hidden">
        <WordOrnament
          layout="field"
          repeat={6}
          className="absolute -inset-x-10 inset-y-0 -z-10 flex items-center overflow-hidden text-base opacity-[0.06] md:text-lg"
        />
        <div className="container-site flex flex-col items-center text-center">
          <Wordmark size="lg" />
          <h1 className="mt-14 text-h1">
            {before}
            <em className="text-saffron">{accent}</em>
            {after}
          </h1>
          <p className="mt-6 max-w-(--container-prose) text-lede text-(--fg-muted)">{line}</p>
          <div className="mt-10">
            <Button href="/styleguide" variant="secondary">
              View the style guide
            </Button>
          </div>
        </div>
      </Section>
    </main>
  );
}
