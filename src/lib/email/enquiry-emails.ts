import { menu } from "@/data/menu";
import { site } from "@/data/site";
import { formatPrice } from "@/data/menu";
import { formatUkPhone, OCCASIONS, LIVE_STATIONS, type Enquiry } from "@/lib/enquiry-schema";
import { formatPounds, groupByCourse, supplementPerGuest } from "@/lib/menu-selection";

/**
 * The two enquiry emails, as simple table-based HTML in brand colours (email
 * clients ignore most CSS; Bodoni isn't available, so Georgia stands in) plus
 * plain text. Every value from the form is escaped.
 */
const C = { parchment: "#F6F0E4", cream: "#ECE3D0", ink: "#1A1813", soft: "#5F584A", gold: "#C89B3C", deep: "#7F6120" };
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "'Segoe UI', 'Helvetica Neue', Helvetica, sans-serif";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const occasionLabel = (e: Enquiry) => {
  const base = OCCASIONS.find((o) => o.value === e.occasion)?.label ?? e.occasion;
  return e.occasion === "wedding" && e.weddingEvents.length ? `${base}: ${e.weddingEvents.join(", ")}` : base;
};

const dateLabel = (e: Enquiry) =>
  e.dateFlexible || !e.date
    ? "Flexible / not set yet"
    : new Date(`${e.date}T12:00:00`).toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      });

/** Label/value rows shared by both emails. */
type Who = "team" | "customer";

function rows(e: Enquiry, who: Who): [string, string][] {
  return [
    ["Occasion", occasionLabel(e)],
    ["Date", dateLabel(e)],
    ["Guests", String(e.guests)],
    ["Venue", [e.venueType, e.venue].filter(Boolean).join(", ")],
    ["Service", e.serviceStyles.length ? e.serviceStyles.join(", ") : "Not chosen yet"],
    ["Live stations", LIVE_STATIONS.find((l) => l.value === e.liveStations)?.label ?? ""],
    ["Tasting", e.tasting ? `Yes, ${who === "team" ? "they" : "you"}'d like a tasting` : "Not asked for"],
    ["Dietary notes", e.dietary || "None given"],
  ];
}

function menuBlock(e: Enquiry, who: Who): { html: string; text: string } {
  const groups = groupByCourse(menu, e.dishes);
  if (!groups.length) return { html: "", text: "" };
  const supplement = supplementPerGuest(menu, e.dishes);
  const html =
    `<tr><td style="padding:28px 0 6px;font-family:${SERIF};font-size:20px;color:${C.ink}">${who === "team" ? "Their" : "Your"} menu shortlist</td></tr>` +
    groups
      .map(
        ({ course, items }) =>
          `<tr><td style="padding:12px 0 2px;font-family:${SANS};font-size:11px;letter-spacing:2px;text-transform:uppercase;color:${C.deep}">${esc(course.title)}</td></tr>` +
          items
            .map((i) => {
              const price = formatPrice(i);
              return `<tr><td style="padding:2px 0;font-family:${SANS};font-size:15px;color:${C.ink}">${esc(i.name)} <span style="color:${C.soft};font-size:13px">(${i.diet === "veg" ? "veg" : "non-veg"}${price ? `, ${esc(price)}` : ""})</span></td></tr>`;
            })
            .join(""),
      )
      .join("") +
    (supplement > 0
      ? `<tr><td style="padding:10px 0 0;font-family:${SANS};font-size:14px;font-weight:bold;color:${C.deep}">Exclusive selections: +${formatPounds(supplement)} per guest (indicative)</td></tr>`
      : "");
  const text =
    "\nMENU SHORTLIST\n" +
    groups.map(({ course, items }) => `${course.title}\n${items.map((i) => `  - ${i.name}`).join("\n")}`).join("\n") +
    (supplement > 0 ? `\nExclusive selections: +${formatPounds(supplement)} per guest (indicative)` : "") +
    "\n";
  return { html, text };
}

