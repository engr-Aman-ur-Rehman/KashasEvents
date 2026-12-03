import { businessEmail, customerEmail } from "@/lib/email/enquiry-emails";
import { enquirySchema } from "@/lib/enquiry-schema";

/**
 * Development only: preview the enquiry emails with sample data.
 * /styleguide/email (customer) or /styleguide/email?to=team. 404 in production.
 */
export async function GET(request: Request) {
  if (process.env.NODE_ENV === "production") return new Response("Not found", { status: 404 });
  const sample = enquirySchema.parse({
    occasion: "wedding",
    weddingEvents: ["Mehndi", "Walima"],
    date: new Date(Date.now() + 120 * 864e5).toISOString().slice(0, 10),
    guests: 250,
    venueType: "Marquee",
    venue: "RM7 0AU",
    serviceStyles: ["Three-course banquet", "Live stations"],
    liveStations: "yes",
    dietary: "Two vegans, one nut allergy.",
    dishes: ["starters-papri-chaat", "starters-lamb-chops", "live-stations-jalebi", "desserts-ras-malai"],
    tasting: true,
    name: "Ayesha Khan",
    phone: "07700 900123",
    email: "ayesha@example.com",
    contactMethod: "WhatsApp",
    message: "We'd love a chai station after the Walima dinner.",
    consent: true,
  });
  const team = new URL(request.url).searchParams.get("to") === "team";
  const { html } = team ? businessEmail(sample) : customerEmail(sample);
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
}
