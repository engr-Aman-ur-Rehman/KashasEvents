import { site } from "@/data/site";
import { HygieneSeal } from "@/components/ui/HygieneSeal";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { TbcText } from "@/components/ui/TbcText";

/**
 * Trust: the hygiene rating as our own seal, halal only once the client has
 * confirmed the wording (site.halal), and the family of venues as name
 * plates divided by gold rules.
 */
export function Trust() {
  return (
    <Section tone="parchment" aria-labelledby="trust-title">
      <div className="container-site">
        {/* Hygiene */}
        <div className="grid items-center gap-8 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-12 lg:grid-cols-[14rem_minmax(0,1fr)]">
          <div className="w-40 sm:w-full">
            <HygieneSeal />
          </div>
          <div>
            <h2 id="trust-title" className="text-h2">
              Five out of five for food <em className="text-(--accent-text)">hygiene</em>.
            </h2>
            <p className="mt-4 max-w-xl text-(--fg-muted)">
              Our Romford kitchen holds the top Food Hygiene Rating, {site.hygiene.rating} ({site.hygiene.label}), from{" "}
              {site.hygiene.authority}.{" "}
              <TbcText note="Hygiene rating wording, and whether Croydon has its own rating" />
            </p>
            {site.halal ? <p className="mt-3 max-w-xl text-(--fg-muted)">{site.halal}</p> : null}
          </div>
        </div>

        {/* Family of venues */}
        <div className="mt-20 md:mt-28">
          <div className="max-w-2xl">
            <h2 className="text-h2">From the family behind Kashas Royal and Imperial House.</h2>
            <p className="mt-4 text-(--fg-muted)">
              Three venues of our own in Romford and Croydon, where our team hosts weddings for hundreds of guests.
            </p>
          </div>
          <ul className="mt-10 grid border-y border-(--line) md:grid-cols-3 md:divide-x md:divide-(--line)">
            {site.family.map((v) => (
              <li
                key={v.name}
                className="flex flex-col border-t border-(--line) py-8 first:border-t-0 md:border-t-0 md:px-8 md:py-10 md:first:pl-0 md:last:pr-0"
              >
                <p className="eyebrow">{v.area}</p>
                <h3 className="mt-3 text-[clamp(1.625rem,1.35rem+0.9vw,2.125rem)] leading-tight">{v.name}</h3>
                <p className="mt-2 text-(--fg-muted)">{v.capacity}</p>
                {"reviews" in v ? (
                  <p className="mt-3 text-small text-(--fg-muted)">
                    {v.name}: {v.reviews}
                  </p>
                ) : null}
                <a
                  href={v.url}
                  className="link-gold mt-auto inline-flex min-h-11 items-center gap-1.5 self-start pt-5 text-small text-(--accent-text)"
                >
                  Visit {new URL(v.url).hostname.replace(/^www\./, "")}
                  <Icon name="external" width={15} height={15} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
