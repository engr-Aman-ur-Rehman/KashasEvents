import type { Metadata } from "next";
import Image from "next/image";
import { formatPrice, menu, type MenuItem } from "@/data/menu";
import { taglines } from "@/data/site";
import { photos, type Photo } from "@/lib/images";
import { DietMark } from "@/components/ui/DietMark";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CapsuleCard, DoilyThali, LeafThali, WaveCard } from "@/components/ui/PlateFrame";
import { Section } from "@/components/ui/Section";
import { SpecialBadge } from "@/components/ui/SpecialBadge";
import { WordOrnament } from "@/components/ui/WordOrnament";

export const metadata: Metadata = {
  title: "Design options",
  robots: { index: false, follow: false },
};

function Fill({ photo, sizes }: { photo: Photo; sizes: string }) {
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      className="object-cover"
      style={{ objectPosition: photo.position }}
    />
  );
}

function Heading({ n, title, children }: { n: number; title: string; children?: React.ReactNode }) {
  return (
    <header className="mb-12 max-w-3xl">
      <Eyebrow>Decision {n}</Eyebrow>
      <h2 className="mt-3 text-h2">{title}</h2>
      {children ? <div className="mt-4 text-(--fg-muted)">{children}</div> : null}
    </header>
  );
}

const find = (course: string, name: string): MenuItem =>
  menu.find((c) => c.id === course)!.items.find((i) => i.name === name)!;

const lambLeg = find("starters", "Kashas Special Lamb Leg");
const papri = find("starters", "Papri Chaat");
const chapli = find("starters", "Chapli Kebab");
const kheer = find("desserts", "Kheer");
const chickenTikka = find("starters", "Chicken Tikka");

const meta = (item: MenuItem) => formatPrice(item) || "Included in the standard menu";

