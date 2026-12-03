import type { Metadata } from "next";
import { faqGraph } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Suspense } from "react";
import { site } from "@/data/site";
import { ContactList } from "@/components/layout/ContactList";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { FaqAccordion } from "@/components/enquiry/FaqAccordion";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: "Enquire",
    description:
      "Tell us about your wedding, mehndi or event: the date, guest numbers, venue and the food you love. We'll arrange a tasting and send you a tailored quote.",
    path: "/enquire",
  });
}

function Aside({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section aria-label={title} className="border-t border-(--line) pt-6">
      <h2 className="text-[1.375rem] leading-tight font-semibold">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default function EnquirePage() {
  return (
    <main id="main" tabIndex={-1} data-page="enquire" className="overflow-x-clip">
      <JsonLd data={faqGraph()} />
      <Section tone="parchment" padded={false} className="pt-10 pb-8 md:pt-16 md:pb-12">
        <div className="container-site">
          <h1 className="max-w-3xl text-h1">
            Tell us about your <em className="text-(--accent-text)">celebration</em>.
          </h1>
          <p className="mt-4 max-w-xl text-(--fg-muted) md:text-lede">
            Four short steps. Then we&rsquo;ll be in touch to plan a tasting and send a tailored quote.
          </p>
        </div>
      </Section>

      <Section tone="parchment" padded={false} className="pb-section">
        <div className="container-site grid gap-x-12 gap-y-14 lg:grid-cols-[minmax(0,1fr)_21rem] xl:gap-x-16">
          <div className="min-w-0 rounded-card border border-(--line) bg-cream px-5 py-8 sm:px-9 sm:py-10">
            {/* useSearchParams inside: the form reads ?occasion=, ?dishes= and ?step= */}
            <Suspense fallback={<p className="text-(--fg-muted)">Loading the form…</p>}>
              <EnquiryForm />
            </Suspense>
          </div>

          <aside aria-label="Other ways to reach us" className="space-y-10">
            <Aside title="Talk to us directly">
              <ContactList />
            </Aside>
            <Aside title="Our kitchens & offices">
              <ul className="space-y-5">
                {site.offices.map((o) => (
                  <li key={o.id}>
                    <p className="font-display text-[1.125rem] font-semibold">{o.town}</p>
                    <address className="text-small text-(--fg-muted) not-italic">
                      {o.street}, {o.town} <span className="whitespace-nowrap">{o.postcode}</span>
                    </address>
                    <a
                      href={o.mapsUrl}
                      className="link-gold mt-1 inline-flex min-h-10 items-center gap-1.5 text-small text-(--accent-text)"
                    >
                      <Icon name="pin" width={16} height={16} />
                      Open in Google Maps
                    </a>
                  </li>
                ))}
              </ul>
            </Aside>
            <Aside title="Questions families ask">
              <FaqAccordion />
            </Aside>
          </aside>
        </div>
      </Section>
    </main>
  );
}
