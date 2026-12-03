"use server";

import { Resend } from "resend";
import { menu } from "@/data/menu";
import { site } from "@/data/site";
import { businessEmail, customerEmail } from "@/lib/email/enquiry-emails";
import { enquirySchema, errorsFor, type FieldErrors } from "@/lib/enquiry-schema";
import { sanitize } from "@/lib/menu-selection";

export type EnquiryResult = { ok: true; name: string } | { ok: false; errors: FieldErrors; message: string };

const FALLBACK =
  "We couldn't send your enquiry just now. Please call or WhatsApp us on " +
  `${site.contact.phone}, or email ${site.contact.email}.`;

/**
 * Validates the enquiry again on the server (never trust the browser), then
 * emails it to the team (reply-to: the customer) and a confirmation to the
 * customer, via Resend.
 *
 * Env: RESEND_API_KEY, ENQUIRY_TO_EMAIL, and optionally ENQUIRY_FROM_EMAIL
 * (a sender on a domain verified in Resend). Without them: in development the
 * enquiry is logged to the console and the guest sees the success screen; in
 * production we log an error and show the guest our direct contacts instead,
 * so no enquiry is silently lost.
 */
export async function submitEnquiry(input: unknown): Promise<EnquiryResult> {
  const raw = (input ?? {}) as Record<string, unknown>;

  // Honeypot: people never see the "website" field; bots fill it. Pretend it worked.
  if (typeof raw.website === "string" && raw.website.trim() !== "") {
    return { ok: true, name: typeof raw.name === "string" ? raw.name.slice(0, 80) : "" };
  }

  const errors = errorsFor(raw, [1, 2, 3, 4]);
  const parsed = enquirySchema.safeParse(raw);
  if (Object.keys(errors).length || !parsed.success) {
    return { ok: false, errors, message: "Please check the highlighted answers." };
  }
  const enquiry = { ...parsed.data, dishes: sanitize(menu, parsed.data.dishes) };

  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL || "Kashas Events <onboarding@resend.dev>";

  if (!key || !to) {
    if (process.env.NODE_ENV !== "production") {
      const email = businessEmail(enquiry);
      console.info(
        `\n[enquiry] Email not configured (RESEND_API_KEY / ENQUIRY_TO_EMAIL). Would send:\n${email.subject}\n\n${email.text}\n`,
      );
      return { ok: true, name: enquiry.name };
    }
    console.error(
      "[enquiry] RESEND_API_KEY or ENQUIRY_TO_EMAIL is missing. Enquiry not sent:",
      JSON.stringify(enquiry),
    );
    return { ok: false, errors: {}, message: FALLBACK };
  }

  const resend = new Resend(key);
  const team = businessEmail(enquiry);
  const sent = await resend.emails.send({
    from,
    to: to.split(",").map((s) => s.trim()),
    replyTo: enquiry.email,
    subject: team.subject,
    html: team.html,
    text: team.text,
  });
  if (sent.error) {
    console.error("[enquiry] Resend failed for the team email:", sent.error, JSON.stringify(enquiry));
    return { ok: false, errors: {}, message: FALLBACK };
  }

  // The team has it; a failed confirmation shouldn't fail the enquiry.
  const thanks = customerEmail(enquiry);
  const confirmation = await resend.emails.send({
    from,
    to: enquiry.email,
    replyTo: site.contact.email,
    subject: thanks.subject,
    html: thanks.html,
    text: thanks.text,
  });
  if (confirmation.error) console.error("[enquiry] Confirmation email failed:", confirmation.error);

  return { ok: true, name: enquiry.name };
}
