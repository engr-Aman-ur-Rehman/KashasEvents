"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { JaaliPattern } from "@/components/ui/JaaliPattern";
import { Wordmark } from "@/components/ui/Wordmark";
import { ContactList } from "./ContactList";
import { isCurrent } from "./NavLinks";

/**
 * Full-screen navigation for phones and tablets: a cardamom panel with the
 * jaali lattice that unrolls from the top, large Bodoni links and the
 * contacts at the foot. Radix Dialog traps focus, closes on Escape, locks
 * page scroll and returns focus to the button that opened it.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      {/* Labelled "navigation", not "menu": on a caterer's site Menu means food. */}
      <Dialog.Trigger
        aria-label="Open navigation"
        className="-mr-2.5 inline-flex size-11 items-center justify-center rounded-btn text-(--fg) transition-colors hover:text-(--accent-text) active:opacity-70 lg:hidden"
      >
        <Icon name="menu" width={26} height={26} />
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Content
          data-tone="cardamom"
          aria-describedby={undefined}
          className="mobile-menu fixed inset-0 z-50 isolate flex flex-col overflow-y-auto overscroll-contain"
        >
          {/* fixed, so the lattice stays put if the panel scrolls on a short screen */}
          <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
            <JaaliPattern opacity={0.07} />
          </div>
          <Dialog.Title className="sr-only">Navigation</Dialog.Title>

          <div className="container-site flex h-(--header-h) shrink-0 items-center justify-between">
            <Link href="/" onClick={close} aria-label="Kashas Events, home">
              <Wordmark size="sm" />
            </Link>
            <Dialog.Close className="-mr-2 inline-flex min-h-11 items-center gap-2 rounded-btn px-2 text-small font-medium transition-colors hover:text-(--accent-text) active:opacity-70">
              Close
              <Icon name="close" width={22} height={22} />
            </Dialog.Close>
          </div>

          <nav aria-label="Main" className="container-site flex-1 pt-10 pb-12 md:pt-16">
            <ul className="space-y-1">
              {site.nav.map((item, i) => {
                const current = isCurrent(pathname, item.href);
                return (
                  <li key={item.href} data-menu-item style={{ "--i": i } as React.CSSProperties}>
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={current ? "page" : undefined}
                      className="group/link flex min-h-14 items-center gap-4 py-1 font-display text-h1 leading-none font-bold"
                    >
                      <span
                        aria-hidden="true"
                        className="size-2.5 shrink-0 rotate-45 bg-(--accent) opacity-0 transition-opacity duration-(--duration-quick) group-hover/link:opacity-60 group-aria-[current=page]/link:opacity-100"
                      />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div data-menu-item style={{ "--i": site.nav.length } as React.CSSProperties} className="mt-10">
              <Button href="/enquire" onClick={close} className="w-full sm:w-auto">
                Get a tailored quote
              </Button>
            </div>
          </nav>

          <div
            data-menu-item
            style={{ "--i": site.nav.length + 1 } as React.CSSProperties}
            className="container-site border-t border-(--line) pt-8 pb-[calc(2.5rem+env(safe-area-inset-bottom))]"
          >
            <ContactList />
            <p className="mt-6 text-small text-(--fg-muted)">
              Kitchens in Romford and Croydon, catering across {site.areaServed.join(" and ")}.
            </p>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