function shell(preheader: string, inner: string) {
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Kashas Events</title></head>
<body style="margin:0;padding:0;background:${C.cream}">
<span style="display:none;max-height:0;overflow:hidden">${esc(preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.cream}"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:${C.parchment};border:1px solid ${C.gold}">
<tr><td align="center" style="padding:36px 32px 8px">
<div style="font-family:${SERIF};font-size:28px;letter-spacing:8px;color:${C.ink}">KASHAS</div>
<div style="font-family:${SANS};font-size:10px;letter-spacing:6px;color:${C.deep};padding-top:4px">EVENTS</div>
<div style="width:64px;height:1px;background:${C.gold};margin:22px auto 0;line-height:1px;font-size:1px">&nbsp;</div>
</td></tr>
<tr><td style="padding:16px 36px 36px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${inner}</table></td></tr>
<tr><td align="center" style="padding:18px 24px 26px;border-top:1px solid ${C.gold};font-family:${SANS};font-size:12px;line-height:1.6;color:${C.soft}">
${esc(site.name)} · ${esc(site.contact.phone)} · ${esc(site.contact.email)}<br>${esc(site.url.replace(/^https?:\/\//, ""))}
</td></tr></table></td></tr></table></body></html>`;
}

const detailTable = (e: Enquiry, who: Who) =>
  rows(e, who)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:7px 12px 7px 0;width:120px;vertical-align:top;font-family:${SANS};font-size:13px;color:${C.soft}">${esc(k)}</td><td style="padding:7px 0;font-family:${SANS};font-size:15px;color:${C.ink}">${esc(v)}</td></tr>`,
    )
    .join("");

/** To the Kashas Events team. Reply-to is the customer. */
export function businessEmail(e: Enquiry) {
  const phone = formatUkPhone(e.phone);
  const subject = `New enquiry: ${occasionLabel(e)}, ${e.guests} guests (${e.name})`;
  const m = menuBlock(e, "team");
  const html = shell(
    `${e.name} would like a quote for ${e.guests} guests.`,
    `<tr><td style="font-family:${SERIF};font-size:26px;line-height:1.25;color:${C.ink};padding-bottom:6px">New enquiry from ${esc(e.name)}</td></tr>
<tr><td style="font-family:${SANS};font-size:15px;line-height:1.6;color:${C.ink};padding-bottom:18px">
Prefers: <strong>${esc(e.contactMethod)}</strong><br>
Phone: <a href="tel:${esc(phone.replace(/\s/g, ""))}" style="color:${C.deep}">${esc(phone)}</a><br>
Email: <a href="mailto:${esc(e.email)}" style="color:${C.deep}">${esc(e.email)}</a></td></tr>
<tr><td><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${C.gold}">${detailTable(e, "team")}</table></td></tr>
${m.html}
${e.message ? `<tr><td style="padding:28px 0 6px;font-family:${SERIF};font-size:20px;color:${C.ink}">Their message</td></tr><tr><td style="font-family:${SANS};font-size:15px;line-height:1.6;color:${C.ink};white-space:pre-wrap">${esc(e.message)}</td></tr>` : ""}`,
  );
  const text = [
    `New enquiry from ${e.name}`,
    `Prefers: ${e.contactMethod}`,
    `Phone: ${phone}`,
    `Email: ${e.email}`,
    "",
    ...rows(e, "team").map(([k, v]) => `${k}: ${v}`),
    m.text,
    e.message ? `Message:\n${e.message}` : "",
  ].join("\n");
  return { subject, html, text };
}

/** To the customer: a warm thank-you and a copy of what they sent. */
export function customerEmail(e: Enquiry) {
  const first = e.name.split(/\s+/)[0];
  const subject = "Thank you for your enquiry, Kashas Events";
  const m = menuBlock(e, "customer");
  const html = shell(
    "We've received your enquiry and will be in touch.",
    `<tr><td style="font-family:${SERIF};font-size:26px;line-height:1.25;color:${C.ink};padding-bottom:12px">Thank you, ${esc(first)}.</td></tr>
<tr><td style="font-family:${SANS};font-size:15px;line-height:1.65;color:${C.ink};padding-bottom:18px">
We've received your enquiry and a member of our team will be in touch by ${esc(e.contactMethod === "Email" ? "email" : e.contactMethod === "WhatsApp" ? "WhatsApp" : "phone")}. Every menu is finalised with you at a private tasting, and then we send a tailored quote.<br><br>
If you'd like to talk sooner, call or WhatsApp us on <a href="tel:+44${esc(site.contact.phone.replace(/\s/g, "").slice(1))}" style="color:${C.deep}">${esc(site.contact.phone)}</a>.</td></tr>
<tr><td style="padding:8px 0 4px;font-family:${SERIF};font-size:20px;color:${C.ink}">What you sent us</td></tr>
<tr><td><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${C.gold}">${detailTable(e, "customer")}</table></td></tr>
${m.html}`,
  );
  const text = [
    `Thank you, ${first}.`,
    "",
    "We've received your enquiry and a member of our team will be in touch. Every menu is finalised with you at a private tasting, and then we send a tailored quote.",
    `To talk sooner, call or WhatsApp us on ${site.contact.phone}.`,
    "",
    "What you sent us:",
    ...rows(e, "customer").map(([k, v]) => `${k}: ${v}`),
    m.text,
  ].join("\n");
  return { subject, html, text };
}
