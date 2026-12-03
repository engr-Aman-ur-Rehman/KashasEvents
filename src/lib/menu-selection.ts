/**
 * Menu Builder rules: pure functions over menu.ts data and a selection (the
 * ids of chosen dishes, in the order they were added). No React, no storage,
 * no aliases, so they run under `node --test` (see menu-selection.test.ts).
 *
 * Pricing model (docs/CONTENT.md §3): "included" dishes are part of the
 * standard menu; "exclusive" ones add a per-guest supplement; "priced" ones
 * (canapés, premium drinks) are priced individually; "onRequest" ones (live
 * stations, sajji) are quoted. We never add these up into a package price.
 */
import type { Course, Diet, MenuItem, Tier } from "../data/menu";

export type Selection = readonly string[];
export type DietFilter = "all" | Diet;

const WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
export const numberWord = (n: number) => WORDS[n] ?? String(n);

/** Keep only known, unique ids (for anything read back from storage or a URL). */
export function sanitize(courses: readonly Course[], ids: unknown): string[] {
  if (!Array.isArray(ids)) return [];
  const known = new Set(courses.flatMap((c) => c.items.map((i) => i.id)));
  return [...new Set(ids.filter((id): id is string => typeof id === "string" && known.has(id)))];
}

export function findItem(courses: readonly Course[], id: string): { course: Course; item: MenuItem } | null {
  for (const course of courses) {
    const item = course.items.find((i) => i.id === id);
    if (item) return { course, item };
  }
  return null;
}

/** How much of a course's "choose any N" allowance is used, or null if the course has no rule. */
export function ruleUsage(course: Course, sel: Selection): { used: number; limit: number } | null {
  const rule = course.rule;
  if (!rule) return null;
  const used = course.items.filter((i) => i.tier === rule.appliesTo && sel.includes(i.id)).length;
  return { used, limit: rule.count };
}

/** The friendly note shown when a course's allowance is full. */
export function limitMessage(course: Course): string {
  const usage = ruleUsage(course, []);
  const n = numberWord(usage?.limit ?? 0);
  const hasExclusive = course.items.some((i) => i.tier === "exclusive");
  return `That's your ${n} ${course.title.toLowerCase()}. Swap one out${hasExclusive ? ", or add an exclusive selection" : ""}.`;
}

export function canAdd(course: Course, item: MenuItem, sel: Selection): { ok: true } | { ok: false; message: string } {
  const rule = course.rule;
  if (!rule || item.tier !== rule.appliesTo) return { ok: true }; // exclusive items are always allowed
  const usage = ruleUsage(course, sel)!;
  return usage.used < usage.limit ? { ok: true } : { ok: false, message: limitMessage(course) };
}

export type Outcome = "added" | "removed" | "blocked";

export interface ToggleResult {
  selection: string[];
  outcome: Outcome;
  /** For the polite live region (and the visible note when blocked). */
  message: string;
}

/** Add or remove one dish, respecting the course rules. Unknown ids leave the selection unchanged. */
export function toggle(courses: readonly Course[], sel: Selection, id: string): ToggleResult {
  const found = findItem(courses, id);
  if (!found) return { selection: [...sel], outcome: "blocked", message: "" };
  const { course, item } = found;

  if (sel.includes(id)) {
    return {
      selection: sel.filter((x) => x !== id),
      outcome: "removed",
      message: `${item.name} removed from your menu.`,
    };
  }
  const check = canAdd(course, item, sel);
  if (!check.ok) return { selection: [...sel], outcome: "blocked", message: check.message };

  const next = [...sel, id];
  const usage = ruleUsage(course, next);
  const progress =
    usage && item.tier === course.rule?.appliesTo
      ? ` ${usage.used} of ${usage.limit} ${course.title.toLowerCase()} chosen.`
      : "";
  return { selection: next, outcome: "added", message: `${item.name} added to your menu.${progress}` };
}

/** Chosen dishes grouped by course, in menu order (not the order they were tapped). */
export function groupByCourse(courses: readonly Course[], sel: Selection): { course: Course; items: MenuItem[] }[] {
  return courses
    .map((course) => ({ course, items: course.items.filter((i) => sel.includes(i.id)) }))
    .filter((g) => g.items.length > 0);
}

const chosen = (courses: readonly Course[], sel: Selection) =>
  courses.flatMap((c) => c.items).filter((i) => sel.includes(i.id));

/** Sum of per-guest supplements for exclusive selections. Indicative only: never a package price. */
export function supplementPerGuest(courses: readonly Course[], sel: Selection): number {
  const pence = chosen(courses, sel)
    .filter((i) => i.tier === "exclusive")
    .reduce((sum, i) => sum + Math.round((i.price ?? 0) * 100), 0);
  return pence / 100;
}

export const hasTier = (courses: readonly Course[], sel: Selection, tier: Tier) =>
  chosen(courses, sel).some((i) => i.tier === tier);

/** "£7", "£7.50", "50p". */
export function formatPounds(amount: number): string {
  if (amount > 0 && amount < 1) return `${Math.round(amount * 100)}p`;
  return `£${amount % 1 ? amount.toFixed(2) : amount.toFixed(0)}`;
}

export function filterByDiet(items: readonly MenuItem[], filter: DietFilter): MenuItem[] {
  return filter === "all" ? [...items] : items.filter((i) => i.diet === filter);
}

const TIER_GROUPS: { tier: Tier; label: string }[] = [
  { tier: "included", label: "Standard" },
  { tier: "exclusive", label: "Exclusive selections" },
  { tier: "priced", label: "Individually priced" },
  { tier: "onRequest", label: "Price on request" },
];

/** A course's dishes split into Standard · Exclusive selections · Individually priced · Price on request. */
export function groupByTier(items: readonly MenuItem[]): { tier: Tier; label: string; items: MenuItem[] }[] {
  return TIER_GROUPS.map((g) => ({ ...g, items: items.filter((i) => i.tier === g.tier) })).filter(
    (g) => g.items.length > 0,
  );
}

/** One line per dish for sharing: diet in words, supplement where there is one. */
function shareLine(item: MenuItem): string {
  const diet = item.diet === "veg" ? "veg" : "non-veg";
  const extra =
    item.tier === "exclusive" && item.price !== undefined
      ? `, +${formatPounds(item.price)} per guest`
      : item.tier === "priced" && item.price !== undefined
        ? `, ${formatPounds(item.price)}`
        : "";
  return `• ${item.name} (${diet}${extra})`;
}

/** The shortlist as a WhatsApp message: bold course titles (*…*), one dish per line. */
export function toShareText(courses: readonly Course[], sel: Selection, url: string): string {
  const groups = groupByCourse(courses, sel);
  if (!groups.length) return "";
  const lines = ["*Our menu ideas from Kashas Events*", ""];
  for (const { course, items } of groups) {
    lines.push(`*${course.title}*`, ...items.map(shareLine), "");
  }
  const supplement = supplementPerGuest(courses, sel);
  if (supplement > 0) lines.push(`Exclusive selections: +${formatPounds(supplement)} per guest (indicative)`);
  if (hasTier(courses, sel, "priced")) lines.push("Canapés and premium drinks are priced individually");
  if (hasTier(courses, sel, "onRequest")) lines.push("Live stations and sajji: price on request");
  lines.push("Every menu is finalised at a private tasting.", "", `Build yours: ${url}`);
  return lines.join("\n");
}
