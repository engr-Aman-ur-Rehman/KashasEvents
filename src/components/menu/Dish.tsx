"use client";

import Image from "next/image";
import { formatPrice, type MenuItem } from "@/data/menu";
import type { Photo } from "@/lib/images";
import { cn } from "@/lib/cn";
import { DietMark } from "@/components/ui/DietMark";
import { CapsuleCard } from "@/components/ui/PlateFrame";
import { SpecialBadge } from "@/components/ui/SpecialBadge";

export function Tick({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-(--duration-quick)",
        on ? "border-gold-deep bg-gold-deep text-parchment" : "border-(--accent) text-transparent",
      )}
    >
      <svg viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M2.5 6.2l2.3 2.3 4.7-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/**
 * One dish as a menu line. The whole line is a real toggle button
 * (aria-pressed). `muted` dims standard dishes once a course's allowance is
 * full; they stay pressable so the guest hears why nothing was added.
 */
export function DishLine({
  item,
  selected,
  muted,
  onToggle,
}: {
  item: MenuItem;
  selected: boolean;
  muted?: boolean;
  onToggle: () => void;
}) {
  const price = formatPrice(item);
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onToggle}
      className={cn(
        "flex min-h-13 w-full items-center gap-3 rounded-img border px-3 py-2.5 text-left transition-[background-color,border-color,opacity] duration-(--duration-quick) active:bg-cream",
        selected
          ? "border-(--accent) bg-cream"
          : "border-transparent hover:border-(--line) hover:bg-[color-mix(in_oklab,var(--color-cream)_55%,transparent)]",
        muted && !selected && "opacity-55",
      )}
    >
      <Tick on={selected} />
      <DietMark diet={item.diet} size={18} />
      <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2.5 gap-y-1">
        <span>{item.name}</span>
        {item.signature ? <SpecialBadge /> : null}
      </span>
      {price ? <span className="shrink-0 text-small font-medium text-(--accent-text)">{price}</span> : null}
    </button>
  );
}

/**
 * A photographed dish as a capsule card. The visible "Add to menu" button
 * is stretched over the whole card, so tapping anywhere toggles it.
 */
export function DishCapsule({
  item,
  photo,
  selected,
  muted,
  onToggle,
}: {
  item: MenuItem;
  photo: Photo;
  selected: boolean;
  muted?: boolean;
  onToggle: () => void;
}) {
  return (
    <CapsuleCard
      title={item.name}
      diet={item.diet}
      meta={formatPrice(item) || "Included"}
      badge={item.signature ? <SpecialBadge /> : undefined}
      className={cn(
        "transition-opacity duration-(--duration-quick) [&_.text-h3]:text-[1.25rem]",
        selected && "[&>div]:border-2 [&>div]:border-gold-deep [&>div]:bg-cream",
        muted && !selected && "opacity-55",
      )}
      note={
        <button
          type="button"
          aria-pressed={selected}
          onClick={onToggle}
          className={cn(
            "inline-flex min-h-9 items-center gap-2 rounded-btn px-3 text-[0.75rem] whitespace-nowrap font-semibold tracking-[0.06em] transition-colors",
            "after:absolute after:inset-0 after:content-['']",
            selected
              ? "bg-gold-deep text-parchment hover:bg-[color-mix(in_oklab,var(--color-gold-deep)_88%,var(--color-ink))]"
              : "border border-(--accent) text-(--fg) hover:bg-[color-mix(in_oklab,var(--accent)_16%,transparent)]",
          )}
        >
          <Tick on={selected} />
          <span className="sr-only">{item.name}: </span>
          Add to menu
        </button>
      }
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(min-width: 1024px) 180px, 150px"
        className="object-cover"
        style={{ objectPosition: photo.position }}
      />
    </CapsuleCard>
  );
}
