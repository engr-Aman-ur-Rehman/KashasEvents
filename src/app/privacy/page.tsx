import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { Section } from "@/components/ui/Section";
import { TbcText } from "@/components/ui/TbcText";

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: "Privacy notice",
    description:
      "How Kashas Events uses the details you send us, who helps us, how long we keep them, and your rights.",
    path: "/privacy",
  });
}

/**
 * A standard UK GDPR privacy notice, written around what this site actually
 * does. Company details, retention and transfer safeguards are the client's
 * to confirm; they show as [TBC].
 * TODO(client): company details, retention, ICO registration; have this
 * notice reviewed before launch.
 */
function Part({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-(--line) pt-8">
      <h2 id={id} className="text-[1.75rem] leading-tight font-semibold">
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-(--fg-muted) [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-(--fg)">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPage() {
  const email = site.contact.email;
  return (
    <main id="main" tabIndex={-1}>
      <Section tone="parchment" padded={false} className="pt-12 pb-section md:pt-20">
        <div className="container-site">
          <div className="mx-auto max-w-(--container-prose)">
            <h1 className="text-h1">Privacy notice</h1>
            <p className="mt-4 text-small text-(--fg-muted)">Last updated December 2026</p>

            <div className="mt-8 rounded-card border border-(--line) bg-cream p-6">
              <p className="font-semibold">In short</p>
              <ul className="mt-3 space-y-2 text-small text-(--fg-muted) [&_li]:ml-5 [&_li]:list-disc">
                <li>We only collect what you send us in an enquiry, to reply and plan your catering.</li>
                <li>Your menu shortlist stays on your own device until you choose to send it.</li>
                <li>We don&rsquo;t use advertising or analytics cookies, and we never sell your details.</li>
                <li>
                  You can ask to see, correct or delete your details at any time: email{" "}
                  <a href={`mailto:${email}`} className="link-gold text-(--fg)">
                    {email}
                  </a>
                  .
                </li>
              </ul>
            </div>

            <div className="mt-12 space-y-10">
              <Part id="who" title="Who we are">
                <p>
                  Kashas Events is the outdoor and event catering business of the family behind Kashas Royal, Imperial
                  House Banqueting and Kashas Suite Croydon. We are the controller of the personal data described here.
                </p>
                <ul className="space-y-1">
                  <li>
                    Registered company name and number: <TbcText note="Legal company name and Companies House number" />
                  </li>
                  <li>
                    Registered office: <TbcText note="Registered office address" />
                  </li>
                  <li>
                    ICO registration number: <TbcText note="ICO data protection fee registration number" />
                  </li>
                  <li>
                    Kitchens and offices: {site.offices.map((o) => `${o.street}, ${o.town} ${o.postcode}`).join("; ")}
                  </li>
                  <li>
                    Contact:{" "}
                    <a href={`mailto:${email}`} className="link-gold text-(--fg)">
                      {email}
                    </a>
                    , {site.contact.phone}
                  </li>
                </ul>
              </Part>

              <Part id="collect" title="What we collect, and why">
                <p>
                  <strong>When you send an enquiry</strong> we receive the occasion, date, guest numbers, venue or
                  postcode, the service and dishes you&rsquo;re interested in, your name, phone number, email address,
                  how you&rsquo;d like us to reply, and anything you write to us. We use this to reply, arrange a
                  tasting and prepare a quote. Our lawful basis is taking steps at your request before entering a
                  contract, and our legitimate interest in answering enquiries.
                </p>
                <p>
                  <strong>Dietary needs and allergies</strong> can be health information. We only use what you choose to
                  tell us, and only to plan food that is safe for your guests. Our basis for this is your explicit
                  consent, which you can withdraw at any time.
                </p>
                <p>
                  <strong>If you call, WhatsApp or email us</strong>, we keep what you send so we can reply and plan
                  your event. Messages sent through WhatsApp are also covered by WhatsApp&rsquo;s own privacy policy.
                </p>
                <p>
                  <strong>Your menu shortlist</strong> from the menu builder is saved only in your browser (local
                  storage) on your device, so it&rsquo;s still there when you come back. It isn&rsquo;t sent to us
                  unless you include it in an enquiry, and you can remove it with &ldquo;Clear&rdquo; in the menu
                  builder.
                </p>
                <p>
                  <strong>When you visit the site</strong>, our hosting provider keeps standard server logs (such as IP
                  address, browser type and the pages requested) to keep the site secure and working.
                </p>
              </Part>

              <Part id="cookies" title="Cookies and similar technologies">
                <p>
                  We don&rsquo;t use advertising or analytics cookies. The only thing the site stores on your device is
                  your menu shortlist (above), which is needed for the menu builder you choose to use.
                </p>
              </Part>

              <Part id="share" title="Who helps us">
                <p>We never sell your details. We share them only with services that help us run the site and reply:</p>
                <ul className="space-y-1">
                  <li>Resend, which delivers the enquiry emails to us and your confirmation copy to you.</li>
                  <li>Vercel, which hosts this website.</li>
                </ul>
                <p>
                  These providers may process data outside the UK. Where they do, we rely on safeguards recognised under
                  UK law:{" "}
                  <TbcText note="The transfer safeguards in place with Resend and Vercel (e.g. UK IDTA or UK Addendum)" />
                </p>
              </Part>

              <Part id="keep" title="How long we keep it">
                <p>
                  We keep enquiries for as long as we need them to plan and deliver your event, and to meet our legal
                  and accounting obligations:{" "}
                  <TbcText note="Retention period for enquiries that do and don't become bookings" />
                </p>
              </Part>

              <Part id="rights" title="Your rights">
                <p>Under UK data protection law you can ask us to:</p>
                <ul className="space-y-1">
                  <li>give you a copy of the personal data we hold about you</li>
                  <li>correct anything that is wrong or incomplete</li>
                  <li>delete your data, or restrict how we use it</li>
                  <li>stop using it for our legitimate interests</li>
                  <li>send it to you or another organisation in a portable format</li>
                  <li>withdraw your consent, where we rely on it</li>
                </ul>
                <p>
                  To ask, email{" "}
                  <a href={`mailto:${email}`} className="link-gold text-(--fg)">
                    {email}
                  </a>
                  . We&rsquo;ll reply within one month. If you&rsquo;re unhappy with how we&rsquo;ve handled your data,
                  you can complain to the Information Commissioner&rsquo;s Office at{" "}
                  <a href="https://ico.org.uk/make-a-complaint/" className="link-gold text-(--fg)">
                    ico.org.uk
                  </a>{" "}
                  or on 0303 123 1113.
                </p>
              </Part>

              <Part id="changes" title="Changes to this notice">
                <p>If we change how we use your details, we&rsquo;ll update this page and the date at the top.</p>
              </Part>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
