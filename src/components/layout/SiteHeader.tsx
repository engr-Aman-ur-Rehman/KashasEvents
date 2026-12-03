import Link from "next/link";
import { phoneHref } from "@/lib/contact";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Wordmark } from "@/components/ui/Wordmark";
import { HeaderScrollWatch } from "./HeaderScrollWatch";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

const HEADER_ID = "site-header";

function PhoneLink() {
  const cls =
    "inline-flex size-11 items-center justify-center rounded-btn text-(--fg) transition-colors hover:text-(--accent-text) active:opacity-70";
  if (!phoneHref) {
    // TODO(client): phone number. Shown disabled until confirmed.
    return (
      <span className={`${cls} opacity-45`} title="Phone number to be confirmed">
        <Icon name="phone" />
        <span className="sr-only">Phone number [TBC]</span>
      </span>
    );
  }
  return (
    <a href={phoneHref} className={cls} aria-label="Call Kashas Events">
      <Icon name="phone" />
    </a>
  );
}

/**
 * Fixed site header. Solid parchment with a gold hairline by default; over a
 * page whose <main> has data-hero="dark" it is transparent until the page
 * scrolls (see "Global layout" in globals.css).
 *
 *   < 768px   wordmark · navigation button (calls live in the action bar)
 *   768–1023  wordmark · phone · Enquire · navigation button
 *   ≥ 1024    wordmark · links · phone · Enquire
 */
export function SiteHeader() {
  return (
    <>
      {/* Outside the fixed header, so it scrolls away with the page. */}
      <HeaderScrollWatch headerId={HEADER_ID} />
      <header
        id={HEADER_ID}
        data-tone="parchment"
        className="site-header fixed print:hidden inset-x-0 top-0 z-40 border-b border-(--line) transition-[background-color,border-color,color] duration-(--duration-base) ease-(--ease-saffron)"
      >
        <div className="container-site flex h-(--header-h) items-center">
          <Link href="/" aria-label="Kashas Events, home" className="shrink-0">
            <span className="flex lg:hidden">
              <Wordmark size="sm" />
            </span>
            <span className="hidden lg:flex">
              <Wordmark size="md" />
            </span>
          </Link>

          <nav aria-label="Main" className="ml-auto hidden lg:block">
            <NavLinks />
          </nav>

          <div className="ml-auto flex items-center gap-2 md:gap-3 lg:ml-10">
            <span className="hidden items-center gap-3 md:flex">
              <PhoneLink />
              <Button href="/enquire" size="sm">
                Enquire
              </Button>
            </span>
            <MobileMenu />
          </div>
        </div>
      </header>
    </>
  );
}
