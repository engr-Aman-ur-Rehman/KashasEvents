"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { photos, type Photo } from "@/lib/images";
import { cn } from "@/lib/cn";
import { TbcText } from "@/components/ui/TbcText";

interface Occasion {
  id: string;
  name: string;
  /** docs/CONTENT.md §5, Occasions. null → not confirmed yet. */
  detail: string | null;
  photo: Photo;
}

const occasions: Occasion[] = [
  {
    id: "weddings",
    name: "Weddings",
    detail: "Nikkah, Mehndi, Barat, Walima, Hindu, Sikh and multicultural receptions.",
    photo: photos.lambLegPilauA,
  },
  {
    id: "cultural-nights",
    name: "Cultural nights",
    detail: "Mehndi, Dholki, Jago and Sangeet: chaat stations, live tawa and late-night chai.",
    photo: photos.buffetSaladsChaat,
  },
  {
    id: "private",
    name: "Private celebrations",
    detail: "Engagements, Aqiqah, birthdays, anniversaries and baby showers.",
    photo: photos.canapeSamosaTray,
  },
  {
    id: "corporate",
    name: "Corporate",
    detail: "Office lunches, Eid and Diwali staff parties, gala dinners and award evenings.",
    photo: photos.startersPlatters,
  },
  {
    id: "community",
    name: "Community gatherings",
    detail: null, // TODO(client): confirm the list of community & religious gatherings
    photo: photos.russianSalad,
  },
];

/**
 * Occasions as tabs: hover (pointer) or tap/arrow keys (everyone) picks an
 * occasion, and the photograph beside it changes. Photos are stacked and
 * cross-fade; the description opens under the chosen name.
 */
export function Occasions() {
  const [active, setActive] = useState(0);
  const base = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = occasions.length;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? (i + 1) % n
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? (i - 1 + n) % n
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? n - 1
              : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section data-tone="ink" aria-labelledby={`${base}-title`} className="relative isolate py-section">
      <div className="container-site grid gap-y-10 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:items-center md:gap-x-14 lg:gap-x-24">
        {/* Photograph: above the list on phones, beside it from 768px */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-img md:order-2 md:aspect-[4/5]">
          {occasions.map((o, i) => (
            <Image
              key={o.id}
              src={o.photo.src}
              alt={i === active ? o.photo.alt : ""}
              aria-hidden={i === active ? undefined : true}
              fill
              sizes="(min-width: 768px) 44vw, 100vw"
              className={cn(
                "object-cover transition-opacity duration-(--duration-base) ease-(--ease-saffron)",
                i === active ? "opacity-100" : "opacity-0",
              )}
              style={{ objectPosition: o.photo.position }}
            />
          ))}
          <span aria-hidden="true" className="absolute inset-3 rounded-[2px] border border-gold/60" />
        </div>

        <div className="md:order-1">
          <h2 id={`${base}-title`} className="text-h2">
            Whatever you&rsquo;re <em className="text-saffron">celebrating</em>.
          </h2>

          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label="Occasions"
            className="mt-8 border-b border-(--line)"
          >
            {occasions.map((o, i) => {
              const on = i === active;
              return (
                <div key={o.id} className="border-t border-(--line)">
                  <button
                    ref={(el) => {
                      tabs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`${base}-tab-${o.id}`}
                    aria-selected={on}
                    aria-controls={`${base}-panel-${o.id}`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onKeyDown={(e) => onKey(e, i)}
                    className={cn(
                      "group flex w-full items-center gap-4 py-4 text-left font-display text-[clamp(1.625rem,1.3rem+1.5vw,2.75rem)] leading-tight font-bold transition-colors duration-(--duration-quick)",
                      on ? "text-saffron" : "text-(--fg-muted) hover:text-(--fg)",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "size-2.5 shrink-0 rotate-45 bg-gold transition-[opacity,transform] duration-(--duration-quick)",
                        on ? "scale-100 opacity-100" : "scale-50 opacity-0",
                      )}
                    />
                    {o.name}
                  </button>
                  <div
                    role="tabpanel"
                    id={`${base}-panel-${o.id}`}
                    aria-labelledby={`${base}-tab-${o.id}`}
                    hidden={!on}
                    className="pb-6 pl-6.5"
                  >
                    <p className="max-w-md text-(--fg-muted)">
                      {o.detail ?? <TbcText note="Community and religious gatherings you cater for" />}
                    </p>
                    <Link
                      href={`/occasions#${o.id}`}
                      className="link-gold mt-3 inline-flex min-h-10 items-center text-small text-(--accent-text)"
                    >
                      Read more<span className="sr-only"> about {o.name.toLowerCase()}</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
