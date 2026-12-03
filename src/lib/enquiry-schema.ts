/**
 * The enquiry form's one schema (docs/BRAND.md §6), shared by the browser
 * (step-by-step checks) and the Server Action (the real check). No aliases
 * and only `import type` from the app, so node --test can run it.
 */
import { z } from "zod";

export const OCCASIONS = [
  { value: "wedding", label: "Wedding" },
  { value: "private", label: "Private party" },
  { value: "corporate", label: "Corporate" },
  { value: "community", label: "Religious or community" },
  { value: "other", label: "Something else" },
] as const;
export const WEDDING_EVENTS = ["Nikkah", "Mehndi", "Barat", "Walima", "Other"] as const;
export const VENUE_TYPES = ["Marquee", "Home", "Hall or venue", "Office", "Not sure yet"] as const;
export const SERVICE_STYLES = [
  "Welcome drinks & canapés",
  "Three-course banquet",
  "Live stations",
  "Chai & desserts",
] as const;
export const LIVE_STATIONS = [
  { value: "yes", label: "Yes, please" },
  { value: "no", label: "No" },
  { value: "unsure", label: "Not sure yet" },
] as const;
export const CONTACT_METHODS = ["Call", "WhatsApp", "Email"] as const;

const values = <T extends readonly { value: string }[]>(o: T) =>
  o.map((x) => x.value) as [T[number]["value"], ...T[number]["value"][]];

/**
 * UK phone numbers, however people type them: "07931 813422", "+44 7931 813422",
 * "0044 (0)7931-813422", "(020) 7946 0958". Returns the national form
 * ("07931813422") or null if it isn't a UK mobile or landline.
 */
export function normaliseUkPhone(input: string): string | null {
  let d = input.replace(/\(0\)/g, "").replace(/[\s().-]/g, "");
  if (d.startsWith("+44")) d = "0" + d.slice(3);
  else if (d.startsWith("0044")) d = "0" + d.slice(4);
  else if (d.startsWith("44") && d.length === 12) d = "0" + d.slice(2);
  return /^0(?:7\d{9}|[123]\d{8,9})$/.test(d) ? d : null;
}

/** "07931813422" → "07931 813422"; landlines left as typed. */
export function formatUkPhone(national: string): string {
  return /^07\d{9}$/.test(national) ? `${national.slice(0, 5)} ${national.slice(5)}` : national;
}

/** Today in yyyy-mm-dd (local), for "no past dates". */
export const todayIso = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const text = (max: number, label: string) =>
  z.string().trim().max(max, `Please keep ${label} under ${max} characters.`);

const base = z.object({
  // 1 · Occasion
  occasion: z.enum(values(OCCASIONS), { error: "Choose what you're celebrating." }),
  weddingEvents: z.array(z.enum(WEDDING_EVENTS)).default([]),
  // 2 · Details
  date: z.string().trim().default(""),
  dateFlexible: z.boolean().default(false),
  guests: z.coerce
    .number({ error: "Enter roughly how many guests." })
    .int("Enter a whole number of guests.")
    .min(1, "Enter roughly how many guests.")
    .max(5000, "For more than 5,000 guests, please call us."),
  venueType: z.enum(VENUE_TYPES, { error: "Choose a type of venue, or Not sure yet." }),
  venue: text(120, "the venue or postcode").default(""),
  // 3 · Food & service
  serviceStyles: z.array(z.enum(SERVICE_STYLES)).default([]),
  liveStations: z.enum(values(LIVE_STATIONS)).default("unsure"),
  dietary: text(1000, "dietary notes").default(""),
  dishes: z.array(z.string().max(80)).max(200).default([]),
  tasting: z.boolean().default(false),
  // 4 · Contact
  name: z.string().trim().min(2, "Enter your name.").max(80, "Please shorten your name to 80 characters."),
  phone: z
    .string()
    .trim()
    .min(1, "Enter a phone number so we can call you back.")
    .refine((v) => normaliseUkPhone(v) !== null, "Enter a UK phone number, like 07931 813422.")
    .transform((v) => normaliseUkPhone(v)!),
  email: z.string().trim().pipe(z.email("Enter an email address, like name@example.com.")),
  contactMethod: z.enum(CONTACT_METHODS, { error: "Choose how you'd like us to reply." }),
  message: text(2000, "your message").default(""),
  consent: z.literal(true, { error: "Please tick to let us contact you about this enquiry." }),
});

