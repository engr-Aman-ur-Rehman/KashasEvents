import Image from "next/image";
import { Fragment } from "react";
import { heroSupport, SHOW_HERO_ORNAMENT, taglines } from "@/data/site";
import { photos } from "@/lib/images";
import { Button } from "@/components/ui/Button";
import { DoilyThali } from "@/components/ui/PlateFrame";
import { Section } from "@/components/ui/Section";
import { WordOrnament } from "@/components/ui/WordOrnament";

/**
 * Home hero on ink. The doily thali is set down across the edge of the
 * section, half on the dark hero and half on the parchment intro below
 * (the hero sits above the intro with z-10; IntroStatement leaves room).
 * Headline words rise in one by one (CSS, .hero-word). No client JS.
 */
export function Hero() {
  const { headline, accent, line } = taglines.hero;
  const [before, after] = headline.split(accent);
  const words = before.trim().split(/\s+/);
  const photo = photos.overheadSpread;

  return (
    <Section
      tone="ink"
      padded={false}
      aria-labelledby="hero-title"
      className="z-10 pt-[calc(var(--header-h)+2.5rem)] md:pt-[calc(var(--header-h)+4.5rem)]"
    >
      {SHOW_HERO_ORNAMENT ? (
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <WordOrnament
            repeat={8}
            className="absolute -inset-x-12 -inset-y-4 flex items-center text-base opacity-[0.07] md:text-lg"
          />
        </div>
      ) : null}

      <div className="container-site grid md:grid-cols-[1.1fr_0.9fr] md:items-end md:gap-x-10 lg:gap-x-16">
        <div className="pb-9 md:pb-section">
          <h1 id="hero-title" className="text-display">
            {words.map((word, i) => (
              <Fragment key={i}>
                <span className="hero-word" style={{ "--i": i } as React.CSSProperties}>
                  {word}
                </span>{" "}
              </Fragment>
            ))}
            <span className="hero-word" style={{ "--i": words.length } as React.CSSProperties}>
              <em className="text-saffron">{accent}</em>
              {after}
            </span>
          </h1>
          <p className="mt-6 max-w-[26rem] font-display text-[clamp(1.375rem,1.15rem+0.9vw,1.875rem)] leading-snug font-normal">
            {line}
          </p>
          <p className="mt-4 max-w-[26rem] text-(--fg-muted)">{heroSupport}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href="/menu">Build your menu</Button>
            <Button href="/enquire" variant="text">
              Get a quote
            </Button>
          </div>
        </div>

        {/* Overhangs the bottom edge into the intro: -mb is a % of the column width. */}
        <div className="relative -mb-[34%] md:-mb-[26%] lg:-mb-[30%]">
          <DoilyThali className="mx-auto w-[92%] max-w-[42rem] md:w-full lg:w-[108%] lg:max-w-none">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              preload
              sizes="(min-width: 1312px) 560px, (min-width: 768px) 42vw, 85vw"
              className="animate-slow-zoom object-cover"
              style={{ objectPosition: photo.position }}
            />
          </DoilyThali>
        </div>
      </div>
    </Section>
  );
}
