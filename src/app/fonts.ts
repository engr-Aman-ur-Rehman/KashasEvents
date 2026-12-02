import { Bodoni_Moda, Hanken_Grotesk } from "next/font/google";

/** Display: high-contrast, printed-menu-card serif. The opsz axis lets large sizes use the fine display cut. */
export const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-bodoni",
});

/** Body & UI */
export const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-hanken",
});