type Ctx = z.RefinementCtx;

function weddingRule(v: { occasion: string; weddingEvents: string[] }, ctx: Ctx) {
  if (v.occasion === "wedding" && v.weddingEvents.length === 0) {
    ctx.addIssue({ code: "custom", path: ["weddingEvents"], message: "Choose at least one wedding event." });
  }
}

function dateRule(v: { date: string; dateFlexible: boolean }, ctx: Ctx) {
  if (v.dateFlexible) return;
  if (!v.date) ctx.addIssue({ code: "custom", path: ["date"], message: "Choose a date, or tick that it's flexible." });
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(v.date))
    ctx.addIssue({ code: "custom", path: ["date"], message: "Enter the date as day, month and year." });
  else if (v.date < todayIso()) ctx.addIssue({ code: "custom", path: ["date"], message: "That date has passed." });
}

/** The whole enquiry (the server's final check). */
export const enquirySchema = base.superRefine((v, ctx) => {
  weddingRule(v, ctx);
  dateRule(v, ctx);
});

/**
 * One schema per step (field checks only), plus that step's cross-field
 * rules run on their own: zod skips refinements while any field is invalid,
 * and a guest should see every problem on a step at once.
 */
const stepSchemas = {
  1: base.pick({ occasion: true, weddingEvents: true }),
  2: base.pick({ date: true, dateFlexible: true, guests: true, venueType: true, venue: true }),
  3: base.pick({ serviceStyles: true, liveStations: true, dietary: true, dishes: true, tasting: true }),
  4: base.pick({ name: true, phone: true, email: true, contactMethod: true, message: true, consent: true }),
};

const asString = (v: unknown) => (typeof v === "string" ? v : "");
const stepRules: Partial<Record<1 | 2 | 3 | 4, (d: Record<string, unknown>, ctx: Ctx) => void>> = {
  1: (d, ctx) =>
    weddingRule(
      { occasion: asString(d.occasion), weddingEvents: Array.isArray(d.weddingEvents) ? d.weddingEvents : [] },
      ctx,
    ),
  2: (d, ctx) => dateRule({ date: asString(d.date).trim(), dateFlexible: d.dateFlexible === true }, ctx),
};

export type Enquiry = z.output<typeof enquirySchema>;
export type EnquiryInput = z.input<typeof enquirySchema>;
export type Field = keyof Enquiry;

/** Which fields each step owns, so a step only shows its own errors. */
export const STEP_FIELDS: Record<1 | 2 | 3 | 4, Field[]> = {
  1: ["occasion", "weddingEvents"],
  2: ["date", "dateFlexible", "guests", "venueType", "venue"],
  3: ["serviceStyles", "liveStations", "dietary", "dishes", "tasting"],
  4: ["name", "phone", "email", "contactMethod", "message", "consent"],
};
export const STEP_NAMES = ["Occasion", "Details", "Food", "Contact"] as const;

export type FieldErrors = Partial<Record<Field, string>>;

/** First message per field, for the given steps (all four on the server). */
export function errorsFor(data: unknown, steps: (1 | 2 | 3 | 4)[]): FieldErrors {
  const out: FieldErrors = {};
  const add = (path: PropertyKey[], message: string) => {
    const key = path[0] as Field;
    if (!out[key]) out[key] = message;
  };
  const record = (data && typeof data === "object" ? data : {}) as Record<string, unknown>;
  for (const step of steps) {
    const result = stepSchemas[step].safeParse(record);
    if (!result.success) for (const issue of result.error.issues) add(issue.path, issue.message);
    // a minimal RefinementCtx: rules only ever call addIssue
    stepRules[step]?.(record, {
      addIssue: (i: { path?: PropertyKey[]; message?: string }) => add(i.path ?? [], i.message ?? ""),
    } as unknown as Ctx);
  }
  return out;
}
