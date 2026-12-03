import { menu } from "@/data/menu";
import { site } from "@/data/site";
import { formatPounds, groupByCourse, hasTier, supplementPerGuest, type Selection } from "@/lib/menu-selection";
import { DietMark } from "@/components/ui/DietMark";
import { GoldRule } from "@/components/ui/GoldRule";
import { Wordmark } from "@/components/ui/Wordmark";

/**
 * The shortlist as a printed menu card: the wordmark, then each course
 * centred under a short gold rule, as on the client's printed menu.
 * Hidden on screen; it is the only thing on the page when printing.
 */
export function MenuCard({ selection }: { selection: Selection }) {
  const groups = groupByCourse(menu, selection);
  const supplement = supplementPerGuest(menu, selection);
  return (
    <div className="menu-card mx-auto hidden max-w-[150mm] border-4 border-double border-gold px-[14mm] py-[12mm] text-ink print:block">
      <div className="flex flex-col items-center text-center">
        <Wordmark size="lg" />
        <p className="mt-6 font-display text-[16pt] italic">Our menu</p>
      </div>
      {groups.map(({ course, items }) => (
        <section key={course.id} className="mt-9 break-inside-avoid text-center">
          <h2 className="font-display text-[18pt] leading-tight font-bold">{course.title}</h2>
          <GoldRule className="my-3" />
          <ul className="space-y-1.5 text-[11.5pt]">
            {items.map((item) => (
              <li key={item.id} className="flex items-center justify-center gap-2">
                <DietMark diet={item.diet} size={13} />
                <span>{item.name}</span>
                {item.tier === "exclusive" && item.price !== undefined ? (
                  <span className="text-[9.5pt] text-gold-deep">+{formatPounds(item.price)} pp</span>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ))}
      <div className="mx-auto mt-12 max-w-[110mm] break-inside-avoid border-t border-gold pt-5 text-center text-[9.5pt] text-ink-soft">
        {supplement > 0 ? (
          <p className="font-semibold text-ink">
            Exclusive selections: +{formatPounds(supplement)} per guest (indicative)
          </p>
        ) : null}
        {hasTier(menu, selection, "onRequest") ? <p>Live stations and sajji: price on request</p> : null}
        <p className="mt-1">
          Every menu is finalised at a private tasting. Leaf: vegetarian. Chicken leg: non-vegetarian.
        </p>
        <p className="mt-3 tracking-[0.2em] uppercase">{site.url.replace(/^https?:\/\//, "")}</p>
      </div>
    </div>
  );
}
