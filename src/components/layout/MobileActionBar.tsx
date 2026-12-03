"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { phoneHref, whatsappHref } from "@/lib/contact";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "@/components/ui/Icon";

const cell =
  "flex h-full flex-col items-center justify-center gap-1 text-[0.8125rem] font-semibold tracking-[0.02em] select-none focus-visible:-outline-offset-4";

function Action({ icon, label, href }: { icon: IconName; label: string; href: string | null }) {
  if (!href) {
    // TODO(client): contact detail not confirmed yet, so the control is shown but disabled.
    return (
      <span className={cn(cell, "text-(--fg-muted)")} title={`${label}: to be confirmed`}>
        <Icon name={icon} className="opacity-50" />
        <span>
          {label} <span className="font-normal">[TBC]</span>
        </span>
      </span>
    );
  }
  return (
    <a href={href} className={cn(cell, "text-(--fg) active:bg-(--surface)")}>
      <Icon name={icon} className="text-(--accent-text)" />
      {label}
    </a>
  );
}

/**
 * Call · WhatsApp · Enquire, fixed to the bottom of phones (< 768px) on every
 * page except /enquire. Sits above the home-indicator safe area. The footer
 * reserves the same height (--action-bar-h) so nothing is hidden behind it.
 */
export function MobileActionBar() {
  const pathname = usePathname();
  if (pathname === "/enquire" || pathname.startsWith("/enquire/")) return null;

  return (
    <nav
      aria-label="Contact"
      data-tone="ink"
      className="fixed inset-x-0 bottom-0 z-40 print:hidden border-t border-(--line) pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="grid h-(--action-bar-h) grid-cols-3 divide-x divide-(--line)">
        <li>
          <Action icon="phone" label="Call" href={phoneHref} />
        </li>
        <li>
          <Action icon="whatsapp" label="WhatsApp" href={whatsappHref()} />
        </li>
        <li>
          <Link href="/enquire" className={cn(cell, "bg-gold text-ink focus-visible:outline-ink active:bg-saffron")}>
            <Icon name="mail" />
            Enquire
          </Link>
        </li>
      </ul>
    </nav>
  );
}
