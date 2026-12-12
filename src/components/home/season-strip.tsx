import { ForestImage } from "@/components/ui/forest-image";
import { seasons } from "@/content/seasons";
import { cn } from "@/lib/utils";

type SeasonId = (typeof seasons)[number]["id"];

const months: { label: string; name: string; season: SeasonId }[] = [
  { label: "Jan", name: "January", season: "peak" },
  { label: "Feb", name: "February", season: "peak" },
  { label: "Mar", name: "March", season: "summer" },
  { label: "Apr", name: "April", season: "summer" },
  { label: "May", name: "May", season: "summer" },
  { label: "Jun", name: "June", season: "monsoon" },
  { label: "Jul", name: "July", season: "monsoon" },
  { label: "Aug", name: "August", season: "monsoon" },
  { label: "Sep", name: "September", season: "monsoon" },
  { label: "Oct", name: "October", season: "peak" },
  { label: "Nov", name: "November", season: "peak" },
  { label: "Dec", name: "December", season: "peak" },
];

export const seasonColor: Record<SeasonId, string> = {
  peak: "bg-spice-400",
  monsoon: "bg-moss-500",
  summer: "bg-clay-400",
};

const seasonById = Object.fromEntries(seasons.map((season) => [season.id, season])) as Record<
  SeasonId,
  (typeof seasons)[number]
>;

/** Compact month bar, used on Plan your visit */
export function MonthBar({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden>
      <div className="flex gap-1">
        {months.map((month) => (
          <div key={month.label} className="flex flex-1 flex-col items-center gap-2">
            <span className={cn("h-2 w-full rounded-full", seasonColor[month.season])} />
            <span className="text-[0.7rem] text-forest-900/55">{month.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Tall full-width month strip; hovering a month shows that season's mood */
function MonthStrip({ className }: { className?: string }) {
  return (
    <ol aria-label="Seasons through the year" className={cn("flex gap-1 md:gap-1.5", className)}>
      {months.map((month, index) => {
        const season = seasonById[month.season];
        const edge =
          index < 2
            ? "left-0"
            : index > 9
              ? "right-0"
              : cn(index < 6 ? "left-0" : "right-0", "md:right-auto md:left-1/2 md:-translate-x-1/2");
        return (
          <li key={month.label} className="group relative flex flex-1 flex-col items-center gap-3">
            <span
              className={cn(
                "h-20 w-full rounded-full opacity-80 transition-[opacity,transform] duration-300 group-hover:-translate-y-1 group-hover:opacity-100 md:h-32",
                seasonColor[month.season],
              )}
            />
            <span className="text-[0.7rem] tracking-wide text-forest-900/60 uppercase md:text-xs">{month.label}</span>
            <span className="sr-only">
              {month.name}: {season.name}
            </span>
            <span
              aria-hidden
              className={cn(
                "pointer-events-none absolute bottom-full z-10 mb-3 w-48 rounded-2xl md:w-56 bg-forest-900 p-4 text-left text-mist-50 opacity-0 shadow-lift transition-opacity duration-300 group-hover:opacity-100",
                edge,
              )}
            >
              <span className="block font-display text-base italic">
                {month.name} · {season.name}
              </span>
              <span className="mt-1 block text-sm leading-snug text-mist-50/75">{season.short}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export function SeasonStrip({ detailed = false }: { detailed?: boolean }) {
  return (
    <div>
      <MonthStrip className="mb-14 md:mb-20" />
      <ul className="grid gap-6 md:grid-cols-3 md:gap-(--site-gap)">
        {seasons.map((season) => (
          <li key={season.id} className="group img-zoom overflow-hidden rounded-[1.75rem] bg-white/50">
            <ForestImage
              slot={season.image}
              className="aspect-[16/10]"
              sizes="(min-width: 768px) 33vw, 100vw"
            />
            <div className="p-6 md:p-8">
              <p className="flex items-center gap-2.5 font-display text-lg text-forest-900/70 italic">
                <span aria-hidden className={cn("size-2.5 rounded-full", seasonColor[season.id])} />
                {season.name}
              </p>
              <h3 className="mt-2 font-display text-2xl leading-tight text-forest-900 md:text-3xl">{season.months}</h3>
              <p className="mt-3 leading-relaxed text-forest-900/75">{detailed ? season.summary : season.short}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
