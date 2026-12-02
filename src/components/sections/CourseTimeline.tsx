import Image from "next/image";
import type { MenuItem } from "@/data/menu";
import { dish } from "@/lib/dishes";
import { photos, type Photo } from "@/lib/images";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { DietMark } from "@/components/ui/DietMark";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Plate } from "@/components/ui/PlateFrame";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

interface Stop {
  course: string;
  /** One sensory line. Facts only from docs/CONTENT.md and src/data/menu.ts. */
  line: string;
  dishes: MenuItem[];
  photo: Photo | null;
  /** Shot to ask the client for when photo is null. */
  wanted?: string;
}

const stops: Stop[] = [
  {
    course: "Welcome drinks",
    line: "Fresh juices and mocktails on trays, waiting as your guests arrive.",
    dishes: [
      dish("welcome-drinks", "Mango Juice"),
      dish("welcome-drinks", "Classic Mojito"),
      dish("welcome-drinks", "Piña Colada"),
    ],
    photo: photos.welcomeMocktails,
  },
  {
    course: "Canapés",
    line: "Passed bites while your guests mingle.",
    dishes: [
      dish("canapes", "Veg Spring Roll"),
      dish("canapes", "Veg Cocktail Samosa"),
      dish("canapes", "Kebab Bites"),
    ],
    photo: photos.canapeSpringRollTray,
  },
  {
    course: "Starters",
    line: "Chaat bright with tamarind and mint, kebabs and tikka served hot.",
    dishes: [dish("starters", "Papri Chaat"), dish("starters", "Chapli Kebab"), dish("starters", "Chicken Tikka")],
    photo: photos.papriChaat,
  },
  {
    course: "Mains",
    line: "Slow-cooked karahis, kormas and handis, made fresh for every event.",
    dishes: [dish("mains", "Chicken Karahi"), dish("mains", "Mughlai Lamb Korma"), dish("mains", "Palak Paneer")],
    photo: photos.chefLadling,
  },
  {
    course: "Dessert",
    line: "Warm gulab jamun, and kheer scattered with pistachio.",
    dishes: [dish("desserts", "Gulab Jamun & Ice Cream"), dish("desserts", "Kheer"), dish("desserts", "Ras Malai")],
    photo: photos.kheer,
  },
  {
    course: "Chai",
    line: "Kashmiri pink chai to close the night.",
    dishes: [dish("drinks", "Pink Tea (Kashmiri Chai)"), dish("drinks", "Karak Tea"), dish("drinks", "Masala Tea")],
    photo: null,
    wanted: "Kashmiri pink chai, poured at the table", // TODO(client): chai photo (shot list)
  },
];

/** The line ends in a wisp of steam above the last cup. */
function Steam() {
  return (
    <svg
      viewBox="0 0 24 32"
      width="22"
      height="30"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      className="text-(--accent)"
    >
      <path d="M7 30c-3-4 3-6 0-10s3-6 0-10" />
      <path d="M12.5 27c-3-4 3-6 0-10s3-6 0-10" opacity="0.7" />
      <path d="M18 30c-3-4 3-6 0-10s3-6 0-10" opacity="0.45" />
    </svg>
  );
}

/**
 * "How the evening unfolds": a gold line like a table runner, with a brass
 * plate at each course. Phones: one column, line on the left, a small plate
 * beside each course. Desktop: line down the centre, sides alternating.
 */
