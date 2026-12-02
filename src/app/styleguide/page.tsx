import type { Metadata } from "next";
import Image from "next/image";
import { menu, formatPrice, type MenuItem } from "@/data/menu";
import { photos, type Photo } from "@/lib/images";
import { Button } from "@/components/ui/Button";
import { DietMark } from "@/components/ui/DietMark";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldRule } from "@/components/ui/GoldRule";
import { Icon } from "@/components/ui/Icon";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { CapsuleCard, DishThali, Plate } from "@/components/ui/PlateFrame";
import { Reveal } from "@/components/ui/Reveal";
import { Section, type Tone } from "@/components/ui/Section";
import { SpecialBadge } from "@/components/ui/SpecialBadge";
import { TbcText } from "@/components/ui/TbcText";
import { WordOrnament } from "@/components/ui/WordOrnament";
import { Wordmark } from "@/components/ui/Wordmark";

export const metadata: Metadata = {
  title: "Style guide",
  robots: { index: false, follow: false },
};

const swatches = [
  {
    name: "Parchment",
    token: "parchment",
    hex: "#F6F0E4",
    role: "Main ground",
    dark: false,
  },
  {
    name: "Cream",
    token: "cream",
    hex: "#ECE3D0",
    role: "Alternate ground, cards",
    dark: false,
  },
  {
    name: "Ink",
    token: "ink",
    hex: "#1A1813",
    role: "Text; tandoor-charcoal ground",
    dark: true,
  },
  {
    name: "Ink soft",
    token: "ink-soft",
    hex: "#5F584A",
    role: "Secondary text on light · 6.2:1",
    dark: true,
  },
  {
    name: "Cardamom",
    token: "cardamom",
    hex: "#2F3B26",
    role: "Feature grounds, footer",
    dark: true,
  },
  {
    name: "Gold",
    token: "gold",
    hex: "#C89B3C",
    role: "Hairlines, button fill. Never body text on light",
    dark: false,
  },
  {
    name: "Gold deep",
    token: "gold-deep",
    hex: "#7F6120",
    role: "Small gold text on light · 5.1:1 / 4.5:1",
    dark: true,
  },
  {
    name: "Saffron",
    token: "saffron",
    hex: "#E3B45C",
    role: "Gold text on dark · 6.2:1 / 9.3:1",
    dark: false,
  },
  {
    name: "Chilli",
    token: "chilli",
    hex: "#8E2F23",
    role: "Non-veg mark, Kashas Special only",
    dark: true,
  },
  {
    name: "Leaf",
    token: "leaf",
    hex: "#3E7A3A",
    role: "Veg mark only",
    dark: true,
  },
] as const;

const swatchBg: Record<(typeof swatches)[number]["token"], string> = {
  parchment: "bg-parchment",
  cream: "bg-cream",
  ink: "bg-ink",
  "ink-soft": "bg-ink-soft",
  cardamom: "bg-cardamom",
  gold: "bg-gold",
  "gold-deep": "bg-gold-deep",
  saffron: "bg-saffron",
  chilli: "bg-chilli",
  leaf: "bg-leaf",
};

const tones: { tone: Tone; note: string }[] = [
  { tone: "parchment", note: "Paper grain · gold-deep labels" },
  { tone: "cream", note: "Paper grain · gold-deep labels" },
  { tone: "cardamom", note: "Jaali lattice · saffron labels" },
  { tone: "ink", note: "Saffron labels" },
];

const starters = menu.find((c) => c.id === "starters")!;
const desserts = menu.find((c) => c.id === "desserts")!;
const sampleItems: MenuItem[] = [
  starters.items.find((i) => i.name === "Papri Chaat")!,
  starters.items.find((i) => i.name === "Chapli Kebab")!,
  starters.items.find((i) => i.name === "Lamb Chops")!,
  starters.items.find((i) => i.name === "Kashas Special Lamb Leg")!,
  desserts.items.find((i) => i.name === "Ras Malai")!,
];

