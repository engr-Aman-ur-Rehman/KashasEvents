import { statSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { DietMark } from "@/components/ui/DietMark";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { MenuBuilder } from "@/components/menu/MenuBuilder";

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: "Build your menu",
    description:
      "Build your Asian wedding or event catering menu course by course: chaat, kebabs, karahi, biryani, live stations, desserts and chai, with vegetarian options in every course.",
    path: "/menu",
  });
}

const PDF = "/downloads/kashas-menu.pdf";

/** "9.7 MB", read from the file at build time so the label never drifts. */
function pdfSize() {
  try {
    const mb = statSync(join(process.cwd(), "public", PDF)).size / (1024 * 1024);
    return `${mb.toFixed(1)} MB`;
  } catch {
    return null;
  }
}

export default function MenuPage() {
  const size = pdfSize();
  return (
    <main id="main" tabIndex={-1}>
      <Section tone="parchment" padded={false} className="pt-9 pb-8 md:pt-16 md:pb-12 print:hidden">
        <div className="container-site grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
          <div>
            <h1 className="max-w-3xl text-h1">
              Build your menu, course by <em className="text-(--accent-text)">course</em>.
            </h1>
            <p className="mt-4 max-w-xl text-(--fg-muted) md:mt-5 md:text-lede">
              Tap the dishes you&rsquo;d like. Standard dishes are included; exclusive selections add a small supplement
              per guest. Every menu is finalised with you at a private tasting.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 lg:flex-col lg:items-end lg:gap-4">
            <p className="flex gap-5 text-small">
              <DietMark diet="veg" showLabel />
              <DietMark diet="non-veg" showLabel />
            </p>
            <a
              href={PDF}
              download
              className="link-gold inline-flex min-h-11 items-center gap-2 text-small font-medium text-(--fg)"
            >
              <Icon name="download" width={18} height={18} className="text-(--accent-text)" />
              Download the full menu
              <span className="text-(--fg-muted)">(PDF{size ? `, ${size}` : ""})</span>
            </a>
          </div>
        </div>
      </Section>
      <MenuBuilder />
    </main>
  );
}
