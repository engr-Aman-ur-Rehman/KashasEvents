import { cn } from "@/lib/cn";

const sizes = {
  sm: { kashas: "text-[1.35rem]", events: "text-[0.5625rem] mt-0.5" },
  md: { kashas: "text-[1.9rem]", events: "text-[0.6875rem] mt-1" },
  lg: { kashas: "text-[3.25rem]", events: "text-[0.9375rem] mt-1.5" },
} as const;

/**
 * Typographic wordmark until the client supplies a logo. TODO(client): logo files.
 * KASHAS in Bodoni caps, EVENTS in small gold Hanken caps beneath.
 * Letter-spacing adds space after the last letter, so a matching negative
 * right margin keeps both lines optically centred.
 */
export function Wordmark({ size = "md", className }: { size?: keyof typeof sizes; className?: string }) {
  const s = sizes[size];
  return (
    <span className={cn("inline-flex flex-col items-center leading-none text-(--fg)", className)}>
      <span aria-hidden="true" className={cn("font-display tracking-[0.28em] -mr-[0.28em] font-semibold", s.kashas)}>
        KASHAS
      </span>
      <span
        aria-hidden="true"
        className={cn("font-sans font-semibold tracking-[0.42em] -mr-[0.42em] text-(--accent-text)", s.events)}
      >
        EVENTS
      </span>
      <span className="sr-only">Kashas Events</span>
    </span>
  );
}
