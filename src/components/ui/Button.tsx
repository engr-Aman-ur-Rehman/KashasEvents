import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

type Variant = "primary" | "secondary" | "text";
type Size = "md" | "sm";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  /** Leading icon, e.g. phone or WhatsApp. */
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

type AsLink = BaseProps & { href: string } & Omit<ComponentPropsWithoutRef<"a">, "href" | "className" | "children">;
type AsButton = BaseProps & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export type ButtonProps = AsLink | AsButton;

const base =
  "group/btn inline-flex items-center justify-center gap-2.5 select-none transition-[background-color,color,border-color] duration-(--duration-quick) ease-(--ease-saffron) disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45";

const variants: Record<Variant, string> = {
  primary:
    "rounded-btn bg-gold text-ink font-semibold uppercase tracking-[0.14em] hover:bg-[color-mix(in_oklab,var(--color-gold)_88%,var(--color-ink))] active:bg-[color-mix(in_oklab,var(--color-gold)_80%,var(--color-ink))]",
  secondary:
    "rounded-btn border border-(--accent) text-(--fg) font-semibold uppercase tracking-[0.14em] hover:bg-[color-mix(in_oklab,var(--accent)_14%,transparent)] active:bg-[color-mix(in_oklab,var(--accent)_26%,transparent)]",
  text: "link-gold text-(--fg) font-medium active:opacity-70",
};

const sizes: Record<Variant, Record<Size, string>> = {
  primary: { md: "min-h-12 px-6 text-[0.8125rem]", sm: "min-h-10 px-4 text-xs" },
  secondary: { md: "min-h-12 px-6 text-[0.8125rem]", sm: "min-h-10 px-4 text-xs" },
  text: { md: "min-h-11 text-body", sm: "min-h-10 text-small" },
};

/**
 * Sharp-cornered brand buttons. Only the primary carries the sliding arrow,
 * so the arrow always means "this is the main thing to do here".
 */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", icon, children, className, ...rest } = props;
  const cls = cn(base, variants[variant], sizes[variant][size], className);

  const content = (
    <>
      {icon}
      <span>{children}</span>
      {variant === "primary" ? (
        <Icon
          name="arrow"
          width={16}
          height={16}
          className="-mr-0.5 transition-transform duration-(--duration-quick) ease-(--ease-saffron) group-hover/btn:translate-x-1"
        />
      ) : null}
    </>
  );

  if (rest.href !== undefined) {
    const { href, ...anchor } = rest as AsLink;
    const external = /^(https?:|tel:|mailto:)/.test(href) || href.startsWith("/downloads/");
    if (external) {
      return (
        <a href={href} className={cls} {...anchor}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} {...anchor}>
        {content}
      </Link>
    );
  }

  const { type = "button", ...button } = rest as AsButton;
  return (
    <button type={type} className={cls} {...button}>
      {content}
    </button>
  );
}
