"use client";

import type { Course } from "@/data/menu";
import { dishPhotos } from "@/lib/dish-photos";
import {
  filterByDiet,
  groupByTier,
  numberWord,
  ruleUsage,
  type DietFilter,
  type Selection,
} from "@/lib/menu-selection";
import { cn } from "@/lib/cn";
import { TbcText } from "@/components/ui/TbcText";
import { DishCapsule, DishLine } from "./Dish";

/** "Choose any 3" with three brass dots that fill as dishes are chosen. */
function RuleMeter({ used, limit }: { used: number; limit: number }) {
  return (
    <p className="inline-flex items-center gap-3 rounded-btn border border-(--line) px-3 py-1.5 text-small font-medium">
      Choose any {limit}
      <span aria-hidden="true" className="flex gap-1.5">
        {Array.from({ length: limit }, (_, i) => (
          <span
            key={i}
            className={cn(
              "size-2.5 rounded-full border border-gold-deep transition-colors duration-(--duration-quick)",
              i < used ? "bg-gold-deep" : "bg-transparent",
            )}
          />
        ))}
      </span>
      <span className="sr-only">
        , {used} of {limit} chosen
      </span>
    </p>
  );
}

const tierNote: Record<string, string> = {
  included: "Part of your standard menu",
  exclusive: "A supplement per guest",
  priced: "Priced per item",
  onRequest: "We'll quote for these",
};

export function CoursePanel({
  course,
  filter,
  selection,
  notice,
  onToggle,
}: {
  course: Course;
  filter: DietFilter;
  selection: Selection;
  notice: string | null;
  onToggle: (id: string) => void;
}) {
  const usage = ruleUsage(course, selection);
  const full = usage ? usage.used >= usage.limit : false;
  const isMuted = (tier: string) => full && tier === course.rule?.appliesTo;

  const visible = filterByDiet(course.items, filter);
  const pictured = visible.filter((i) => dishPhotos[i.id]);
  const lines = visible.filter((i) => !dishPhotos[i.id]);
  const groups = groupByTier(lines);

  return (
    <div>
      <header className="max-w-2xl">
        <h2 className="text-h2">{course.title}</h2>
        {course.intro ? <p className="mt-3 text-(--fg-muted)">{course.intro}</p> : null}
        {usage || course.offer ? (
          <div className="mt-5 flex flex-wrap items-center gap-3">
            {usage ? <RuleMeter used={usage.used} limit={usage.limit} /> : null}
            {course.offer ? (
              <p className="inline-flex flex-wrap items-center gap-x-2 rounded-btn bg-ink px-3 py-1.5 text-small text-parchment">
                <span className="text-saffron" aria-hidden="true">
                  ✦
                </span>
                {course.offer} <TbcText note="Whether the £5 offer is per guest" className="text-saffron" />
              </p>
            ) : null}
          </div>
        ) : null}
      </header>

      {/* The friendly limit note. The live region reads it out; this is the visible copy. */}
      {notice ? (
        <p className="mt-5 max-w-2xl rounded-img border border-(--accent) bg-cream px-4 py-3 text-small">
          {notice}
          {full && usage ? (
            <span className="text-(--fg-muted)">
              {" "}
              Tap a chosen {course.title.toLowerCase().replace(/s$/, "")} to remove it.
            </span>
          ) : null}
        </p>
      ) : null}

      {visible.length === 0 ? (
        <p className="mt-10 text-(--fg-muted)">
          No {filter === "veg" ? "vegetarian" : "non-vegetarian"} dishes in this course. Choose All to see everything.
        </p>
      ) : null}

      {pictured.length ? (
        <ul className="scrollbar-none -mx-(--spacing-gutter) mt-8 flex snap-x gap-4 overflow-x-auto px-(--spacing-gutter) pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 xl:grid-cols-4">
          {pictured.map((item) => (
            <li key={item.id} className="w-[12.5rem] shrink-0 snap-start sm:w-auto">
              <DishCapsule
                item={item}
                photo={dishPhotos[item.id]}
                selected={selection.includes(item.id)}
                muted={isMuted(item.tier)}
                onToggle={() => onToggle(item.id)}
              />
            </li>
          ))}
        </ul>
      ) : null}

      {groups.map((g) => (
        <section key={g.tier} aria-label={g.label} className="mt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-(--line) pb-2">
            <h3 className="text-[1.25rem] font-semibold">{g.label}</h3>
            <p className="text-small text-(--fg-muted)">{tierNote[g.tier]}</p>
          </div>
          <ul className="mt-3 grid gap-1 md:grid-cols-2 md:gap-x-4">
            {g.items.map((item) => (
              <li key={item.id}>
                <DishLine
                  item={item}
                  selected={selection.includes(item.id)}
                  muted={isMuted(item.tier)}
                  onToggle={() => onToggle(item.id)}
                />
              </li>
            ))}
          </ul>
        </section>
      ))}

      {usage && !notice ? (
        <p className="sr-only">
          Choose any {numberWord(usage.limit)} standard {course.title.toLowerCase()}.
        </p>
      ) : null}
    </div>
  );
}