export default function OptionsPage() {
  const { headline, accent, line } = taglines.hero;
  const [before, after] = headline.split(accent);

  return (
    <main id="main">
      <Section tone="parchment" className="pb-0">
        <div className="container-site">
          <h1 className="text-h1">Design options, round 2</h1>
          <p className="mt-4 max-w-(--container-prose) text-lede text-(--fg-muted)">
            Already applied: Bodoni Moda bold, the diet seals with a chicken leg, your taglines, and the old
            Urdu headline word removed everywhere. Two things left to choose.
          </p>
        </div>
      </Section>

      {/* 1 ── Frames */}
      <Section tone="parchment">
        <div className="container-site">
          <Heading n={1} title="Four food frames, from your references">
            The doily thali (your favourite) leads. The other three are built from the same brass thali, so they belong
            together. Tell me which you&rsquo;d like and where; my suggestion is under each.
          </Heading>

          <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
            <figure>
              <p className="eyebrow mb-5">A · Doily thali</p>
              <DoilyThali className="mx-auto max-w-md">
                <Fill photo={photos.overheadSpread} sizes="(min-width: 768px) 30vw, 70vw" />
              </DoilyThali>
              <figcaption className="mt-5 text-small text-(--fg-muted)">
                The signature. Suggested for the home hero, the menu preview and the WhatsApp preview image.
              </figcaption>
            </figure>

            <figure>
              <p className="eyebrow mb-5">B · Banana-leaf thali</p>
              <LeafThali className="mx-auto max-w-md">
                <Fill photo={photos.papriChaat} sizes="(min-width: 768px) 28vw, 60vw" />
              </LeafThali>
              <figcaption className="mt-5 text-small text-(--fg-muted)">
                A nod to South Indian and Sri Lankan service. Suggested for the Occasions page and the vegetarian
                spreads.
              </figcaption>
            </figure>
          </div>
        </div>
      </Section>

      <Section tone="ink">
        <div className="container-site">
          <p className="eyebrow mb-3">A · Doily thali on a dark section, as in your reference</p>
          <div className="grid items-center gap-10 md:grid-cols-[1fr_1fr]">
            <DoilyThali className="mx-auto w-full max-w-lg">
              <Fill photo={photos.lambLegPilauC} sizes="(min-width: 768px) 40vw, 85vw" />
            </DoilyThali>
            <div>
              <h3 className="text-h1">
                {before}
                <em className="text-saffron">{accent}</em>
                {after}
              </h3>
              <p className="mt-5 text-lede text-(--fg-muted)">{line}</p>
              <p className="mt-6 text-small text-(--fg-muted)">How the hero could look: frame A beside the headline.</p>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="cream">
        <div className="container-site">
          <p className="eyebrow mb-8">C · Wave card</p>
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <li>
              <WaveCard title={papri.name} diet={papri.diet} meta={meta(papri)}>
                <Fill photo={photos.papriChaat} sizes="(min-width: 1024px) 22vw, 45vw" />
              </WaveCard>
            </li>
            <li>
              <WaveCard title={chapli.name} diet={chapli.diet} meta={meta(chapli)}>
                <Fill photo={photos.chapliKebab} sizes="(min-width: 1024px) 22vw, 45vw" />
              </WaveCard>
            </li>
            <li>
              <WaveCard title={chickenTikka.name} diet={chickenTikka.diet} meta={meta(chickenTikka)}>
                <Fill photo={photos.tandoor} sizes="(min-width: 1024px) 22vw, 45vw" />
              </WaveCard>
            </li>
            <li>
              <WaveCard title={kheer.name} diet={kheer.diet} meta={meta(kheer)}>
                <Fill photo={photos.kheer} sizes="(min-width: 1024px) 22vw, 45vw" />
              </WaveCard>
            </li>
          </ul>
          <p className="mt-6 max-w-(--container-prose) text-small text-(--fg-muted)">
            Suggested for the &ldquo;Cooked in front of your guests&rdquo; rail and the dish highlights. No stars or
            prices: we show the menu&rsquo;s own supplements only.
          </p>

          <p className="eyebrow mt-20 mb-8">D · Capsule card</p>
          <ul className="grid grid-cols-1 gap-10 sm:grid-cols-3 lg:mx-auto lg:max-w-5xl">
            <li>
              <CapsuleCard title={lambLeg.name} diet={lambLeg.diet} meta={meta(lambLeg)} badge={<SpecialBadge />}>
                <Fill photo={photos.lambLegPilauA} sizes="(min-width: 640px) 25vw, 70vw" />
              </CapsuleCard>
            </li>
            <li>
              <CapsuleCard title={papri.name} diet={papri.diet} meta={meta(papri)}>
                <Fill photo={photos.papriChaat} sizes="(min-width: 640px) 25vw, 70vw" />
              </CapsuleCard>
            </li>
            <li>
              <CapsuleCard title={kheer.name} diet={kheer.diet} meta={meta(kheer)}>
                <Fill photo={photos.kheer} sizes="(min-width: 640px) 25vw, 70vw" />
              </CapsuleCard>
            </li>
          </ul>
          <p className="mt-6 max-w-(--container-prose) text-small text-(--fg-muted)">
            Suggested for the Kashas Specials and the exclusive selections, where a dish deserves its own card.
          </p>
        </div>
      </Section>

      {/* 2 ── Word ornament */}
      <Section tone="ink" className="overflow-hidden">
        <div className="container-site">
          <Heading n={2} title="Taste, tradition and service, in eight languages">
            Urdu, Punjabi, Hindi, Bengali, Pashto, Sindhi, Tamil and Sinhala, set small. Two ways to use them; we can
            use both.
          </Heading>

          <p className="eyebrow mb-6">Layout 1 · three lines, a band above the footer</p>
          <div className="border-y border-(--line) py-8">
            <WordOrnament className="text-[1.05rem] md:text-lg" />
          </div>

          <p className="eyebrow mt-20 mb-6">Layout 2 · a faint field behind the hero</p>
          <div className="relative isolate overflow-hidden rounded-card border border-(--line) px-6 py-20 text-center md:py-28">
            <WordOrnament
              layout="field"
              repeat={4}
              className="absolute -inset-x-10 -inset-y-6 -z-10 flex items-center text-base opacity-[0.07] md:text-lg"
            />
            <p className="text-h1 font-display">
              {before}
              <em className="text-saffron">{accent}</em>
              {after}
            </p>
            <p className="mx-auto mt-5 max-w-(--container-prose) text-lede text-(--fg-muted)">{line}</p>
          </div>
        </div>
      </Section>

      {/* Applied: diet seals */}
      <Section tone="parchment">
        <div className="container-site">
          <Eyebrow>Applied</Eyebrow>
          <h2 className="mt-3 text-h2">Diet seals</h2>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <DietMark diet="veg" size={56} />
            <DietMark diet="non-veg" size={56} />
            <DietMark diet="veg" size={28} />
            <DietMark diet="non-veg" size={28} />
            <DietMark diet="veg" size={20} showLabel className="text-small" />
            <DietMark diet="non-veg" size={20} showLabel className="text-small" />
          </div>
          <div data-tone="cardamom" className="mt-6 inline-flex items-center gap-4 rounded-card px-5 py-3">
            <DietMark diet="veg" size={22} showLabel className="text-small" />
            <DietMark diet="non-veg" size={22} showLabel className="text-small" />
          </div>
        </div>
      </Section>
    </main>
  );
}
