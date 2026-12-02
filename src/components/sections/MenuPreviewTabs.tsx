"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { formatPrice, type MenuItem } from "@/data/menu";
import type { Photo } from "@/lib/images";
import { cn } from "@/lib/cn";
import { DietMark } from "@/components/ui/DietMark";
import { CapsuleCard, Plate } from "@/components/ui/PlateFrame";
import { SpecialBadge } from "@/components/ui/SpecialBadge";

export interface PreviewCourse {
  id: string;
  title: string;
  intro: string | null;
  dishes: { item: MenuItem; photo: Photo | null }[];
}

const price = (item: MenuItem) => formatPrice(item) || "Included";

function Shot({ photo, sizes }: { photo: Photo; sizes: string }) {
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      className="object-cover"
      style={{ objectPosition: photo.position }}
    />
  );
}

/**
 * Course tabs over a printed-menu panel. From 1024px, photographed dishes
 * are capsule cards and the rest menu lines; on smaller screens every dish
 * is a line, photographed ones with a small plate.
 */
export function MenuPreviewTabs({ courses }: { courses: PreviewCourse[] }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = courses.length;
    const next =
      e.key === "ArrowRight"
        ? (i + 1) % n
        : e.key === "ArrowLeft"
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
    <div className="rounded-card border border-(--line) bg-(--surface) px-5 pt-3 pb-7 shadow-[0_24px_48px_-36px_rgb(26_24_19/0.45)] sm:px-8 sm:pb-9">
      <div role="tablist" aria-label="Courses" className="flex gap-6 border-b border-(--line) sm:gap-9">
        {courses.map((c, i) => (
          <button
            key={c.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${base}-tab-${c.id}`}
            aria-selected={i === active}
            aria-controls={`${base}-panel-${c.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={cn(
              "-mb-px min-h-12 border-b-2 pt-3 pb-2 font-display text-[1.25rem] font-semibold transition-colors duration-(--duration-quick) sm:text-[1.375rem]",
              i === active ? "border-(--accent) text-(--fg)" : "border-transparent text-(--fg-muted) hover:text-(--fg)",
            )}
          >
            {c.title}
          </button>
        ))}
      </div>

      {courses.map((c, i) => {
        const pictured = c.dishes.filter((d) => d.photo);
        return (
          <div
            key={c.id}
            role="tabpanel"
            id={`${base}-panel-${c.id}`}
            aria-labelledby={`${base}-tab-${c.id}`}
            hidden={i !== active}
            className="pt-6"
          >
            {c.intro ? <p className="text-small text-(--fg-muted) italic">{c.intro}</p> : null}

            {pictured.length ? (
              <ul
                className={cn(
                  "mt-6 hidden gap-6 lg:grid",
                  pictured.length === 3 ? "grid-cols-3" : "grid-cols-3 pr-[33%]",
                )}
              >
                {pictured.map(({ item, photo }) => (
                  <li key={item.id}>
                    <CapsuleCard
                      title={item.name}
                      diet={item.diet}
                      meta={price(item)}
                      badge={item.signature ? <SpecialBadge /> : undefined}
                      className="[&_.text-h3]:text-[1.25rem]"
                    >
                      <Shot photo={photo!} sizes="180px" />
                    </CapsuleCard>
                  </li>
                ))}
              </ul>
            ) : null}

            <ul className="mt-4 divide-y divide-(--line)">
              {c.dishes.map(({ item, photo }) => (
                <li key={item.id} className={cn("flex items-center gap-3.5 py-3", photo && "lg:hidden")}>
                  {photo ? (
                    <span className="w-12 shrink-0">
                      <Plate beaded={false} className="p-[7%]">
                        <Shot photo={photo} sizes="48px" />
                      </Plate>
                    </span>
                  ) : null}
                  <DietMark diet={item.diet} size={18} />
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      {item.name}
                      {item.signature ? (
                        <span className="hidden sm:inline-flex">
                          <SpecialBadge />
                        </span>
                      ) : null}
                    </span>
                    {/* Phones: price and badge sit under the name so long names keep their width */}
                    <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 sm:hidden">
                      <span className="text-small font-medium text-(--accent-text)">{price(item)}</span>
                      {item.signature ? <SpecialBadge /> : null}
                    </span>
                  </span>
                  <span className="hidden shrink-0 text-small font-medium text-(--accent-text) sm:inline">
                    {price(item)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
