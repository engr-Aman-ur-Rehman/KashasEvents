import { faqs } from "@/data/faqs";
import { site } from "@/data/site";

/**
 * schema.org structured data (docs/CONTENT.md §6). Facts only from site.ts.
 * schema.org has no "CateringService", so each kitchen is a FoodEstablishment
 * (a LocalBusiness) under the Kashas Events Organization.
 */
const ORG_ID = `${site.url}/#organization`;
const intlPhone = `+44${site.contact.phone.replace(/\s/g, "").slice(1)}`;
const areaServed = [
  ...site.areaServed.map((name) => ({ "@type": "AdministrativeArea", name })),
  ...site.homeArea.map((name) => ({ "@type": "AdministrativeArea", name })),
];
const cuisine = ["South Asian", "Pakistani", "North Indian", "Punjabi", "Mughlai"];

export function organisationGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: site.name,
        url: site.url,
        logo: `${site.url}/icon-512.png`,
        image: `${site.url}/og/kashas-events.jpg`,
        description: site.description,
        slogan: site.tagline,
        telephone: intlPhone,
        email: site.contact.email,
        areaServed,
        // Sister venues run by the same family (docs/CONTENT.md §6)
        sameAs: [...new Set(site.family.map((v) => new URL(v.url).origin))],
      },
      ...site.offices.map((o) => ({
        "@type": "FoodEstablishment",
        "@id": `${site.url}/#${o.id}`,
        name: `${site.name}, ${o.town}`,
        description: `${o.label}. Outdoor and event catering: South Asian menus, live stations and waiter service.`,
        parentOrganization: { "@id": ORG_ID },
        url: site.url,
        image: `${site.url}/og/kashas-events.jpg`,
        telephone: intlPhone,
        email: site.contact.email,
        servesCuisine: cuisine,
        areaServed,
        hasMap: o.mapsUrl,
        address: {
          "@type": "PostalAddress",
          streetAddress: o.street,
          addressLocality: o.town,
          postalCode: o.postcode,
          addressCountry: "GB",
        },
      })),
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: "en-GB",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

/** FAQPage from the FAQs that have a confirmed answer (the [TBC] parts are left out). */
export function faqGraph() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs
      .filter((f) => f.answer)
      .map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
  };
}

/** JSON for a <script>, with "<" escaped so text can never close the tag. */
export const toJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
