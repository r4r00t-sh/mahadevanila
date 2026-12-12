import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container, Prose } from "@/components/layout/container";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type Stop = { label: string; code?: string; note: string; x: number; y: number; below?: boolean };

const { travel, brand } = siteConfig;
const trv = travel.airports[0];

/**
 * Stylised, not to scale. Only the TRV-to-estate total and the off-road leg are known;
 *.
 */
const stops: Stop[] = [
  { code: "TRV", label: "Thiruvananthapuram", note: "International airport", x: 100, y: 110 },
  { code: "NCJ", label: "Nagercoil Junction", note: "Primary railhead", x: 320, y: 250, below: true },
  { label: "Panagudi", note: "Access road", x: 560, y: 130 },
  { label: "Rosemiarpuram", note: "Access road", x: 780, y: 240, below: true },
  { label: "Base point", note: "Park here · estate 4x4 pickup", x: 965, y: 170, below: true },
  { label: brand.name, note: "Your forest retreat", x: 1100, y: 80 },
];

const W = 1200;
const H = 340;

function roadPath(points: Stop[]) {
  let d = `M${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const dx = (b.x - a.x) * 0.5;
    d += ` C${a.x + dx} ${a.y} ${b.x - dx} ${b.y} ${b.x} ${b.y}`;
  }
  return d;
}

const road = roadPath(stops.slice(0, -1));
const base = stops[stops.length - 2];
const estate = stops[stops.length - 1];
const trail = `M${base.x} ${base.y} c20 -6 10 -26 34 -30 s14 -24 40 -22 s20 -30 ${estate.x - base.x - 74} ${estate.y - base.y + 52}`;

export function RouteMap() {
  return (
    <section id="route" aria-labelledby="route-title" className="relative overflow-hidden bg-sage-100 py-[clamp(4.5rem,8vw,8rem)]">
      <svg
        aria-hidden
        viewBox="0 0 1440 600"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 size-full text-moss-500/15"
        fill="none"
        stroke="currentColor"
      >
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <ellipse key={i} cx="1180" cy="120" rx={120 + i * 110} ry={70 + i * 70} strokeWidth="1" />
        ))}
      </svg>

      <Container className="relative">
        <div className="site-grid items-end gap-y-8">
          <div className="col-span-12 lg:col-span-6">
            <p className="mb-5 font-display text-base text-moss-500 italic md:text-lg">How to reach</p>
            <h2 id="route-title" className="type-section font-display font-light text-balance text-forest-900">
              Tucked away, yet effortlessly connected
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <Prose className="text-lg leading-relaxed text-forest-900/75">
              <p>
                Fly into {trv.name} ({trv.code}), {trv.distance} away, or take the train to Nagercoil Junction. The
                road winds via Panagudi and Rosemiarpuram to our base point — the last {travel.offRoadKm} km is
                by 4x4.
              </p>
            </Prose>
            <Link
              href="/getting-here"
              className="link-grow mt-6 inline-flex items-center gap-2 pb-0.5 text-sm font-medium text-forest-800"
            >
              Getting here in detail
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>

        {/* Desktop map */}
        <div className="relative mt-16 hidden aspect-[1200/340] lg:block">
          <svg aria-hidden viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible" fill="none">
            <path d={road} stroke="currentColor" strokeWidth="10" strokeLinecap="round" className="text-mist-50" />
            <path
              d={road}
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="10 8"
              strokeLinecap="round"
              className="text-forest-800/60"
            />
            <path d={trail} stroke="currentColor" strokeWidth="3" strokeDasharray="1 7" strokeLinecap="round" className="text-clay-500" />
            {stops.map((stop, index) => {
              const last = index === stops.length - 1;
              return (
                <g key={stop.label}>
                  <circle cx={stop.x} cy={stop.y} r={last ? 14 : 9} className={last ? "fill-clay-500" : "fill-mist-50"} />
                  <circle
                    cx={stop.x}
                    cy={stop.y}
                    r={last ? 22 : 9}
                    strokeWidth="2"
                    stroke="currentColor"
                    className={last ? "text-clay-500/40" : "text-forest-800"}
                  />
                </g>
              );
            })}
          </svg>

          <span
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-clay-500 px-3 py-1 text-xs font-medium text-mist-50"
            style={{ left: `${((base.x + estate.x) / 2 / W) * 100}%`, top: `${((base.y + estate.y) / 2 / H) * 100 + 14}%` }}
          >
            {travel.offRoadKm} km by 4x4
          </span>

          <ol>
            {stops.map((stop, index) => (
              <li
                key={stop.label}
                className={cn(
                  "absolute w-48 -translate-x-1/2 text-center",
                  stop.below ? "translate-y-7" : "-translate-y-[calc(100%+1.75rem)]",
                )}
                style={{ left: `${(stop.x / W) * 100}%`, top: `${(stop.y / H) * 100}%` }}
              >
                <p className="font-display text-lg leading-tight text-forest-900">
                  {stop.code && <span className="mr-1.5 text-sm text-clay-600">{stop.code}</span>}
                  {stop.label}
                </p>
                <p className="mt-1 text-sm text-forest-900/60">
                  <span className="sr-only">Stop {index + 1}: </span>
                  {stop.note}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Mobile and tablet: vertical route */}
        <ol className="relative mt-12 space-y-7 before:absolute before:top-2 before:bottom-2 before:left-[0.4375rem] before:w-px before:border-l before:border-dashed before:border-forest-800/40 lg:hidden">
          {stops.map((stop, index) => {
            const last = index === stops.length - 1;
            return (
              <li key={stop.label} className="relative pl-10">
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-1.5 left-0 size-3.5 rounded-full border-2",
                    last ? "border-clay-500 bg-clay-500" : "border-forest-800 bg-sage-100",
                  )}
                />
                <p className="font-display text-lg text-forest-900">
                  {stop.code && <span className="mr-1.5 text-sm text-clay-600">{stop.code}</span>}
                  {stop.label}
                </p>
                <p className="text-sm text-forest-900/65">
                  {stop.note}
                  {last && ` — the final ${travel.offRoadKm} km by 4x4`}
                </p>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
