import { toJsonLd } from "@/lib/jsonld";

/** Structured data for search engines. Server-rendered; never interactive. */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(data) }} />;
}
