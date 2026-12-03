"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useId, useRef, useState } from "react";
import { menu } from "@/data/menu";
import { formatPounds, supplementPerGuest, type DietFilter as Filter } from "@/lib/menu-selection";
import { Icon } from "@/components/ui/Icon";
import { CourseNav } from "./CourseNav";
import { CoursePanel } from "./CoursePanel";
import { DietFilter } from "./DietFilter";
import { MenuCard } from "./MenuCard";
import { MenuCount, Shortlist } from "./Shortlist";
import { useMenuSelection } from "./useMenuSelection";

/**
 * The Menu Builder: sticky course tabs, the diet filter, one course at a
 * time, and "Your menu" (a sticky panel from 1024px, a bottom drawer below).
 */
export function MenuBuilder() {
  const { selection, toggle, clear, announcement, notice, pulse } = useMenuSelection();
  const [active, setActive] = useState(menu[0].id);
  const [filter, setFilter] = useState<Filter>("all");
  const reduce = useReducedMotion();
  const base = useId();
  const top = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLDivElement>(null);

  const idFor = useCallback((id: string) => ({ tab: `${base}-tab-${id}`, panel: `${base}-panel-${id}` }), [base]);
  const counts = Object.fromEntries(menu.map((c) => [c.id, c.items.filter((i) => selection.includes(i.id)).length]));
  const index = menu.findIndex((c) => c.id === active);
  const course = menu[index];
  const next = menu[index + 1];
  const supplement = supplementPerGuest(menu, selection);

  /** Switch course; if the guest has scrolled down, bring the new course's top up under the sticky tabs. */
  const select = (id: string) => {
    setActive(id);
    const el = top.current;
    if (!el) return;
    const header = document.getElementById("site-header")?.offsetHeight ?? 0;
    const y = el.getBoundingClientRect().top + window.scrollY - header - (nav.current?.offsetHeight ?? 0);
    if (window.scrollY > y) window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      <div className="print:hidden">
        <div ref={nav} className="sticky top-(--header-h) z-30 border-y border-(--line) bg-parchment">
          <div className="container-site">
            <CourseNav courses={menu} active={active} counts={counts} onSelect={select} idFor={idFor} />
          </div>
        </div>

        <div
          ref={top}
          className="container-site grid gap-x-12 pt-8 pb-section lg:grid-cols-[minmax(0,1fr)_21rem] lg:pt-12 xl:gap-x-16"
        >
          <div className="min-w-0">
            <DietFilter value={filter} onChange={setFilter} />
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                role="tabpanel"
                id={idFor(active).panel}
                aria-labelledby={idFor(active).tab}
                className="mt-8 md:mt-10"
                initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduce ? 0 : -6 }}
                transition={{ duration: reduce ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <CoursePanel
                  course={course}
                  filter={filter}
                  selection={selection}
                  notice={notice?.courseId === course.id ? notice.message : null}
                  onToggle={toggle}
                />
                {next ? (
                  <button
                    type="button"
                    onClick={() => select(next.id)}
                    className="group mt-12 inline-flex min-h-12 items-center gap-3 border-t border-(--line) pt-6 text-left"
                  >
                    <span className="text-small text-(--fg-muted)">Next course</span>
                    <span className="font-display text-[1.5rem] font-bold">{next.title}</span>
                    <Icon
                      name="arrow"
                      className="text-(--accent-text) transition-transform duration-(--duration-quick) group-hover:translate-x-1"
                    />
                  </button>
                ) : null}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Desktop: sticky side panel */}
          <aside aria-labelledby={`${base}-shortlist`} className="hidden lg:block">
            <div className="sticky top-[calc(var(--header-h)+5rem)] max-h-[calc(100dvh-var(--header-h)-6rem)] overflow-y-auto rounded-card border border-(--line) bg-cream p-6">
              <Shortlist
                selection={selection}
                pulse={pulse}
                onRemove={toggle}
                onClear={clear}
                headingId={`${base}-shortlist`}
              />
            </div>
          </aside>
        </div>

        {/* Phones and tablets: a bar that opens the drawer */}
        <Dialog.Root>
          <div
            data-shortlist-bar=""
            data-tone="ink"
            className="fixed inset-x-0 bottom-[calc(var(--action-bar-h)+env(safe-area-inset-bottom))] z-30 border-t border-(--line) md:bottom-0 lg:hidden"
          >
            <Dialog.Trigger className="container-site flex h-14 w-full items-center gap-3 text-left focus-visible:-outline-offset-4">
              <MenuCount count={selection.length} pulse={pulse} />
              <span className="flex min-w-0 flex-1 flex-col leading-tight">
                <span className="font-display text-[1.125rem] font-bold">Your menu</span>
                <span className="truncate text-[0.75rem] text-(--fg-muted)">
                  {selection.length === 0
                    ? "Tap a dish to add it"
                    : supplement > 0
                      ? `+${formatPounds(supplement)} per guest in exclusive selections`
                      : "Standard dishes only so far"}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-small font-semibold text-saffron">
                View
                <Icon name="arrow" width={16} height={16} className="-rotate-90" />
              </span>
            </Dialog.Trigger>
          </div>
          <Dialog.Portal>
            <Dialog.Overlay className="drawer-overlay fixed inset-0 z-50 bg-ink/55 print:hidden" />
            <Dialog.Content
              data-tone="parchment"
              aria-describedby={undefined}
              className="drawer fixed inset-x-0 bottom-0 z-50 max-h-[88dvh] overflow-y-auto rounded-t-[10px] px-(--spacing-gutter) pt-3 pb-[calc(1.75rem+env(safe-area-inset-bottom))] print:hidden"
            >
              <span aria-hidden="true" className="mx-auto mb-3 block h-1 w-10 rounded-full bg-(--line)" />
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Dialog.Title className="text-[1.625rem] leading-tight font-bold">Your menu</Dialog.Title>
                  <MenuCount count={selection.length} pulse={pulse} />
                </div>
                <Dialog.Close className="-mr-2 inline-flex min-h-11 items-center gap-2 rounded-btn px-2 text-small font-medium">
                  Close
                  <Icon name="close" width={20} height={20} />
                </Dialog.Close>
              </div>
              <Shortlist selection={selection} pulse={pulse} onRemove={toggle} onClear={clear} showHeading={false} />
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>

      <MenuCard selection={selection} />

      {/* Polite announcements for screen readers: added, removed, limit reached, cleared */}
      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </>
  );
}
