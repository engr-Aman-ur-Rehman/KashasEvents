import { dish } from "./dishes";
import { photos, type Photo } from "./images";

/**
 * Dishes with the client's own photograph, by menu id. These lead their
 * course in the Menu Builder as capsule cards; every other dish is a menu
 * line. Add a dish here as soon as its photo arrives (docs/BRAND.md).
 * dish() throws if a name no longer matches menu.ts, so the build catches it.
 */
const pairs: [courseId: string, name: string, photo: Photo][] = [
  ["canapes", "Veg Spring Roll", photos.canapeSpringRollTray],
  ["canapes", "Veg Cocktail Samosa", photos.canapeSamosaTray],
  ["starters", "Kashas Special Lamb Leg", photos.lambLegPilauB],
  ["starters", "Papri Chaat", photos.papriChaat],
  ["starters", "Chapli Kebab", photos.chapliKebab],
  ["starters", "Chicken Tikka", photos.tandoor],
  ["live-stations", "Live BBQ", photos.tandoor],
  ["desserts", "Gulab Jamun & Ice Cream", photos.dessertGulabJamun],
  ["desserts", "Kheer", photos.kheer],
];

export const dishPhotos: Record<string, Photo> = Object.fromEntries(
  pairs.map(([courseId, name, photo]) => [dish(courseId, name).id, photo]),
);
