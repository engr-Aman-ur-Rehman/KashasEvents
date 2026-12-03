import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { DoilyThali } from "@/components/ui/PlateFrame";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

const elsewhere = [
  { href: "/live-stations", label: "Live stations" },
  { href: "/occasions", label: "Occasions" },
  { href: "/about", label: "About us" },
  { href: "/enquire", label: "Enquire" },
];

/** 404: an empty thali on its doily, "404" engraved in the centre like a hallmark. */
export default function NotFound() {
  return (
    <main id="main" tabIndex={-1}>
      <Section tone="parchment" padded={false} className="pt-page pb-section">
        <div className="container-site flex flex-col items-center text-center">
          <div className="w-[15rem] sm:w-[19rem]" aria-hidden="true">
            <DoilyThali>
              <div className="grain absolute inset-0 flex flex-col items-center justify-center bg-cream">
                <span className="font-display text-[clamp(2.5rem,2rem+2vw,3.5rem)] leading-none font-semibold tracking-[0.04em] text-gold-deep">
                  404
                </span>
                <span className="mt-2 h-px w-8 bg-gold" />
              </div>
            </DoilyThali>
          </div>
          <h1 className="mt-10 max-w-2xl text-h1">
            This <em className="text-(--accent-text)">dish</em> isn&rsquo;t on the menu.
          </h1>
          <p className="mt-5 max-w-md text-lede text-(--fg-muted)">
            We couldn&rsquo;t find that page. It may have moved, or the link may have a typo.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Button href="/menu">See the menu</Button>
            <Button href="/" variant="secondary">
              Go to the home page
            </Button>
          </div>
          <nav aria-label="Elsewhere on the site" className="mt-12 border-t border-(--line) pt-6">
            <ul className="flex flex-wrap justify-center gap-x-7 gap-y-2 text-small">
              {elsewhere.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-gold inline-flex min-h-10 items-center">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Section>
    </main>
  );
}
