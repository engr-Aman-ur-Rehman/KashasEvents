import { menu } from "@/data/menu";
import { dish } from "@/lib/dishes";
import { photos, type Photo } from "@/lib/images";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { MenuPreviewTabs, type PreviewCourse } from "./MenuPreviewTabs";

/** Six dishes per course, photographed ones first. Names must match menu.ts exactly (dish() throws if not). */
const picks: { courseId: string; dishes: [string, Photo?][] }[] = [
  {
    courseId: "starters",
    dishes: [
      ["Kashas Special Lamb Leg", photos.lambLegPilauB],
      ["Chapli Kebab", photos.chapliKebab],
      ["Papri Chaat", photos.papriChaat],
      ["Chicken Tikka"],
      ["Aloo Tikki Chaat"],
      ["Lamb Chops"],
    ],
  },
  {
    courseId: "mains",
    dishes: [["Chicken Karahi"], ["Mughlai Lamb Korma"], ["Palak Paneer"], ["Dal Makhni"], ["Lamb Kunna"], ["Nihari"]],
  },
  {
    courseId: "desserts",
    dishes: [
      ["Gulab Jamun & Ice Cream", photos.dessertGulabJamun],
      ["Kheer", photos.kheer],
      ["Gajar Halwa & Ice Cream"],
      ["Ras Malai"],
      ["Pista Falooda"],
      ["Kashas Special: Gajar Halwa, Kulfi & Cheesecake"],
    ],
  },
];

/** A teaser of the Menu Builder on cream: three course tabs, six dishes each, printed-menu styling. */
export function MenuPreview() {
  const courses: PreviewCourse[] = picks.map(({ courseId, dishes }) => {
    const course = menu.find((c) => c.id === courseId)!;
    return {
      id: course.id,
      title: course.title,
      intro: course.intro ?? null,
      dishes: dishes.map(([name, photo]) => ({ item: dish(courseId, name), photo: photo ?? null })),
    };
  });

  return (
    <Section tone="cream" aria-labelledby="preview-title">
      <div className="container-site grid gap-y-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:items-center lg:gap-x-16">
        <div>
          <h2 id="preview-title" className="text-h2">
            Build your menu, course by <em className="text-(--accent-text)">course</em>.
          </h2>
          <p className="mt-5 max-w-md text-(--fg-muted)">
            Tap the dishes you&rsquo;d like. The builder shows what&rsquo;s included, what carries a supplement and the
            rules for each course, then sends your shortlist with your enquiry or to WhatsApp.
          </p>
          <div className="mt-8 hidden lg:block">
            <Button href="/menu">Build your menu</Button>
          </div>
        </div>

        <MenuPreviewTabs courses={courses} />

        <div className="lg:hidden">
          <Button href="/menu">Build your menu</Button>
        </div>
      </div>
    </Section>
  );
}
