import Image from "next/image";
import Link from "next/link";
import { site, taglines } from "@/data/site";
import { whatsappHref } from "@/lib/contact";
import { photos } from "@/lib/images";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { DoilyThali } from "@/components/ui/PlateFrame";
import { TbcText } from "@/components/ui/TbcText";
import { Wordmark } from "@/components/ui/Wordmark";
import { ContactList } from "./ContactList";

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="font-display text-h3 leading-tight">{children}</h2>;
}

/**
 * Site footer on ink. Opens with the enquiry invitation, where the doily
 * thali is "served" at the end of every page, then the practical details.
 * On phones it reserves room for the fixed action bar.
 */
export function SiteFooter() {
  const whatsapp = whatsappHref("Hello Kashas Events, I'd like to ask about catering for an event.");
  const spread = photos.lambLegPilauC; // not the hero spread, so the home page never shows one photo twice

  return (
    <footer
      data-tone="ink"
      className="scallop-top relative print:hidden isolate overflow-hidden pb-[calc(var(--action-bar-h)+env(safe-area-inset-bottom))] md:pb-0"
    >
      {/* Every page ends on the doily's edge: scallops, then a dotted ring */}
      <span aria-hidden="true" className="absolute inset-x-0 top-[22px] border-t-2 border-dotted border-gold/45" />
      {/* Invitation */}
      <section
        aria-labelledby="footer-invitation"
        className="container-site grid items-center gap-y-12 pt-section pb-16 md:grid-cols-[1fr_minmax(0,0.85fr)] md:gap-x-12 md:pb-section"
      >
        <div className="max-w-2xl">
          <h2 id="footer-invitation" className="text-h1">
            Tell us about your <em className="text-saffron">celebration</em>.
          </h2>
          <p className="mt-6 max-w-(--container-prose) text-lede text-(--fg-muted)">
            The date, your guests, the venue and the food you love. We&rsquo;ll shape the menu with you at a private
            tasting, then send a tailored quote.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/enquire">Get a tailored quote</Button>
            {whatsapp ? (
              <Button href={whatsapp} variant="secondary" icon={<Icon name="whatsapp" width={18} height={18} />}>
                WhatsApp us
              </Button>
            ) : (
              // TODO(client): WhatsApp number
              <Button variant="secondary" disabled icon={<Icon name="whatsapp" width={18} height={18} />}>
                WhatsApp [TBC]
              </Button>
            )}
          </div>
        </div>

        {/* The thali runs off the right edge, as if set down at the end of the table. */}
        <div className="-mr-[22%] ml-auto w-[88%] max-w-[36rem] sm:w-[70%] md:-mr-[18%] md:w-[118%]">
          <DoilyThali>
            <Image
              src={spread.src}
              alt={spread.alt}
              fill
              sizes="(min-width: 768px) 45vw, 85vw"
              className="object-cover"
              style={{ objectPosition: spread.position }}
            />
          </DoilyThali>
        </div>
      </section>

      {/* Details */}
      <div className="container-site">
        <div className="grid gap-x-10 gap-y-12 border-t border-(--line) py-14 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1.15fr_1fr] lg:py-16">
          <div>
            <Link href="/" aria-label="Kashas Events, home" className="inline-flex">
              <Wordmark size="md" />
            </Link>
            <p className="mt-6 max-w-xs font-display text-lede leading-snug font-normal text-(--fg-muted) italic">
              {taglines.brand}
            </p>
          </div>

          <div>
            <ColumnHeading>Kitchens &amp; offices</ColumnHeading>
            <ul className="mt-5 space-y-6">
              {site.offices.map((o) => (
                <li key={o.id}>
                  <address className="not-italic">
                    <span className="block text-small text-(--fg-muted)">{o.label}</span>
                    {o.street}, {o.town} <span className="whitespace-nowrap">{o.postcode}</span>
                  </address>
                  <a
                    href={o.mapsUrl}
                    className="link-gold mt-1.5 inline-flex min-h-10 items-center gap-1.5 text-small text-(--accent-text)"
                  >
                    <Icon name="pin" width={16} height={16} />
                    Open in Google Maps
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <ColumnHeading>Talk to us</ColumnHeading>
            <ContactList social className="mt-5" />
          </div>

          <div>
            <ColumnHeading>Our family of venues</ColumnHeading>
            <ul className="mt-5 space-y-4">
              {site.family.map((v) => (
                <li key={v.name}>
                  <a href={v.url} className="inline-flex flex-col">
                    <span className="link-gold inline-flex items-center gap-1.5">
                      {v.name}
                      <Icon name="external" width={15} height={15} className="text-(--accent-text)" />
                    </span>
                    <span className="text-small text-(--fg-muted)">{v.area}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Hygiene · legal */}
        <div className="flex flex-col gap-8 border-t border-(--line) py-10 md:flex-row md:items-center md:justify-between">
          <p className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="flex size-14 shrink-0 items-center justify-center rounded-full border border-(--accent) font-display text-[1.75rem] leading-none font-bold text-saffron"
            >
              {site.hygiene.rating}
            </span>
            <span className="text-small text-(--fg-muted)">
              <span className="block text-body font-medium text-(--fg)">
                Food hygiene rating {site.hygiene.rating} out of 5, &ldquo;
                {site.hygiene.label}&rdquo;
              </span>
              {site.hygiene.authority}, for our Romford kitchen{" "}
              <TbcText note="Hygiene rating wording, and whether Croydon has its own rating" />
            </span>
          </p>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-small text-(--fg-muted)">
            <Link href="/privacy" className="link-gold inline-flex min-h-10 items-center">
              Privacy notice
            </Link>
            <p>&copy; {site.name}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
