import { site } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { TbcText } from "@/components/ui/TbcText";

/* ── A stylised map, projected from real coordinates ───────────────────────
   Equirectangular around 51.6°N: 1° latitude = 600 units, 1° longitude =
   600 × cos(51.6°) ≈ 372.6 units. Outlines are simplified by hand from
   longitude/latitude points, so shapes and positions are true to life. */

const W = 760;
const H = 540;
const x = (lon: number) => (lon + 0.62) * 372.6;
const y = (lat: number) => (52.12 - lat) * 600;
type LL = [lon: number, lat: number];

/** Closed or open Catmull-Rom curve through the points, as cubic Béziers. */
function smooth(points: LL[], closed: boolean) {
  const p = points.map(([lon, lat]) => [x(lon), y(lat)] as const);
  const n = p.length;
  const at = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return closed ? `${d}Z` : d;
}

/** Straight segments with round joins: reads like a hand-inked map, and estuaries can't overshoot. */
function poly(points: LL[]) {
  return points.map(([lon, lat], i) => `${i ? "L" : "M"}${x(lon).toFixed(1)} ${y(lat).toFixed(1)}`).join("") + "Z";
}

/** The London–Essex border, north (Epping Forest) to south (the Thames at Rainham). Shared by both shapes. */
const border: LL[] = [
  [-0.01, 51.68],
  [0.06, 51.66],
  [0.14, 51.64],
  [0.21, 51.63],
  [0.27, 51.6],
  [0.33, 51.56],
  [0.3, 51.52],
  [0.25, 51.49],
];

/** Greater London: from the border's southern end, round by Bexley, Croydon, Kingston, Heathrow and Barnet. */
const london: LL[] = [
  ...border,
  [0.21, 51.46],
  [0.16, 51.4],
  [0.15, 51.35],
  [0.08, 51.3],
  [-0.05, 51.29],
  [-0.12, 51.3],
  [-0.22, 51.33],
  [-0.32, 51.37],
  [-0.4, 51.4],
  [-0.47, 51.43],
  [-0.51, 51.47],
  [-0.5, 51.56],
  [-0.45, 51.62],
  [-0.3, 51.67],
  [-0.18, 51.69],
  [-0.08, 51.69],
];

/** Essex: down the London border, along the Thames shore, up the coast and its estuaries, back along the Stour. */
const essex: LL[] = [
  ...border,
  [0.33, 51.47],
  [0.36, 51.455],
  [0.43, 51.47],
  [0.52, 51.51],
  [0.6, 51.52],
  [0.65, 51.54],
  [0.71, 51.53],
  [0.8, 51.53],
  [0.9, 51.56],
  [0.95, 51.6],
  [0.92, 51.62],
  [0.75, 51.62],
  [0.7, 51.63],
  [0.8, 51.645],
  [0.92, 51.66],
  [0.94, 51.7],
  [0.92, 51.735],
  [0.82, 51.73],
  [0.7, 51.72],
  [0.69, 51.735],
  [0.8, 51.75],
  [0.92, 51.77],
  [0.98, 51.78],
  [1.02, 51.8],
  [1.08, 51.79],
  [1.15, 51.79],
  [1.24, 51.83],
  [1.27, 51.85],
  [1.29, 51.87],
  [1.28, 51.94],
  [1.15, 51.95],
  [1.0, 51.955],
  [0.9, 51.96],
  [0.73, 52.04],
  [0.6, 52.07],
  [0.45, 52.09],
  [0.24, 52.04],
  [0.12, 52.0],
  [0.16, 51.88],
  [0.08, 51.79],
  [0.02, 51.74],
];

const thames: LL[] = [
  [-0.62, 51.43],
  [-0.36, 51.415],
  [-0.3, 51.41],
  [-0.305, 51.455],
  [-0.23, 51.49],
  [-0.12, 51.495],
  [-0.075, 51.506],
  [-0.04, 51.5],
  [-0.01, 51.49],
  [0.02, 51.5],
  [0.07, 51.495],
  [0.18, 51.48],
  [0.25, 51.47],
  [0.36, 51.445],
  [0.45, 51.46],
  [0.58, 51.5],
  [0.71, 51.515],
  [0.85, 51.5],
  [1.0, 51.48],
  [1.42, 51.45],
];

