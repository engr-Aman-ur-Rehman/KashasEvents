import { cn } from "@/lib/cn";

/** The short 64px gold line from the printed menu, used between sections and courses. */
export function GoldRule({
  align = "center",
  className,
}: {
  align?: "center" | "start";
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "block h-px w-16 bg-(--accent)",
        align === "center" ? "mx-auto" : "",
        className,
      )}
    />
  );
}
