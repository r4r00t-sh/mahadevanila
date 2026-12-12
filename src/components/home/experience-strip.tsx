"use client";

import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Container } from "@/components/layout/container";
import { railStyle } from "@/components/home/rail";
import { ForestImage } from "@/components/ui/forest-image";
import { experiences } from "@/content/experiences";

export function ExperienceStrip() {
  const scroller = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const [edges, setEdges] = useState({ start: true, end: false });

  const sync = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const ratio = max > 0 ? el.scrollLeft / max : 1;
    bar.current?.style.setProperty("--scroll-progress", String(Math.max(0.08, ratio)));
    const start = el.scrollLeft <= 4;
    const end = el.scrollLeft >= max - 4;
    setEdges((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync]);

  function step(direction: 1 | -1) {
    const el = scroller.current;
    const card = el?.querySelector<HTMLElement>("[data-card]");
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <div style={railStyle}>
      <div
        ref={scroller}
        onScroll={sync}
        role="region"
        aria-label="Experiences — scroll sideways for more"
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-(--rail-inset) pb-2 [scroll-padding-inline:var(--rail-inset)] [scrollbar-width:none] md:gap-6 [&::-webkit-scrollbar]:hidden"
      >
        {experiences.map((experience, index) => (
          <Link
            key={experience.id}
            data-card
            href={`/experiences#${experience.id}`}
            className="group img-zoom relative aspect-[5/4] w-[78vw] shrink-0 snap-start rounded-2xl sm:aspect-[3/4] sm:w-[46vw] sm:rounded-[1.75rem] md:aspect-[4/5] md:w-[38vw] lg:w-[clamp(20rem,23vw,26.25rem)]"
          >
            <ForestImage
              slot={experience.image}
              className="absolute inset-0"
              sizes="(min-width: 1024px) 420px, (min-width: 768px) 38vw, (min-width: 640px) 46vw, 78vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-forest-900/90 via-forest-900/20 to-transparent transition-colors duration-500 group-hover:from-forest-900/95 group-hover:via-forest-900/45" />
            <div className="absolute inset-x-0 top-0 h-24 bg-linear-to-b from-forest-900/35 to-transparent" />
            <span className="absolute top-5 left-5 font-display text-sm text-mist-50/80 tabular-nums md:top-6 md:left-6">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="absolute inset-x-0 bottom-0 p-6 text-mist-50 md:p-7">
              <h3 className="font-display text-2xl leading-tight text-balance md:text-[1.75rem]">{experience.title}</h3>
              <div className="grid transition-[grid-template-rows,opacity] duration-500 ease-out [@media(hover:hover)]:grid-rows-[0fr] [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:grid-rows-[1fr] [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:grid-rows-[1fr] [@media(hover:hover)]:group-focus-visible:opacity-100">
                <div className="overflow-hidden">
                  <p className="pt-3 text-[0.95rem] leading-relaxed text-mist-50/85">{experience.short}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-spice-300">
                    Discover <ArrowRight aria-hidden className="size-4" />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <Container className="mt-4 hidden items-center gap-6 md:mt-10 md:flex">
        <div className="relative h-px flex-1 bg-forest-900/15">
          <span ref={bar} aria-hidden className="scroll-progress absolute inset-0 bg-clay-500" />
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={edges.start}
            aria-label="Previous experiences"
            className="flex size-12 items-center justify-center rounded-full border border-forest-900/20 text-forest-900 transition-colors hover:border-forest-900/40 hover:bg-forest-900/5 disabled:opacity-35"
          >
            <ArrowLeft aria-hidden className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={edges.end}
            aria-label="Next experiences"
            className="flex size-12 items-center justify-center rounded-full border border-forest-900/20 text-forest-900 transition-colors hover:border-forest-900/40 hover:bg-forest-900/5 disabled:opacity-35"
          >
            <ArrowRight aria-hidden className="size-4" />
          </button>
        </div>
      </Container>
    </div>
  );
}
