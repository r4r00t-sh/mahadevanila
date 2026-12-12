"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useId, useState, type KeyboardEvent } from "react";
import { Container, Prose } from "@/components/layout/container";
import { railStyle } from "@/components/home/rail";
import { buttonVariants } from "@/components/ui/button";
import { ForestImage } from "@/components/ui/forest-image";
import type { ImageSlot } from "@/config/images";
import { cn } from "@/lib/utils";

type Audience = {
  id: string;
  label: string;
  title: string;
  body: string;
  image: ImageSlot;
  detail: ImageSlot;
  /**.ts until the client confirms */
  amenities: string[];
};

const audiences: Audience[] = [
  {
    id: "couples",
    label: "Couples",
    title: "Cozy privacy for two",
    body: "A romantic hideaway beneath a canopy of stars. Wake up to the rustle of leaves and misty mountain views, with nothing between you and the forest.",
    image: "hutExterior",
    detail: "hutInterior",
    amenities: ["Handcrafted bamboo hut", "Forest views", "Screen-free stay"],
  },
  {
    id: "families",
    label: "Families",
    title: "Spacious comfort for families",
    body: "A screen-free nature adventure for the whole family. Settle in, then head out for a plantation walk, the estate dairy, and stories around the campfire.",
    image: "hutFamily",
    detail: "canopyMorning",
    amenities: ["Handcrafted bamboo hut", "Forest views", "Room for two children"],
  },
];

export function StayTeaser() {
  const id = useId();
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const current = audiences[active];
  const fade = reduce
    ? { initial: false as const, animate: { opacity: 1 }, exit: { opacity: 1 }, transition: { duration: 0 } }
    : {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
      };

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = (active + (event.key === "ArrowRight" ? 1 : -1) + audiences.length) % audiences.length;
    setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }

  return (
    <section id="stay" aria-labelledby="stay-title" style={railStyle} className="relative overflow-hidden bg-sage-100">
      <Container className="py-8 md:py-[clamp(4.5rem,8vw,8rem)]">
        <div className="site-grid items-center gap-y-5 md:gap-y-14">
          <div className="relative col-span-12 -mx-[var(--site-pad)] lg:col-span-7 lg:mr-0 lg:-ml-[var(--rail-inset)]">
            <div className="relative aspect-[2/1] overflow-hidden md:aspect-[4/3] lg:aspect-auto lg:h-[min(82svh,52rem)] lg:rounded-r-[8rem]">
              <AnimatePresence initial={false}>
                <motion.div key={current.image} className="absolute inset-0" {...fade}>
                  <ForestImage slot={current.image} className="h-full w-full" sizes="(min-width: 1024px) 60vw, 100vw" />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="absolute right-[var(--site-pad)] -bottom-10 hidden w-[34%] overflow-hidden rounded-[2rem] ring-8 ring-sage-100 sm:block lg:right-[-12%] lg:bottom-16 lg:w-[30%]">
              <div className="relative aspect-[4/5]">
                <AnimatePresence initial={false}>
                  <motion.div key={current.detail} className="absolute inset-0" {...fade}>
                    <ForestImage slot={current.detail} className="h-full w-full" sizes="(min-width: 1024px) 18vw, 34vw" />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <p className="mb-2 font-display text-sm text-moss-500 italic md:mb-5 md:text-lg">Bamboo huts in the canopy</p>
            <h2 id="stay-title" className="font-display text-[clamp(1.65rem,5.5vw,3.75rem)] leading-[1.1] font-light text-balance text-forest-900 md:type-section">
              Stay among the trees
            </h2>

            <div role="tablist" aria-label="Who is staying" className="mt-4 inline-flex rounded-full bg-mist-50 p-1 md:mt-10 md:p-1.5">
              {audiences.map((audience, index) => {
                const selected = index === active;
                return (
                  <button
                    key={audience.id}
                    id={`${id}-tab-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`${id}-panel`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(index)}
                    onKeyDown={onTabKey}
                    className={cn(
                      "min-h-11 rounded-full px-5 py-2 text-sm font-medium transition-colors md:px-6 md:py-2.5",
                      selected ? "bg-forest-900 text-mist-50" : "text-forest-900/70 hover:text-forest-900",
                    )}
                  >
                    {audience.label}
                  </button>
                );
              })}
            </div>

            <div
              id={`${id}-panel`}
              role="tabpanel"
              aria-labelledby={`${id}-tab-${active}`}
              className="mt-4 min-h-0 md:mt-8 md:min-h-[17rem]"
            >
              <h3 className="font-display text-lg leading-tight text-forest-900 md:text-3xl">{current.title}</h3>
              <Prose className="mt-2 text-base leading-relaxed text-forest-900/75 md:mt-4 md:text-lg">
                <p className="line-clamp-2 md:line-clamp-none">{current.body}</p>
              </Prose>
              <ul className="mt-4 hidden flex-wrap gap-2 md:mt-7 md:flex" aria-label="Hut features">
                {current.amenities.map((amenity) => (
                  <li
                    key={amenity}
                    className="rounded-full border border-forest-900/15 bg-mist-50/60 px-4 py-2 text-sm text-forest-900"
                  >
                    {amenity}
                  </li>
                ))}
              </ul>
            </div>

            <Prose className="mt-8 hidden leading-relaxed text-forest-900/70 md:block">
              <p>
                Designed to blend seamlessly with the surrounding wilderness, our eco-friendly stays bring you closer
                to nature without leaving comfort behind.
              </p>
            </Prose>
            <Link href="/stay" className={cn(buttonVariants({ variant: "outline", size: "sm" }), "mt-4 md:mt-8 md:h-auto md:px-6 md:text-base")}>
              Explore the huts
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
