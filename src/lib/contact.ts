import { site } from "@/data/site";

/**
 * Contact links built from src/data/site.ts. Each is null while the client
 * hasn't confirmed the detail ("[TBC]"), so callers can render a visibly
 * disabled control instead of a dead link. TODO(client): phone, WhatsApp, email.
 */

const confirmed = (value: string) => value.trim() !== "" && !value.includes("TBC");

const { phone, whatsapp, email } = site.contact;

/** tel: link in international form, so it also works from abroad: "07931 813422" → "tel:+447931813422". */
export const phoneHref: string | null = confirmed(phone)
  ? `tel:${phone.replace(/[^\d+]/g, "").replace(/^0/, "+44")}`
  : null;

export const emailHref: string | null = confirmed(email) ? `mailto:${email}` : null;

/** wa.me link, optionally with a pre-filled message (e.g. a menu shortlist). */
export function whatsappHref(text?: string): string | null {
  if (!confirmed(whatsapp)) return null;
  const number = whatsapp.replace(/\D/g, "");
  return `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export const instagramHref: string | null = confirmed(site.social.instagram)
  ? `https://instagram.com/${site.social.instagram.replace(/^@/, "")}`
  : null;
