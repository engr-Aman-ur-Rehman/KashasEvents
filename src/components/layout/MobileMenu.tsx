"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";

/** The Radix panel, fetched on first need rather than shipped with every page. */
const loadPanel = () => import("./MobileMenuPanel");
const MobileMenuPanel = dynamic(loadPanel, { ssr: false });

/**
 * The navigation button for phones and tablets. The panel's code loads when
 * the button is first pointed at, touched or focused, so it's ready by the
 * time it's pressed; it stays mounted afterwards so closing can animate.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [wanted, setWanted] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const warm = () => {
    void loadPanel();
  };

  return (
    <>
      {/* Labelled "navigation", not "menu": on a caterer's site Menu means food. */}
      <button
        ref={button}
        type="button"
        aria-label="Open navigation"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? "mobile-navigation" : undefined}
        onPointerEnter={warm}
        onTouchStart={warm}
        onFocus={warm}
        onClick={() => {
          setWanted(true);
          setOpen(true);
        }}
        className="-mr-2.5 inline-flex size-11 items-center justify-center rounded-btn text-(--fg) transition-colors hover:text-(--accent-text) active:opacity-70 lg:hidden"
      >
        <Icon name="menu" width={26} height={26} />
      </button>
      {wanted ? <MobileMenuPanel open={open} onOpenChange={setOpen} returnFocusTo={button} /> : null}
    </>
  );
}
