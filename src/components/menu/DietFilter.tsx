"use client";

import type { DietFilter as Filter } from "@/lib/menu-selection";
import { cn } from "@/lib/cn";
import { DietMark } from "@/components/ui/DietMark";

const options: { value: Filter; label: string; short: string }[] = [
  { value: "all", label: "All", short: "All" },
  { value: "veg", label: "Vegetarian", short: "Veg" },
  { value: "non-veg", label: "Non-vegetarian", short: "Non-veg" },
];

/** All / Vegetarian / Non-vegetarian, as pressed buttons with the diet seals. */
export function DietFilter({ value, onChange }: { value: Filter; onChange: (v: Filter) => void }) {
  return (
    <div role="group" aria-label="Show dishes" className="inline-flex flex-wrap gap-2">
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(o.value)}
            className={cn(
              "inline-flex min-h-10 items-center gap-2 rounded-btn border px-3.5 text-small font-medium transition-colors duration-(--duration-quick)",
              on ? "border-(--accent) bg-cream text-(--fg)" : "border-(--line) text-(--fg-muted) hover:text-(--fg)",
            )}
          >
            {o.value !== "all" ? <DietMark diet={o.value} size={18} className="[&>.sr-only]:hidden" /> : null}
            {/* short words on phones so the three sit on one line */}
            <span className="sm:hidden">{o.short}</span>
            <span className="hidden sm:inline">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}