export function CourseTimeline() {
  return (
    <Section tone="cream" aria-labelledby="timeline-title">
      <div className="container-site">
        <header className="max-w-2xl md:mx-auto md:text-center">
          <h2 id="timeline-title" className="text-h2">
            How the evening <em className="text-(--accent-text)">unfolds</em>.
          </h2>
          <p className="mt-5 text-lede text-(--fg-muted)">
            From the first welcome drink to the last cup of chai, cooked by our own chefs and served by our own team.
          </p>
        </header>

        <ol className="mt-14 md:mt-20">
          {stops.map((stop, i) => {
            const first = i === 0;
            const last = i === stops.length - 1;
            const textLeft = i % 2 === 1; // desktop only
            const large = i % 2 === 0;
            return (
              <li
                key={stop.course}
                className="relative flow-root pb-14 pl-9 md:grid md:grid-cols-[minmax(0,1fr)_6rem_minmax(0,1fr)] md:pb-0 md:pl-0"
              >
                {/* The runner: line above, node, line below */}
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 flex w-5 flex-col items-center md:static md:col-start-2 md:row-span-2 md:row-start-1 md:w-auto"
                >
                  <span className={cn("h-3.5 w-px md:h-auto md:flex-1", first ? "bg-transparent" : "bg-(--accent)")} />
                  {last ? (
                    <Steam />
                  ) : (
                    <span className="my-1 size-2.5 shrink-0 rotate-45 bg-(--accent) ring-4 ring-(--ground)" />
                  )}
                  <span className={cn("timeline-seg w-px flex-1", last ? "bg-transparent" : "bg-(--accent)")} />
                </div>

                {/* Plate. Phones: floated right, and the round shape lets the text wrap around it like a printed
                    menu. Desktop: a grid item on the opposite side of the line (float is ignored in grid). */}
                <Reveal
                  index={2}
                  className={cn(
                    "float-right mb-1 ml-3 [shape-margin:0.75rem] [shape-outside:circle(50%)_border-box] md:float-none md:m-0 md:row-span-2 md:row-start-1 md:self-center",
                    textLeft ? "md:col-start-3 md:pl-12" : "md:col-start-1 md:justify-self-end md:pr-12",
                  )}
                >
                  <div
                    className={cn("w-24 sm:w-32", large ? "md:w-[17rem] lg:w-[19rem]" : "md:w-[14rem] lg:w-[15.5rem]")}
                  >
                    {stop.photo ? (
                      <Plate>
                        <Image
                          src={stop.photo.src}
                          alt={stop.photo.alt}
                          fill
                          sizes="(min-width: 1024px) 300px, (min-width: 768px) 270px, 144px"
                          className="object-cover"
                          style={{ objectPosition: stop.photo.position }}
                        />
                      </Plate>
                    ) : (
                      <Plate finish="clay">
                        <ImagePlaceholder
                          caption={stop.wanted ?? stop.course}
                          className="items-center justify-center text-center [&>span:first-child]:hidden [&>span:last-child]:m-[18%] [&>span:last-child]:hidden md:[&>span:last-child]:block"
                        />
                      </Plate>
                    )}
                  </div>
                </Reveal>

                {/* Course name */}
                <Reveal
                  className={cn(
                    "md:row-start-1 md:self-end md:pt-14",
                    textLeft ? "md:col-start-1 md:pr-12 md:text-right" : "md:col-start-3 md:pl-12",
                  )}
                >
                  <h3 className="text-h2 leading-[1.05]">{stop.course}</h3>
                </Reveal>

                {/* Details */}
                <Reveal
                  index={1}
                  className={cn(
                    "pt-3 md:row-start-2 md:self-start md:pb-14",
                    textLeft ? "md:col-start-1 md:pr-12 md:text-right" : "md:col-start-3 md:pl-12",
                  )}
                >
                  <p className={cn("max-w-[24rem] text-(--fg-muted)", textLeft && "md:ml-auto")}>{stop.line}</p>
                  <ul className="mt-4 space-y-1.5 text-small">
                    {stop.dishes.map((d) => (
                      <li key={d.id} className={cn("flex items-center gap-2.5", textLeft && "md:justify-end")}>
                        <DietMark diet={d.diet} size={16} />
                        {d.name}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <div className="mt-6 md:mt-12 md:text-center">
          <Button href="/menu" variant="secondary">
            See the full menu
          </Button>
        </div>
      </div>
    </Section>
  );
}
