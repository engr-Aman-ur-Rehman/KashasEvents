import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { enquirySchema, errorsFor, formatUkPhone, normaliseUkPhone } from "./enquiry-schema.ts";

const future = new Date(Date.now() + 90 * 864e5).toISOString().slice(0, 10);
const valid = {
  occasion: "wedding",
  weddingEvents: ["Mehndi", "Walima"],
  date: future,
  dateFlexible: false,
  guests: "250",
  venueType: "Marquee",
  venue: "RM7 0AU",
  serviceStyles: ["Live stations"],
  liveStations: "yes",
  dietary: "",
  dishes: [],
  tasting: true,
  name: "Ayesha Khan",
  phone: "07931 813422",
  email: "ayesha@example.com",
  contactMethod: "WhatsApp",
  message: "",
  consent: true,
};

describe("UK phone numbers", () => {
  it("accepts the ways people type them", () => {
    for (const v of [
      "07931 813422",
      "+44 7931 813422",
      "0044 (0)7931-813422",
      "447931813422",
      "(020) 7946 0958",
      "01708 123456",
    ]) {
      assert.ok(normaliseUkPhone(v), v);
    }
    assert.equal(normaliseUkPhone("+44 7931 813422"), "07931813422");
    assert.equal(formatUkPhone("07931813422"), "07931 813422");
  });
  it("rejects numbers that aren't UK", () => {
    for (const v of ["12345", "0793181342", "+1 415 555 0100", "07931 8134221", "hello"]) {
      assert.equal(normaliseUkPhone(v), null, v);
    }
  });
});

describe("enquiry schema", () => {
  it("accepts a complete enquiry and normalises it", () => {
    const r = enquirySchema.parse(valid);
    assert.equal(r.guests, 250);
    assert.equal(r.phone, "07931813422");
  });

  it("only reports the current step's fields", () => {
    assert.deepEqual(Object.keys(errorsFor({ occasion: "wedding" }, [1])), ["weddingEvents"]);
    assert.deepEqual(errorsFor({ ...valid, phone: "123" }, [1, 2, 3]), {});
  });

  it("gives friendly messages", () => {
    const e = errorsFor({ ...valid, phone: "123", email: "nope", consent: false }, [4]);
    assert.equal(e.phone, "Enter a UK phone number, like 07931 813422.");
    assert.match(e.email!, /email address/);
    assert.match(e.consent!, /tick/);
  });

  it("shows every problem on a step at once", () => {
    const e = errorsFor({ occasion: "wedding" }, [1, 2]);
    assert.deepEqual(Object.keys(e).sort(), ["date", "guests", "venueType", "weddingEvents"]);
  });

  it("needs a date unless it's flexible, and not a past one", () => {
    assert.ok(errorsFor({ ...valid, date: "" }, [2]).date);
    assert.equal(errorsFor({ ...valid, date: "", dateFlexible: true }, [2]).date, undefined);
    assert.equal(errorsFor({ ...valid, date: "2020-01-01" }, [2]).date, "That date has passed.");
  });
});