const kitchens = [
  { id: "romford", name: "Romford", lon: 0.183, lat: 51.577, dx: 16, dy: -14 },
  { id: "croydon", name: "Croydon", lon: -0.098, lat: 51.372, dx: 16, dy: 22 },
];

/* Labels are larger on phones (the map is drawn small there); CSS font-size is in map units. */
const label = "fill-ink font-sans font-semibold tracking-[0.3em] text-[24px] md:text-[13px]";

function AreaMap() {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Map of London and Essex, with our kitchens marked in Romford and Croydon"
      className="h-auto w-full overflow-visible"
    >
      <defs>
        <radialGradient id="reach">
          <stop offset="0" stopColor="#E3B45C" stopOpacity="0.45" />
          <stop offset="0.55" stopColor="#E3B45C" stopOpacity="0.15" />
          <stop offset="1" stopColor="#E3B45C" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g strokeLinejoin="round">
        <path d={poly(essex)} fill="#ECE3D0" stroke="#C89B3C" strokeWidth="1.2" />
        <path d={poly(london)} fill="#E4D8BE" stroke="#C89B3C" strokeWidth="1.2" />
      </g>

      {/* Soft reach round each kitchen. TODO(client): exact service radius */}
      {kitchens.map((k) => (
        <circle key={k.id} cx={x(k.lon)} cy={y(k.lat)} r="140" fill="url(#reach)" />
      ))}

      <path
        d={smooth(thames, false)}
        fill="none"
        stroke="#7F6120"
        strokeOpacity="0.6"
        strokeWidth="1.6"
        strokeDasharray="1 4.5"
        strokeLinecap="round"
      />
      <text x={x(0.5)} y={y(51.45) + 26} className="fill-ink-soft font-display text-[26px] italic md:text-[15px]">
        River Thames
      </text>

      <text x={x(-0.26)} y={y(51.58)} textAnchor="middle" className={label}>
        LONDON
      </text>
      <text x={x(0.66)} y={y(51.88)} textAnchor="middle" className={label}>
        ESSEX
      </text>

      {kitchens.map((k) => {
        const cx = x(k.lon);
        const cy = y(k.lat);
        return (
          <g key={k.id}>
            <circle cx={cx} cy={cy} r="11" fill="#F6F0E4" stroke="#C89B3C" strokeWidth="1.2" />
            <rect x={cx - 4} y={cy - 4} width="8" height="8" transform={`rotate(45 ${cx} ${cy})`} fill="#8E2F23" />
            <text x={cx + k.dx} y={cy + k.dy} className="fill-ink font-display text-[34px] font-bold md:text-[21px]">
              {k.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Where we cater: London and Essex, served from two kitchens. */
export function ServiceArea() {
  return (
    <Section tone="parchment" aria-labelledby="area-title" className="pb-[calc(var(--spacing-section)+1rem)]">
      <div className="container-site grid items-center gap-y-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-x-16">
        <div>
          <h2 id="area-title" className="text-h2">
            Across London and <em className="text-(--accent-text)">Essex</em>.
          </h2>
          <p className="mt-5 max-w-md text-(--fg-muted)">
            Two kitchens, in Romford and Croydon, so our team can reach marquees, homes, halls and offices across{" "}
            {site.areaServed.join(" and ")}.
          </p>
          <p className="mt-4 text-small text-(--fg-muted)">
            Travel area and charges <TbcText note="Exact service radius and travel charges" />
          </p>
          <ul className="mt-8 space-y-4 border-t border-(--line) pt-6">
            {site.offices.map((o) => (
              <li key={o.id} className="text-small">
                <span className="block font-display text-[1.125rem] font-semibold">{o.town}</span>
                <span className="text-(--fg-muted)">
                  {o.street}, <span className="whitespace-nowrap">{o.postcode}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <AreaMap />
      </div>
    </Section>
  );
}
