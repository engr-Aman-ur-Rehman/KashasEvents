"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

export const isCurrent = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

/** Desktop navigation. A gold hairline sits under the current page and draws in on hover. */
export function NavLinks({ className }: { className?: string }) {
  const pathname = usePathname();
  return (
    <ul className={cn("flex items-center gap-8 xl:gap-10", className)}>
      {site.nav.map((item) => {
        const current = isCurrent(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={current ? "page" : undefined}
              className={cn(
                "relative inline-flex min-h-11 items-center text-[0.9375rem] font-medium tracking-[0.02em] text-(--fg)",
                "after:absolute after:inset-x-0 after:bottom-2.5 after:h-px after:origin-center after:bg-(--accent)",
                "after:scale-x-0 after:transition-transform after:duration-(--duration-quick) after:ease-(--ease-saffron)",
                "hover:after:scale-x-100 active:opacity-70 aria-[current=page]:after:scale-x-100",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
