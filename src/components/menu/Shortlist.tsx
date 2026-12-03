"use client";

import { useState } from "react";
import { menu } from "@/data/menu";
import { site } from "@/data/site";
import {
  formatPounds,
  groupByCourse,
  hasTier,
  supplementPerGuest,
  toShareText,
  type Selection,
} from "@/lib/menu-selection";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { DietMark } from "@/components/ui/DietMark";
import { Icon } from "@/components/ui/Icon";

/** The count beside "Your menu". `pulse` changes on every add, which replays the soft plate pulse. */
export function MenuCount({ count, pulse, className }: { count: number; pulse: number; className?: string }) {
  return (
    <span
      key={pulse}
      className={cn(
        "inline-flex min-w-7 items-center justify-center rounded-full bg-gold px-2 font-sans text-small leading-7 font-semibold text-ink",
        pulse > 0 && "animate-plate",
        className,
      )}
    >
      {count}
      <span className="sr-only"> {count === 1 ? "dish" : "dishes"}</span>
    </span>
  );
}

/** Indicative notes under the list. Never a package total (docs/CONTENT.md §3). */
export function Indicative({ selection, className }: { selection: Selection; className?: string }) {
  const supplement = supplementPerGuest(menu, selection);
  const notes = [
    supplement > 0 ? `+${formatPounds(supplement)} per guest in exclusive selections` : null,
    hasTier(menu, selection, "priced") ? "Canapés and premium drinks are priced individually" : null,
    hasTier(menu, selection, "onRequest") ? "Live stations and sajji: price on request" : null,
  ].filter(Boolean);
  if (!notes.length) return null;
  return (
    <ul className={cn("space-y-1 text-small", className)}>
      {notes.map((n, i) => (
        <li key={n} className={i === 0 && supplement > 0 ? "font-semibold text-(--accent-text)" : "text-(--fg-muted)"}>
          {n}
        </li>
      ))}
    </ul>
  );
}

/**
 * "Your menu": the shortlist grouped by course, the indicative supplements,
 * and the four actions. Used in the desktop side panel and the mobile drawer.
 */
export function Shortlist({
  selection,
  pulse,
  onRemove,
  onClear,
  headingId,
  showHeading = true,
}: {
  selection: Selection;
  pulse: number;
  onRemove: (id: string) => void;
  onClear: () => void;
  headingId?: string;
  showHeading?: boolean;
}) {
  const [confirming, setConfirming] = useState(false);
  const groups = groupByCourse(menu, selection);
  const empty = selection.length === 0;
  const share = `https://wa.me/?text=${encodeURIComponent(toShareText(menu, selection, `${site.url}/menu`))}`;

  return (
    <div>
      {showHeading ? (
        <div className="flex items-center justify-between gap-4">
          <h2 id={headingId} className="text-[1.625rem] leading-tight font-bold">
            Your menu
          </h2>
          <MenuCount count={selection.length} pulse={pulse} />
        </div>
      ) : null}

      {empty ? (
        <p className="mt-4 text-small text-(--fg-muted)">
          Tap a dish to add it. Your choices stay on this device until you send them to us.
        </p>
      ) : (
        <div className="mt-5 space-y-5">
          {groups.map(({ course, items }) => (
            <section key={course.id} aria-label={course.title}>
              <h3 className="eyebrow">{course.title}</h3>
              <ul className="mt-2 space-y-0.5">
                {items.map((item) => (
                  <li key={item.id} className="group flex items-center gap-2.5">
                    <DietMark diet={item.diet} size={16} />
                    <span className="min-w-0 flex-1 text-small leading-snug">{item.name}</span>
                    <button
                      type="button"
                      onClick={() => onRemove(item.id)}
                      className="-mr-2 inline-flex size-9 shrink-0 items-center justify-center rounded-btn text-(--fg-muted) hover:text-chilli"
                    >
                      <Icon name="close" width={15} height={15} />
                      <span className="sr-only">Remove {item.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      <div className="mt-6 border-t border-(--line) pt-4">
        <Indicative selection={selection} />
        <p className="mt-2 text-[0.75rem] leading-snug text-(--fg-muted)">
          Indicative only. Every menu is finalised with you at a private tasting, then we send a tailored quote.
        </p>
      </div>

      <div className="mt-6 grid gap-3">
        {empty ? (
          <Button disabled className="w-full">
            Send to enquiry
          </Button>
        ) : (
          <Button href={`/enquire?dishes=${selection.join(",")}`} className="w-full">
            Send to enquiry
          </Button>
        )}
        {empty ? (
          <Button
            variant="secondary"
            disabled
            icon={<Icon name="whatsapp" width={18} height={18} />}
            className="w-full"
          >
            Share on WhatsApp
          </Button>
        ) : (
          <Button
            href={share}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            icon={<Icon name="whatsapp" width={18} height={18} />}
            className="w-full"
          >
            Share on WhatsApp
          </Button>
        )}
        <div className="flex items-center justify-between gap-4">
          <Button variant="text" size="sm" disabled={empty} onClick={() => window.print()}>
            Print menu card
          </Button>
          <Button
            variant="text"
            size="sm"
            disabled={empty}
            onClick={() => {
              if (confirming) {
                onClear();
                setConfirming(false);
              } else setConfirming(true);
            }}
            onBlur={() => setConfirming(false)}
            className={confirming ? "text-chilli" : undefined}
          >
            {confirming ? "Tap again to clear" : "Clear"}
          </Button>
        </div>
      </div>
    </div>
  );
}