const lambLeg = starters.items.find(
  (i) => i.name === "Kashas Special Lamb Leg",
)!;
const papri = starters.items.find((i) => i.name === "Papri Chaat")!;
const chapli = starters.items.find((i) => i.name === "Chapli Kebab")!;
const meta = (item: MenuItem) =>
  formatPrice(item) || "Included in the standard menu";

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

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-8 border-t border-(--line) pt-10 md:grid-cols-[12rem_1fr] md:gap-12">
      <h2 className="font-sans text-small font-semibold tracking-wide text-(--fg-muted)">
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export default function StyleguidePage() {
  return (
    <main id="main">
      {/* Masthead */}
      <Section tone="ink" className="overflow-hidden">
        <div className="container-site relative">
          <Wordmark size="lg" />
          <h1 className="mt-14 text-h1">
            Saffron Hour, <em className="text-saffron">in parts</em>
          </h1>
          <p className="mt-6 max-w-(--container-prose) text-lede text-(--fg-muted)">
            Every token and component on the grounds it will sit on. Internal
            reference, not indexed.
          </p>
        </div>
      </Section>

      <Section tone="parchment">
        <div className="container-site space-y-16">
          {/* Colour */}
          <Block title="Colour">
            <ul className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
              {swatches.map((s) => (
                <li key={s.token}>
                  <div
                    className={`${swatchBg[s.token]} flex aspect-[4/5] items-end rounded-card p-3 ring-1 ring-ink/10 ring-inset`}
                  >
                    <span
                      className={`text-small font-medium ${s.dark ? "text-parchment" : "text-ink"}`}
                    >
                      {s.hex}
                    </span>
                  </div>
                  <p className="mt-3 font-display text-h3 leading-none">
                    {s.name}
                  </p>
                  <p className="mt-1.5 text-small text-(--fg-muted)">
                    {s.role}
                  </p>
                </li>
              ))}
            </ul>
          </Block>

          {/* Type */}
          <Block title="Type">
            <div className="space-y-10">
              <div>
                <Eyebrow>Display · Bodoni Moda bold · 56–112px</Eyebrow>
                <p className="mt-3 font-display text-display">
                  You host the <em>gathering</em>.
                </p>
              </div>
              <div>
                <Eyebrow>H1 · 44–80px</Eyebrow>
                <p className="mt-3 font-display text-h1">
                  Cooked in front of your <em>guests</em>.
                </p>
              </div>
              <div>
                <Eyebrow>H2 · 34–56px</Eyebrow>
                <p className="mt-3 font-display text-h2">
                  From first call to the last cup of <em>chai</em>.
                </p>
              </div>
              <div>
                <Eyebrow>H3 · 22–28px · weight 600</Eyebrow>
                <p className="mt-3 font-display text-h3">
                  Welcome drinks & canapés
                </p>
              </div>
              <div className="max-w-(--container-prose)">
                <Eyebrow>Lede · Hanken Grotesk</Eyebrow>
                <p className="mt-3 text-lede">
                  For years our family has fed weddings, mehndis and
                  celebrations of hundreds of guests in our own halls in Romford
                  and Croydon.
                </p>
              </div>
              <div className="max-w-(--container-prose)">
                <Eyebrow>Body · 17–18px / 1.65</Eyebrow>
                <p className="mt-3">
                  Kashas Events brings that same kitchen and the same team to
                  wherever you&rsquo;re celebrating, with the same care for
                  every plate. Lamb chops grilled on site, served hot to every
                  table.
                </p>
                <p className="mt-3 text-small text-(--fg-muted)">
                  Small · 14px. Menus are finalised at a private tasting and
                  consultation.
                </p>
              </div>
            </div>
          </Block>

          {/* Menu line */}
          <Block title="Menu line">
            <ul className="max-w-xl divide-y divide-(--line) border-y border-(--line)">
              {sampleItems.map((item) => (
                <li key={item.id} className="flex items-baseline gap-3 py-3.5">
                  <DietMark diet={item.diet} className="translate-y-0.5" />
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span>{item.name}</span>
                    {item.signature ? <SpecialBadge /> : null}
                  </span>
                  <span className="ml-auto shrink-0 text-small font-medium text-(--accent-text)">
                    {formatPrice(item) || "Included"}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex flex-wrap gap-6 text-small">
              <DietMark diet="veg" showLabel />
              <DietMark diet="non-veg" showLabel />
            </p>
          </Block>

          {/* Frames */}
          <Block title="Frames">
            <p className="mb-8 max-w-(--container-prose) text-(--fg-muted)">
              One dish on its own sits in{" "}
              <code className="text-small">DishThali</code>: on the banana leaf
              if it is vegetarian, on the lace doily otherwise. The menu, shown
              as a list of dishes, uses{" "}
              <code className="text-small">CapsuleCard</code>, with a banana
              leaf under the vegetarian ones.
            </p>
            <div className="grid items-end gap-10 sm:grid-cols-2">
              <figure>
                <DishThali diet={lambLeg.diet}>
                  <Fill
                    photo={photos.lambLegPilauC}
                    sizes="(min-width: 640px) 34vw, 80vw"
                  />
                </DishThali>
                <figcaption className="mt-3 text-center text-small text-(--fg-muted)">
                  DishThali · non-veg → doily
                </figcaption>
              </figure>
              <figure>
                <DishThali diet={papri.diet}>
                  <Fill
                    photo={photos.papriChaat}
                    sizes="(min-width: 640px) 22vw, 50vw"
                  />
                </DishThali>
                <figcaption className="mt-3 text-center text-small text-(--fg-muted)">
                  DishThali · veg → banana leaf
                </figcaption>
              </figure>
            </div>

            <ul className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-3">
              <li>
                <CapsuleCard
                  title={lambLeg.name}
                  diet={lambLeg.diet}
                  meta={meta(lambLeg)}
                  badge={<SpecialBadge />}
                >
                  <Fill
                    photo={photos.lambLegPilauA}
                    sizes="(min-width: 640px) 22vw, 70vw"
                  />
                </CapsuleCard>
              </li>
              <li>
                <CapsuleCard
                  title={papri.name}
                  diet={papri.diet}
                  meta={meta(papri)}
                >
                  <Fill
                    photo={photos.papriChaat}
                    sizes="(min-width: 640px) 22vw, 70vw"
                  />
                </CapsuleCard>
              </li>
              <li>
                <CapsuleCard
                  title={chapli.name}
                  diet={chapli.diet}
                  meta={meta(chapli)}
                >
                  <Fill
                    photo={photos.chapliKebab}
                    sizes="(min-width: 640px) 22vw, 70vw"
                  />
                </CapsuleCard>
              </li>
            </ul>

            <div className="mt-16 grid gap-8 sm:grid-cols-[0.6fr_1fr]">
              <figure>
                <Plate finish="clay">
                  <ImagePlaceholder
                    caption="Kashmiri pink chai"
                    className="[&>span:last-child]:m-[22%] [&>span:last-child]:text-center"
                  />
                </Plate>
                <figcaption className="mt-3 text-center text-small text-(--fg-muted)">
                  Plate · clay · placeholder
                </figcaption>
              </figure>
              <div className="flex flex-col items-center justify-center gap-6 text-center">
                <Eyebrow>Starters</Eyebrow>
                <GoldRule />
                <p className="font-display text-h3">Choose any three</p>
              </div>
            </div>
          </Block>

          {/* Word ornament */}
          <Block title="Word ornament">
            <p className="mb-8 max-w-(--container-prose) text-(--fg-muted)">
              Taste, tradition and service in Urdu, Punjabi, Hindi, Bengali,
              Pashto, Sindhi, Tamil and Sinhala, as a faint field behind the
              hero headline. Decorative only; screen readers hear the English
              once.
            </p>
            <div
              data-tone="ink"
              className="relative isolate overflow-hidden rounded-card px-6 py-20 text-center md:py-28"
            >
              <WordOrnament
                repeat={4}
                className="absolute -inset-x-10 -inset-y-6 -z-10 flex items-center text-base opacity-[0.07] md:text-lg"
              />
              <p className="font-display text-h1">
                You host the <em className="text-saffron">gathering</em>.
              </p>
              <p className="mx-auto mt-5 max-w-(--container-prose) text-lede text-(--fg-muted)">
                We bring the taste, the tradition, and the service.
              </p>
            </div>
          </Block>

          {/* Motion */}
          <Block title="Motion">
            <p className="max-w-(--container-prose) text-(--fg-muted)">
              Fade and a 16px rise, 900ms, eased{" "}
              <code className="text-small">cubic-bezier(0.22, 1, 0.36, 1)</code>
              , staggered 80ms, once only. Instant with reduced motion.
            </p>
            <ol className="mt-8 grid gap-4 sm:grid-cols-3">
              {["Welcome drinks", "Starters", "Chai"].map((label, i) => (
                <Reveal
                  as="li"
                  index={i}
                  key={label}
                  className="border-t border-(--accent) pt-4 font-display text-h3"
                >
                  {label}
                </Reveal>
              ))}
            </ol>
          </Block>
        </div>
      </Section>

      {/* Each tone, with the full component set */}
      {tones.map(({ tone, note }) => (
        <Section key={tone} tone={tone} aria-labelledby={`tone-${tone}`}>
          <div className="container-site grid gap-10 md:grid-cols-[12rem_1fr] md:gap-12">
            <div>
              <h2
                id={`tone-${tone}`}
                className="font-sans text-small font-semibold tracking-wide capitalize"
              >
                {tone}
              </h2>
              <p className="mt-1 text-small text-(--fg-muted)">{note}</p>
            </div>
            <div className="min-w-0">
              <Eyebrow>Live stations</Eyebrow>
              <h3 className="mt-4 text-h2">
                Cooked in front of your <em>guests</em>.
              </h3>
              <p className="mt-5 max-w-(--container-prose)">
                Champ, tawa, BBQ, jalebi and gol gappe, cooked in front of your
                guests.
              </p>
              <p className="mt-2 max-w-(--container-prose) text-small text-(--fg-muted)">
                Secondary text. Live stations are priced on request.
              </p>
              <GoldRule align="start" className="my-8" />
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <Button href="/menu">Build your menu</Button>
                <Button href="/enquire" variant="secondary">
                  Get a quote
                </Button>
                <Button href="/live-stations" variant="text">
                  See every station
                </Button>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Button
                  variant="secondary"
                  size="sm"
                  icon={<Icon name="phone" width={16} height={16} />}
                >
                  Call
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  icon={<Icon name="whatsapp" width={16} height={16} />}
                >
                  WhatsApp
                </Button>
                <Button size="sm" disabled>
                  Disabled
                </Button>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-small">
                <DietMark diet="veg" showLabel />
                <DietMark diet="non-veg" showLabel />
                <SpecialBadge />
                <span className="text-(--accent-text)">+£6 per guest</span>
                <span>
                  Phone:{" "}
                  <TbcText note="Kashas Events phone number">
                    0XXXX XXXXXX
                  </TbcText>
                </span>
              </div>
              <div className="mt-10">
                <Wordmark />
              </div>
            </div>
          </div>
        </Section>
      ))}
    </main>
  );
}
