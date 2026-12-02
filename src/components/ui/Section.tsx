import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { JaaliPattern } from "./JaaliPattern";

export type Tone = "parchment" | "cream" | "cardamom" | "ink";

interface SectionProps {
  tone?: Tone;
  children: ReactNode;
  id?: string;
  className?: string;
  /** Element to render. Defaults to <section>. */
  as?: "section" | "div" | "header" | "footer" | "aside";
  /** Paper grain. Defaults on for light tones. */
  grain?: boolean;
  /** Jaali lattice. Dark tones only. Defaults on for cardamom. */
  jaali?: boolean;
  /** Vertical section rhythm. Set false when the section controls its own padding. */
  padded?: boolean;
  "aria-labelledby"?: string;
  "aria-label"?: string;
}

/**
 * A full-width band of one ground colour. Sets data-tone, which switches
 * --fg / --fg-muted / --accent / --accent-text for everything inside.
 */
export function Section({
  tone = "parchment",
  children,
  id,
  className,
  as: Tag = "section",
  grain,
  jaali,
  padded = true,
  ...aria
}: SectionProps) {
  const light = tone === "parchment" || tone === "cream";
  const showGrain = grain ?? light;
  const showJaali = !light && (jaali ?? tone === "cardamom");

  return (
    <Tag
      id={id}
      data-tone={tone}
      className={cn("relative isolate", showGrain && "grain", padded && "py-section", className)}
      {...aria}
    >
      {showJaali ? <JaaliPattern /> : null}
      {children}
    </Tag>
  );
}
