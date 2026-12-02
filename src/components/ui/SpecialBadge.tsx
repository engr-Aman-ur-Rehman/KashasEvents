import { cn } from "@/lib/cn";

/** "Kashas Special" seal for house signatures (menu.ts `signature: true`). One of the rare uses of chilli. */
export function SpecialBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-btn bg-chilli py-0.5 pr-2 pl-1.5 text-[0.6875rem] leading-5 font-semibold tracking-[0.16em] text-parchment uppercase",
        className,
      )}
    >
      <svg width="9" height="9" viewBox="0 0 10 10" aria-hidden="true" focusable="false">
        <path d="M5 0 L6.1 3.9 L10 5 L6.1 6.1 L5 10 L3.9 6.1 L0 5 L3.9 3.9 Z" fill="var(--color-saffron)" />
      </svg>
      Kashas Special
    </span>
  );
}
