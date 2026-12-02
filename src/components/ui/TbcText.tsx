import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * A visible placeholder for a fact the client hasn't confirmed yet.
 * Renders "[TBC]" (plus optional sample text) so gaps are obvious on screen.
 * Every use must also be listed in docs/TODO-CLIENT.md.
 * `pnpm build` prints all remaining uses (scripts/check-tbc.mjs).
 */
export function TbcText({
  note,
  children,
  className,
}: {
  /** What needs confirming, e.g. "Kashas Events phone number". Shown as a tooltip. */
  note: string;
  /** Optional sample shown after the [TBC] marker, e.g. "0XXXX XXXXXX". */
  children?: ReactNode;
  className?: string;
}) {
  return (
    <span
      title={`To be confirmed: ${note}`}
      data-tbc={note}
      className={cn(
        "decoration-(--accent) underline decoration-dashed decoration-1 underline-offset-4",
        className,
      )}
    >
      [TBC]{children ? <> {children}</> : null}
    </span>
  );
}
