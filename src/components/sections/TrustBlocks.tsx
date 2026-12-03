import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { HygieneSeal } from "@/components/ui/HygieneSeal";
import { Icon } from "@/components/ui/Icon";
import { TbcText } from "@/components/ui/TbcText";
import { Wordmark } from "@/components/ui/Wordmark";

/** The hygiene rating as our own seal, plus halal once the client has confirmed the wording (site.halal). */
export function HygieneBlock({ headingId, as: H = "h2" }: { headingId?: string; as?: "h2" | "h3" }) {
  return (
    <div className="grid items-center gap-8 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-12 lg:grid-cols-[14rem_minmax(0,1fr)]">
      <div className="w-40 sm:w-full">
        <HygieneSeal />
      </div>
      <div>
        <H id={headingId} className="text-h2">
          Five out of five for food <em className="text-(--accent-text)">hygiene</em>.
        </H>
        <p className="mt-4 max-w-xl text-(--fg-muted)">
          Our Romford kitchen holds the top Food Hygiene Rating, {site.hygiene.rating} ({site.hygiene.label}), from{" "}
          {site.hygiene.authority}. <TbcText note="Hygiene rating wording, and whether Croydon has its own rating" />
        </p>
        {site.halal ? <p className="mt-3 max-w-xl text-(--fg-muted)">{site.halal}</p> : null}
      </div>
    </div>
  );
}

/**
 * The three venues as name plates divided by gold rules. `tree` (About page)
 * hangs them from a "Kashas Events" root with gold lines, like a family tree.
 */
export function FamilyOfVenues({ tree = false, headingId }: { tree?: boolean; headingId?: string }) {
  return (
    <div>
      <div className={cn("max-w-2xl", tree && "md:mx-auto md:text-center")}>
        <h2 id={headingId} className="text-h2">
          From the family behind Kashas Royal and Imperial House.
        </h2>
        <p className="mt-4 text-(--fg-muted)">
          Three venues of our own in Romford and Croydon, where our team hosts weddings for hundreds of guests.
        </p>
      </div>

      {tree ? (
        <div aria-hidden="true" className="mt-12 flex flex-col items-start md:items-center">
          <span className="rounded-card border border-(--accent) bg-(--surface) px-6 py-4">
            <Wordmark size="sm" />
          </span>
          {/* trunk */}
          <span className="ml-8 h-10 w-px bg-(--accent) md:ml-0" />
          {/* branch across the three plates, with a drop to each (desktop) */}
          <span className="relative hidden h-10 w-full md:block">
            <span className="absolute top-0 right-[16.66%] left-[16.66%] h-px bg-(--accent)" />
            {["16.66%", "50%", "83.33%"].map((l) => (
              <span key={l} className="absolute top-0 h-full w-px -translate-x-1/2 bg-(--accent)" style={{ left: l }} />
            ))}
          </span>
        </div>
      ) : null}

      <ul
        className={cn(
          "grid md:grid-cols-3",
          tree
            ? "ml-8 border-l border-(--accent) md:ml-0 md:gap-6 md:border-l-0"
            : "mt-10 border-y border-(--line) md:divide-x md:divide-(--line)",
        )}
      >
        {site.family.map((v) => (
          <li
            key={v.name}
            className={cn(
              "flex flex-col",
              tree
                ? "py-6 pl-7 md:rounded-card md:border md:border-(--line) md:bg-(--surface) md:p-8 md:text-center"
                : "border-t border-(--line) py-8 first:border-t-0 md:border-t-0 md:px-8 md:py-10 md:first:pl-0 md:last:pr-0",
            )}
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
              className={cn(
                "link-gold mt-auto inline-flex min-h-11 items-center gap-1.5 pt-5 text-small text-(--accent-text)",
                tree ? "self-start md:self-center" : "self-start",
              )}
            >
              Visit {new URL(v.url).hostname.replace(/^www\./, "")}
              <Icon name="external" width={15} height={15} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
