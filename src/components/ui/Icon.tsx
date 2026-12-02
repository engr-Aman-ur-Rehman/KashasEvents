import type { SVGProps } from "react";

const paths = {
  arrow: (
    <>
      <path d="M3 12h17" />
      <path d="M14 6l6 6-6 6" />
    </>
  ),
  phone: (
    <path d="M5.5 3.5h3l1.5 4.2-2 1.3a12 12 0 0 0 7 7l1.3-2 4.2 1.5v3a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 3.5 5.7a2 2 0 0 1 2-2.2Z" />
  ),
  whatsapp: (
    <>
      <path d="M4.2 19.8l1.1-3.9A8.5 8.5 0 1 1 8.4 19l-4.2.8Z" />
      <path d="M9.2 8.4c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5a6 6 0 0 0 2.8 2.5c.2.1.4 0 .5-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5 0 .9-.7 1.8-1.8 1.9-1 .1-2.6-.3-4.3-1.8-1.7-1.6-2.4-3.2-2.5-4.1-.1-.6.1-1.3.2-1.8Z" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="1" />
      <path d="M3.5 6.5l8.5 6.5 8.5-6.5" />
    </>
  ),
  close: (
    <>
      <path d="M5 5l14 14" />
      <path d="M19 5L5 19" />
    </>
  ),
  menu: (
    <>
      <path d="M3 8h18" />
      <path d="M7 16h14" />
    </>
  ),
  download: (
    <>
      <path d="M12 3.5v12" />
      <path d="M7 11l5 5 5-5" />
      <path d="M4.5 20.5h15" />
    </>
  ),
  external: (
    <>
      <path d="M10 5H5.5v13.5H19V14" />
      <path d="M14 4.5h5.5V10" />
      <path d="M19.5 4.5L11 13" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.2" />
    </>
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
    </>
  ),
} as const;

export type IconName = keyof typeof paths;

interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: IconName;
  /** Accessible label. Omit for decorative icons next to visible text. */
  title?: string;
}

/** Small hand-drawn line icon set. 1.5px strokes to sit with the gold hairlines. */
export function Icon({ name, title, width = 20, height = 20, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={width}
      height={height}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      focusable="false"
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {paths[name]}
    </svg>
  );
}
