// Run with `pnpm test` (node --test; Node strips the types).
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { menu } from "../data/menu.ts";
import {
  canAdd,
  filterByDiet,
  formatPounds,
  groupByCourse,
  groupByTier,
  limitMessage,
  ruleUsage,
  sanitize,
  supplementPerGuest,
  toggle,
  toShareText,
} from "./menu-selection.ts";

const course = (id: string) => menu.find((c) => c.id === id)!;
const id = (courseId: string, name: string) => course(courseId).items.find((i) => i.name === name)!.id;

const starters = course("starters");
const three = [id("starters", "Papri Chaat"), id("starters", "Chapli Kebab"), id("starters", "Chicken Tikka")];

describe("starters: choose any three", () => {
  it("counts only standard picks towards the rule", () => {
    const sel = [...three, id("starters", "Lamb Chops")]; // Lamb Chops is exclusive
    assert.deepEqual(ruleUsage(starters, sel), { used: 3, limit: 3 });
  });

  it("blocks a fourth standard starter with a friendly message", () => {
    const r = toggle(menu, three, id("starters", "Aloo Tikki"));
    assert.equal(r.outcome, "blocked");
    assert.deepEqual(r.selection, three);
    assert.equal(r.message, "That's your three starters. Swap one out, or add an exclusive selection.");
  });

  it("always allows exclusive starters", () => {
    const r = toggle(menu, three, id("starters", "Lamb Chops"));
    assert.equal(r.outcome, "added");
    assert.equal(r.selection.length, 4);
  });

  it("frees a place when a starter is removed", () => {
    const removed = toggle(menu, three, three[0]);
    assert.equal(removed.outcome, "removed");
    assert.equal(
      canAdd(
        starters,
        starters.items.find((i) => i.name === "Aloo Tikki")!,
        removed.selection,
      ).ok,
      true,
    );
  });

  it("announces progress", () => {
    assert.equal(toggle(menu, [], three[0]).message, "Papri Chaat added to your menu. 1 of 3 starters chosen.");
  });
});

describe("courses without a rule", () => {
  it("allow any number of dishes", () => {
    const mains = course("mains")
      .items.filter((i) => i.tier === "included")
      .map((i) => i.id);
    let sel: string[] = [];
    for (const m of mains) sel = toggle(menu, sel, m).selection;
    assert.equal(sel.length, mains.length);
  });
});

describe("supplements", () => {
  it("adds exclusive supplements per guest, ignoring included and priced dishes", () => {
    const sel = [
      id("starters", "Lamb Chops"), // +£3
      id("desserts", "Ras Malai"), // +£2
      id("naan", "Garlic Naan"), // +50p
      id("starters", "Papri Chaat"), // included
      id("canapes", "Pani Puri"), // priced £1, not a supplement
    ];
    assert.equal(supplementPerGuest(menu, sel), 5.5);
    assert.equal(formatPounds(5.5), "£5.50");
    assert.equal(formatPounds(7), "£7");
    assert.equal(formatPounds(0.5), "50p");
  });
});

describe("grouping and filtering", () => {
  it("groups by course in menu order, not tap order", () => {
    const sel = [id("desserts", "Kheer"), id("starters", "Papri Chaat")];
    assert.deepEqual(
      groupByCourse(menu, sel).map((g) => g.course.id),
      ["starters", "desserts"],
    );
  });

  it("splits a course into tiers", () => {
    assert.deepEqual(
      groupByTier(starters.items).map((g) => g.label),
      ["Standard", "Exclusive selections"],
    );
    assert.deepEqual(
      groupByTier(course("live-stations").items).map((g) => g.label),
      ["Price on request"],
    );
  });

  it("filters by diet", () => {
    assert.ok(filterByDiet(starters.items, "veg").every((i) => i.diet === "veg"));
    assert.equal(filterByDiet(starters.items, "all").length, starters.items.length);
  });

  it("only keeps known, unique ids from storage", () => {
    assert.deepEqual(sanitize(menu, [three[0], three[0], "nope", 4]), [three[0]]);
    assert.deepEqual(sanitize(menu, "garbage"), []);
  });

  it("words the limit for any course", () => {
    assert.match(limitMessage(starters), /three starters/);
  });
});

describe("share text", () => {
  it("formats a WhatsApp message with bold courses and diet in words", () => {
    const text = toShareText(menu, [three[0], id("starters", "Lamb Chops")], "https://kashasevents.com/menu");
    assert.ok(text.startsWith("*Our menu ideas from Kashas Events*"));
    assert.ok(text.includes("*Starters*\n• Papri Chaat (veg)\n• Lamb Chops (non-veg, +£3 per guest)"));
    assert.ok(text.includes("Exclusive selections: +£3 per guest (indicative)"));
    assert.ok(text.endsWith("Build yours: https://kashasevents.com/menu"));
    assert.equal(toShareText(menu, [], "x"), "");
  });
});
