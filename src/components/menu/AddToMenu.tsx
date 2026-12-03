"use client";

import Link from "next/link";
import type { MenuItem } from "@/data/menu";
import { cn } from "@/lib/cn";
import { DishLine, Tick } from "./Dish";
import { useMenuSelection } from "./useMenuSelection";

/** The live region for one island of add buttons. */
function Announcer({ text }: { text: string }) {
  return (
    <span role="status" aria-live="polite" className="sr-only">
      {text}
    </span>
  );
}

/**
 * "Add to my menu" for one dish, on the same saved shortlist as /menu.
 * Once added, a link to the menu shows the running count.
 */
export function AddToMenuButton({
  item,
  size = "md",
  className,
}: {
  item: MenuItem;
  /** "sm" for the compact station rows. */
  size?: "md" | "sm";
  className?: string;
}) {
  const { selection, toggle, announcement } = useMenuSelection();
  const on = selection.includes(item.id);
  return (
    <div className={cn("flex flex-wrap items-center gap-x-5 gap-y-3", className)}>
      <button
        type="button"
        aria-pressed={on}
        onClick={() => toggle(item.id)}
        className={cn(
          "inline-flex items-center gap-2.5 rounded-btn font-semibold tracking-[0.12em] uppercase transition-colors duration-(--duration-quick) active:opacity-80",
          size === "sm" ? "min-h-10 px-3.5 text-[0.75rem]" : "min-h-12 px-5 text-[0.8125rem]",
          on
            ? "bg-gold-deep text-parchment"
            : "border border-(--accent) text-(--fg) hover:bg-[color-mix(in_oklab,var(--accent)_14%,transparent)]",
        )}
      >
        <Tick on={on} />
        <span className="sr-only">{item.name}: </span>
        Add to my menu
      </button>
      {on ? (
        <Link href="/menu" className="link-gold text-small text-(--fg)">
          View your menu ({selection.length})
        </Link>
      ) : null}
      <Announcer text={announcement} />
    </div>
  );
}

/** A short list of dishes as menu-line toggles, with a link to the full builder. */
export function MenuIdeas({ items }: { items: MenuItem[] }) {
  const { selection, toggle, announcement, notice } = useMenuSelection();
  return (
    <div>
      <ul className="grid gap-1 sm:grid-cols-2 sm:gap-x-3">
        {items.map((item) => (
          <li key={item.id}>
            <DishLine item={item} selected={selection.includes(item.id)} onToggle={() => toggle(item.id)} />
          </li>
        ))}
      </ul>
      {notice ? <p className="mt-3 text-small text-(--fg-muted)">{notice.message}</p> : null}
      <p className="mt-4 text-small text-(--fg-muted)">
        {selection.length ? (
          <>
            {selection.length} {selection.length === 1 ? "dish" : "dishes"} on your menu.{" "}
          </>
        ) : null}
        <Link href="/menu" className="link-gold text-(--fg)">
          See the full menu
        </Link>
      </p>
      <Announcer text={announcement} />
    </div>
  );
}
