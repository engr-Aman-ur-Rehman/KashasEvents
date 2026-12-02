import { menu, type MenuItem } from "@/data/menu";

/**
 * Look up a dish in src/data/menu.ts by course id and exact name. Throws if it
 * isn't there, so a renamed or removed dish fails the build instead of
 * quietly showing a name that isn't on the menu.
 */
export function dish(courseId: string, name: string): MenuItem {
  const item = menu.find((c) => c.id === courseId)?.items.find((i) => i.name === name);
  if (!item) throw new Error(`Menu item not found: ${courseId} / ${name}`);
  return item;
}
