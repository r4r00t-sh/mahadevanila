"use client";

import Link from "next/link";
import { useState } from "react";
import { Container, Prose } from "@/components/layout/container";
import { ForestImage } from "@/components/ui/forest-image";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/config/site";

const stats: { value: string; label?: string }[] = [
  { value: `${siteConfig.travel.offRoadKm} km`, label: "off-road" },
  { value: "20–30°C", label: "Oct–Feb" },
  { value: "Waterfalls" },
  { value: "Bamboo huts" },
  { value: "Open all year" },
];

export function IntroRetreat() {
  const [more, setMore] = useState(false);

  return (
    <section id="retreat" aria-labelledby="retreat-title" className="relative z-0 overflow-hidden bg-mist-50">
      {/* Top padding clears the overlapping booking bar */}
      <Container className="relative pt-6 pb-8 md:pt-[clamp(5rem,9vw,9rem)] md:pb-[clamp(4rem,8vw,8rem)]">
        <p
          aria-hidden
          className="absolute top-[clamp(5rem,9vw,9rem)] left-[calc(var(--site-pad)/2)] hidden -translate-x-1/2 rotate-180 text-xs tracking-[0.3em] whitespace-nowrap text-moss-500 uppercase [writing-mode:vertical-rl] xl:block"
        >
          Southern Western Ghats — Kanyakumari
        </p>

        <div className="site-grid items-center gap-y-5 md:gap-y-16">
          <div className="col-span-12 lg:col-span-6">
            <p className="mb-2 font-display text-sm text-moss-500 italic md:mb-6 md:text-lg">
              Kanyakumari district, Tamil Nadu
            </p>
            <h2
              id="retreat-title"
              className="font-display text-[clamp(1.55rem,5.5vw,3.75rem)] leading-[1.12] font-light text-balance text-forest-900 md:type-section"
            >
              <span className="md:hidden">
                A sanctuary where emerald hills meet untouched tropical wilderness.
              </span>
              <span className="hidden md:inline">
                Tucked away at the lush southern tip of the Western Ghats, {siteConfig.brand.name} is a timeless
                sanctuary where emerald hills meet untouched tropical wilderness.
              </span>
            </h2>
            <Prose className="mt-4 space-y-5 text-base leading-relaxed text-forest-900/75 md:mt-10 md:text-lg">
              <p className={more ? "" : "line-clamp-2 md:line-clamp-none"}>
                Surrounded by misty spice plantations, whispering bamboo groves, and the rich biodiversity of South
                India&apos;s oldest mountain range, the retreat offers a rare escape into pure tranquility.
              </p>
              <p className={more ? "block" : "hidden md:block"}>
                Whether you are seeking a romantic hideaway beneath a canopy of stars or a screen-free nature
                adventure for the whole family, come slow down, breathe in the scent of rain-washed earth and wild
                blooms, and feel the soulful rhythm of the forest.
              </p>
            </Prose>
            <button
              type="button"
              className="mt-2 text-sm font-medium text-forest-800 underline-offset-2 hover:underline md:hidden"
              aria-expanded={more}
              onClick={() => setMore((v) => !v)}
            >
              {more ? "Show less" : "Read more"}
            </button>
            <p className="mt-4 md:mt-8">
              <Link
                href="/about"
                className="text-sm font-medium text-forest-800 underline decoration-moss-500/40 underline-offset-4 hover:decoration-clay-500"
              >
                About the retreat
              </Link>
            </p>
          </div>

          <div className="relative col-span-12 pb-0 sm:pb-16 lg:col-span-6 lg:col-start-7 lg:pb-28">
            <Reveal className="ml-auto w-full sm:w-[82%] lg:w-[78%]">
              <ForestImage
                slot="retreatHills"
                className="organic-arch aspect-[16/10] sm:aspect-[3/4]"
                sizes="(min-width: 1024px) 40vw, 92vw"
              />
            </Reveal>
            <Reveal delay={0.15} className="absolute bottom-0 left-0 hidden w-[46%] sm:block lg:w-[42%]">
              <ForestImage
                slot="canopyMorning"
                className="organic-mask aspect-square ring-8 ring-mist-50"
                sizes="(min-width: 1024px) 20vw, 46vw"
              />
            </Reveal>
          </div>
        </div>
      </Container>

      {/* Mobile: compact 2×2 stats; desktop: full strip */}
      <div className="bg-forest-900 text-mist-50">
        <Container>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-3 py-5 md:hidden">
            {stats.slice(0, 4).map((stat) => (
              <li key={stat.value} className="rounded-xl bg-white/5 px-3 py-2.5">
                <span className="font-display text-lg leading-none font-light">{stat.value}</span>
                {stat.label && <span className="mt-1 block text-[0.7rem] text-mist-50/65">{stat.label}</span>}
              </li>
            ))}
          </ul>
          <ul className="hidden flex-wrap items-baseline justify-between gap-x-10 gap-y-6 py-10 sm:flex md:py-10">
            {stats.map((stat, index) => (
              <li key={stat.value} className="flex items-baseline gap-2 sm:gap-3">
                {index > 0 && (
                  <span aria-hidden className="mr-4 hidden text-spice-300 lg:inline">
                    ·
                  </span>
                )}
                <span className="font-display text-[clamp(1.2rem,2.2vw,2.25rem)] leading-none font-light">
                  {stat.value}
                </span>
                {stat.label && <span className="text-xs text-mist-50/65 sm:text-sm">{stat.label}</span>}
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
