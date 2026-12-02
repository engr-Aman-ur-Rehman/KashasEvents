import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Wordmark } from "@/components/ui/Wordmark";

/** Temporary holding page. Replaced by the real home page in Step 4. */
export default function Home() {
  return (
    <main id="main">
      <Section tone="ink" className="flex min-h-dvh items-center">
        <div className="container-site flex flex-col items-center text-center">
          <Wordmark size="lg" />
          <h1 className="mt-14 text-h1">
            The <em className="text-saffron">dawat</em> comes to you.
          </h1>
          <p className="mt-6 max-w-(--container-prose) text-lede text-(--fg-muted)">The site is being built.</p>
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
