import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Tracked capitals, borrowed from the client's printed menu.
 * Use only when the label carries information (a course, a venue, a step),
 * never as decoration above every heading.
 */
export function Eyebrow({
  children,
  as: Tag = "p",
  className,
  id,
}: {
  children: ReactNode;
  as?: "p" | "span" | "div";
  className?: string;
  id?: string;
}) {
  return (
    <Tag id={id} className={cn("eyebrow", className)}>
      {children}
    </Tag>
  );
}
