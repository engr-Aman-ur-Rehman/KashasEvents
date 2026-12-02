/**
 * Taste · Tradition · Service, in our guests' languages.
 * Used only as a decorative ornament (aria-hidden); the English words carry the meaning.
 *
 * Urdu words supplied by the client. All other translations are Claude's and
 * must be checked by native readers before launch (docs/TODO-CLIENT.md).
 * "Service" here means hospitality to guests (Urdu تواضع), so each language
 * uses its own word for welcoming and serving guests, not "service" in the
 * commercial sense.
 */

export type ScriptKey = "nastaliq" | "naskh" | "devanagari" | "gurmukhi" | "bengali" | "tamil" | "sinhala";

export interface Language {
  id: string;
  name: string;
  /** BCP 47 tag for the lang attribute */
  lang: string;
  dir: "ltr" | "rtl";
  script: ScriptKey;
}

export const languages: Language[] = [
  { id: "ur", name: "Urdu", lang: "ur", dir: "rtl", script: "nastaliq" },
  { id: "pa", name: "Punjabi", lang: "pa-Guru", dir: "ltr", script: "gurmukhi" },
  { id: "hi", name: "Hindi", lang: "hi", dir: "ltr", script: "devanagari" },
  { id: "bn", name: "Bengali", lang: "bn", dir: "ltr", script: "bengali" },
  { id: "ps", name: "Pashto", lang: "ps", dir: "rtl", script: "naskh" },
  { id: "sd", name: "Sindhi", lang: "sd", dir: "rtl", script: "naskh" },
  { id: "ta", name: "Tamil", lang: "ta", dir: "ltr", script: "tamil" },
  { id: "si", name: "Sinhala", lang: "si", dir: "ltr", script: "sinhala" },
];

export type Value = "taste" | "tradition" | "service";

export const values: { id: Value; english: string }[] = [
  { id: "taste", english: "Taste" },
  { id: "tradition", english: "Tradition" },
  { id: "service", english: "Service" },
];

/** [word, romanisation] per language */
export const words: Record<Value, Record<string, [string, string]>> = {
  taste: {
    ur: ["ذائقہ", "zāʾiqa"],
    pa: ["ਸੁਆਦ", "suād"],
    hi: ["स्वाद", "svād"],
    bn: ["স্বাদ", "shād"],
    ps: ["خوند", "khwand"],
    sd: ["سواد", "svād"],
    ta: ["சுவை", "suvai"],
    si: ["රසය", "rasaya"],
  },
  tradition: {
    ur: ["روایت", "riwāyat"],
    pa: ["ਪਰੰਪਰਾ", "parampara"],
    hi: ["परंपरा", "paramparā"],
    bn: ["ঐতিহ্য", "oitijhjho"],
    ps: ["دود", "dod"],
    sd: ["روايت", "riwāyat"],
    ta: ["பாரம்பரியம்", "pārampariyam"],
    si: ["සම්ප්‍රදාය", "sampradāya"],
  },
  service: {
    ur: ["تواضع", "tawāzo"],
    pa: ["ਸੇਵਾ", "sevā"],
    hi: ["सत्कार", "satkār"],
    bn: ["আপ্যায়ন", "appāyan"],
    ps: ["مېلمستیا", "melmastyā"],
    sd: ["مهمانداري", "mehmāndārī"],
    ta: ["விருந்தோம்பல்", "viruntōmpal"],
    si: ["සත්කාරය", "satkāraya"],
  },
};
