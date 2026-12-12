import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container, Prose } from "@/components/layout/container";
import { siteConfig } from "@/config/site";

/** Brochure page 13 — only the species named there */
const neighbours: { name: string; shape: ReactNode }[] = [
  {
    name: "Wild elephants",
    shape: (
      <>
        <ellipse cx="70" cy="38" rx="32" ry="22" />
        <circle cx="38" cy="30" r="16" />
        <ellipse cx="48" cy="32" rx="10" ry="15" />
        <path d="M26 34c-7 10-8 22-4 34h6c-2-10-1-19 5-27Z" />
        <rect x="46" y="50" width="11" height="24" rx="3" />
        <rect x="60" y="52" width="11" height="22" rx="3" />
        <rect x="80" y="52" width="11" height="22" rx="3" />
        <rect x="92" y="48" width="10" height="26" rx="3" />
        <path d="M101 32c6 6 7 14 5 22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </>
    ),
  },
  {
    name: "Tigers",
    shape: (
      <>
        <ellipse cx="64" cy="42" rx="32" ry="13" />
        <circle cx="28" cy="36" r="11" />
        <circle cx="22" cy="26" r="3.5" />
        <circle cx="32" cy="25" r="3.5" />
        <rect x="36" y="46" width="7" height="24" rx="3" />
        <rect x="48" y="48" width="7" height="22" rx="3" />
        <rect x="78" y="46" width="7" height="24" rx="3" />
        <rect x="88" y="44" width="7" height="26" rx="3" />
        <path d="M94 38c12-2 16 8 20 16" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </>
    ),
  },
  {
    name: "Leopards",
    shape: (
      <>
        <path d="M8 52h104" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="60" cy="42" rx="30" ry="9" />
        <circle cx="26" cy="38" r="9" />
        <circle cx="21" cy="30" r="3" />
        <circle cx="30" cy="29" r="3" />
        <rect x="34" y="44" width="6" height="10" rx="3" />
        <rect x="76" y="44" width="6" height="10" rx="3" />
        <path d="M88 44c6 8 4 18 8 28" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      </>
    ),
  },
  {
    name: "Sloth bears",
    shape: (
      <>
        <path d="M26 58c-2-18 12-32 36-32 22 0 40 12 40 30v16h-10l-2-12H72l-2 12H60l-2-12H44l-2 12H32Z" />
        <circle cx="26" cy="46" r="12" />
        <ellipse cx="14" cy="51" rx="8" ry="5" />
        <circle cx="24" cy="34" r="4" />
      </>
    ),
  },
  {
    name: "Sambar deer",
    shape: (
      <>
        <ellipse cx="68" cy="40" rx="26" ry="11" />
        <path d="M46 38 36 16l8-2 10 22Z" />
        <ellipse cx="34" cy="16" rx="9" ry="6" />
        <path
          d="M38 10 34 0M38 6l6-4M30 10l-6-8M28 6l-6 0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <rect x="48" y="46" width="4.5" height="28" rx="2" />
        <rect x="56" y="47" width="4.5" height="27" rx="2" />
        <rect x="80" y="46" width="4.5" height="28" rx="2" />
        <rect x="88" y="44" width="4.5" height="30" rx="2" />
      </>
    ),
  },
  {
    name: "Nilgiri langurs",
    shape: (
      <>
        <path d="M14 26h92" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="54" cy="44" rx="13" ry="17" />
        <circle cx="54" cy="20" r="9" />
        <path d="M44 34 36 26M64 34l8-8" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        <path d="M62 58c14 4 20-6 24 18" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </>
    ),
  },
  {
    name: "Wild hares",
    shape: (
      <>
        <ellipse cx="62" cy="54" rx="24" ry="15" />
        <circle cx="38" cy="44" r="10" />
        <ellipse cx="38" cy="22" rx="4" ry="14" transform="rotate(-12 38 22)" />
        <ellipse cx="46" cy="24" rx="4" ry="13" transform="rotate(10 46 24)" />
        <circle cx="87" cy="48" r="5" />
        <rect x="40" y="62" width="10" height="8" rx="3" />
      </>
    ),
  },
  {
    name: "Indian hornbills",
    shape: (
      <>
        <path d="M30 60h80" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="64" cy="42" rx="20" ry="12" transform="rotate(-20 64 42)" />
        <circle cx="44" cy="28" r="8" />
        <path d="M37 27C24 27 13 33 8 42c10-4 20-6 29-9Z" />
        <path d="M38 22c-8-4-16-2-20 4 8-2 14-2 20 0Z" />
        <path d="M78 48 106 66l-4 6-28-18Z" />
      </>
    ),
  },
  {
    name: "Emerald doves",
    shape: (
      <>
        <path d="M20 66h84" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="62" cy="48" rx="18" ry="12" />
        <circle cx="44" cy="38" r="7" />
        <path d="M37 37 31 40l6 2Z" />
        <path d="M78 44 96 40l-2 8-16 4Z" />
        <path d="M58 60v6M66 60v6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
  },
];

export function WildlifeStrip() {
  const mobileAnimals = neighbours.slice(0, 5);

  return (
    <section id="wildlife" aria-labelledby="wildlife-title" className="relative bg-mist-50 py-8 md:py-[clamp(4.5rem,8vw,8rem)]">
      <Container>
        <div className="site-grid items-end gap-y-3 md:gap-y-8">
          <div className="col-span-12 lg:col-span-6">
            <p className="mb-2 font-display text-sm text-moss-500 italic md:mb-5 md:text-lg">Living harmony</p>
            <h2
              id="wildlife-title"
              className="font-display text-[clamp(1.5rem,5.5vw,3.75rem)] leading-[1.1] font-light text-balance text-forest-900 md:type-section"
            >
              Neighbours of the forest
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <Prose className="hidden text-lg leading-relaxed text-forest-900/75 md:block">
              <p>
                Sitting right along the edge of the untamed southern Western Ghats, {siteConfig.brand.name} borders a
                thriving wildlife corridor. Lucky early risers may catch glimpses — or spot the fresh tracks — of these
                wild neighbours.
              </p>
            </Prose>
            <Link
              href="/wildlife-safety"
              className="link-grow mt-3 inline-flex items-center gap-2 pb-0.5 text-sm font-medium text-forest-800 md:mt-6"
            >
              Wildlife safety &amp; forest etiquette
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>

        {/* Mobile: swipeable row of 5 */}
        <ul className="mt-4 flex snap-x snap-mandatory gap-2 overflow-x-auto pb-1 [scrollbar-width:none] md:hidden [&::-webkit-scrollbar]:hidden">
          {mobileAnimals.map((animal) => (
            <li
              key={animal.name}
              className="flex w-[38%] shrink-0 snap-start flex-col items-center gap-1.5 rounded-xl border border-forest-900/10 bg-white px-2 py-3 text-center"
            >
              <svg aria-hidden viewBox="0 0 120 80" className="h-10 w-full text-forest-800/80" fill="currentColor">
                {animal.shape}
              </svg>
              <span className="text-[0.7rem] leading-snug text-forest-900/75">{animal.name}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-14 hidden grid-cols-3 border-t border-l border-forest-900/10 sm:grid-cols-5 md:grid lg:mt-20 xl:grid-cols-9">
          {neighbours.map((animal) => (
            <li
              key={animal.name}
              className="group flex flex-col items-center gap-4 border-r border-b border-forest-900/10 px-3 py-8 text-center md:py-10"
            >
              <svg
                aria-hidden
                viewBox="0 0 120 80"
                className="h-14 w-full text-forest-800/80 transition-[color,transform] duration-500 group-hover:-translate-y-1 group-hover:text-clay-500 md:h-16"
                fill="currentColor"
              >
                {animal.shape}
              </svg>
              <span className="text-sm leading-snug text-forest-900/75">{animal.name}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
