import { site } from "@/data/site";
import { emailHref, instagramHref, phoneHref, whatsappHref } from "@/lib/contact";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "@/components/ui/Icon";
import { TbcText } from "@/components/ui/TbcText";

interface Row {
  icon: IconName;
  label: string;
  href: string | null;
  value: string;
  tbc: string;
}

const rows = (withSocial: boolean): Row[] => [
  {
    icon: "phone",
    label: "Call",
    href: phoneHref,
    value: site.contact.phone,
    tbc: "Kashas Events phone number",
  },
  {
    icon: "whatsapp",
    label: "WhatsApp",
    href: whatsappHref(),
    value: "Message us on WhatsApp",
    tbc: "Kashas Events WhatsApp number",
  },
  {
    icon: "mail",
    label: "Email",
    href: emailHref,
    value: site.contact.email,
    tbc: "Kashas Events email address",
  },
  ...(withSocial
    ? [
        {
          icon: "instagram" as const,
          label: "Instagram",
          href: instagramHref,
          value: site.social.instagram,
          tbc: "Kashas Events Instagram handle",
        },
      ]
    : []),
];

/**
 * Call, WhatsApp and email (and optionally Instagram). Details the client
 * hasn't confirmed show a visible [TBC] instead of a dead link.
 */
export function ContactList({ social = false, className }: { social?: boolean; className?: string }) {
  return (
    <ul className={cn("space-y-4", className)}>
      {rows(social).map((r) => (
        <li key={r.label} className="flex items-start gap-3.5">
          <Icon name={r.icon} className="mt-0.5 shrink-0 text-(--accent-text)" />
          {/* label above value, so long values (an email address) keep the full width */}
          <span className="flex min-w-0 flex-col">
            <span className="text-[0.75rem] text-(--fg-muted)">{r.label}</span>
            {r.href ? (
              <a href={r.href} className="link-gold self-start [overflow-wrap:anywhere]">
                {r.value}
              </a>
            ) : (
              <TbcText note={r.tbc} className="self-start" />
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}
