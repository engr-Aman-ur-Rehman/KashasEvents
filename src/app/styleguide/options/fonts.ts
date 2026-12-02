import {
  Bricolage_Grotesque,
  Fraunces,
  Noto_Nastaliq_Urdu,
  Noto_Serif_Bengali,
  Noto_Serif_Devanagari,
  Noto_Serif_Sinhala,
  Noto_Serif_Tamil,
} from "next/font/google";

// Prototype only: loaded on /styleguide/options and nowhere else.

/** Option B: warm, soft, chunky serif. Has an italic for the one accented word. */
export const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
  display: "swap",
  preload: false,
});

/** Option C: Kashas Royal's heading face (bold grotesque). */
export const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  display: "swap",
  preload: false,
});

export const urdu = Noto_Nastaliq_Urdu({ subsets: ["arabic"], weight: "400", preload: false });
export const hindi = Noto_Serif_Devanagari({ subsets: ["devanagari"], preload: false });
export const bangla = Noto_Serif_Bengali({ subsets: ["bengali"], preload: false });
export const sinhala = Noto_Serif_Sinhala({ subsets: ["sinhala"], preload: false });
export const tamil = Noto_Serif_Tamil({ subsets: ["tamil"], preload: false });
