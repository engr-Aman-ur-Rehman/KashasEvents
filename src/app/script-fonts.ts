import {
  Noto_Naskh_Arabic,
  Noto_Nastaliq_Urdu,
  Noto_Serif_Bengali,
  Noto_Serif_Devanagari,
  Noto_Serif_Gurmukhi,
  Noto_Serif_Sinhala,
  Noto_Serif_Tamil,
} from "next/font/google";
import type { ScriptKey } from "@/data/words";

/**
 * Fonts for the Taste · Tradition · Service ornament only.
 * Never preloaded: the ornament is decorative and absolutely positioned,
 * so a late swap can't shift layout.
 * TODO(perf): before launch, replace with pre-rendered outlines so these
 * seven font files are not downloaded at all.
 */
const nastaliq = Noto_Nastaliq_Urdu({ subsets: ["arabic"], weight: "400", display: "swap", preload: false });
const naskh = Noto_Naskh_Arabic({ subsets: ["arabic"], display: "swap", preload: false });
const devanagari = Noto_Serif_Devanagari({ subsets: ["devanagari"], display: "swap", preload: false });
const gurmukhi = Noto_Serif_Gurmukhi({ subsets: ["gurmukhi"], display: "swap", preload: false });
const bengali = Noto_Serif_Bengali({ subsets: ["bengali"], display: "swap", preload: false });
const tamil = Noto_Serif_Tamil({ subsets: ["tamil"], display: "swap", preload: false });
const sinhala = Noto_Serif_Sinhala({ subsets: ["sinhala"], display: "swap", preload: false });

export const scriptFont: Record<ScriptKey, string> = {
  nastaliq: nastaliq.className,
  naskh: naskh.className,
  devanagari: devanagari.className,
  gurmukhi: gurmukhi.className,
  bengali: bengali.className,
  tamil: tamil.className,
  sinhala: sinhala.className,
};
