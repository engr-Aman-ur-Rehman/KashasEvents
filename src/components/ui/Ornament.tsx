import { Noto_Nastaliq_Urdu } from "next/font/google";
import { SHOW_DAWAT_ORNAMENT } from "@/data/site";
import { cn } from "@/lib/cn";

/**
 * Decorative accent font, used for one word only. Not preloaded, and it only
 * loads on pages that render <Ornament>. It is decorative (aria-hidden,
 * absolutely positioned), so a late swap never shifts layout.
 */
const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: "400",
  display: "swap",
  preload: false,
});

/**
 * دعوت (dawat: feast, invitation) set large and faint behind a headline.
 * Hidden from assistive tech: the headline already carries the word.
 * Controlled by SHOW_DAWAT_ORNAMENT in src/data/site.ts.
 */
export function Ornament({ className }: { className?: string }) {
  if (!SHOW_DAWAT_ORNAMENT) return null;
  return (
    <span
      aria-hidden="true"
      lang="ur"
      dir="rtl"
      className={cn(
        nastaliq.className,
        "pointer-events-none block leading-none text-(--accent) select-none",
        className,
      )}
    >
      دعوت
    </span>
  );
}
