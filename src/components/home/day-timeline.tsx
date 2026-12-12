"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef, useState } from "react";
import { Container, Prose } from "@/components/layout/container";
import { cn } from "@/lib/utils";

type Moment = {
  label: string;
  title: string;
  text: string;
  /** Animated backdrop, top and bottom of the gradient */
  sky: [string, string];
  ink: string;
  /** Static card tone for small screens and reduced motion */
  tone: string;
};

const moments: Moment[] = [
  {
    label: "Dawn",
    title: "Birdsong and drifting mist",
    text: "Wake up to the gentle music of nature and misty mountain views from your bamboo hut.",
    sky: ["#e9dcc0", "#e4ebd9"],
    ink: "#0f2a1e",
    tone: "max-lg:bg-[#ede3cb] max-lg:text-forest-900 motion-reduce:bg-[#ede3cb] motion-reduce:text-forest-900",
  },
  {
    label: "Morning",
    title: "Out on the trails",
    text: "Walk the untouched southern Western Ghats with local naturalists, or stroll through groves of pepper, cloves and coffee.",
    sky: ["#f6f5ee", "#e4ebd9"],
    ink: "#0f2a1e",
    tone: "max-lg:bg-sage-100 max-lg:text-forest-900 motion-reduce:bg-sage-100 motion-reduce:text-forest-900",
  },
  {
    label: "Midday",
    title: "A dip in forest water",
    text: "Follow crystal-clear streams to hidden cascades, or cool off in the natural-water swimming pool.",
    sky: ["#e4ebd9", "#cbd8c0"],
    ink: "#0f2a1e",
    tone: "max-lg:bg-sage-200 max-lg:text-forest-900 motion-reduce:bg-sage-200 motion-reduce:text-forest-900",
  },
  {
    label: "Afternoon",
    title: "Hands in the soil",
    text: "Try chemical-free farming and meet the animals at the estate dairy — a favourite with kids.",
    sky: ["#efe0b8", "#e4b85c"],
    ink: "#0f2a1e",
    tone: "max-lg:bg-spice-300 max-lg:text-forest-900 motion-reduce:bg-spice-300 motion-reduce:text-forest-900",
  },
  {
    label: "Dusk",
    title: "Homestyle dinner",
    text: "Authentic South Indian cooking, vegetarian and non-vegetarian, made with fresh local ingredients.",
    sky: ["#c78452", "#5a4632"],
    ink: "#f6f5ee",
    tone: "max-lg:bg-bark-700 max-lg:text-mist-50 motion-reduce:bg-bark-700 motion-reduce:text-mist-50",
  },
  {
    label: "Night",
    title: "Around the fire",
    text: "Starlit skies, crackling flames, and unhurried conversations to close out the day.",
    sky: ["#163528", "#0f2a1e"],
    ink: "#f6f5ee",
    tone: "max-lg:bg-forest-900 max-lg:text-mist-50 motion-reduce:bg-forest-900 motion-reduce:text-mist-50",
  },
];

const stops = moments.map((_, i) => i / (moments.length - 1));

export function DayTimeline() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const top = useTransform(scrollYProgress, stops, moments.map((m) => m.sky[0]));
  const bottom = useTransform(scrollYProgress, stops, moments.map((m) => m.sky[1]));
  const ink = useTransform(scrollYProgress, stops, moments.map((m) => m.ink));
  const backdrop = useMotionTemplate`linear-gradient(180deg, ${top}, ${bottom})`;

  // Sun travels a half-circle arc from left horizon to right horizon
  const sunX = useTransform(scrollYProgress, (v) => 20 + 160 * v);
  const sunY = useTransform(scrollYProgress, (v) => 100 - Math.sin(Math.PI * v) * 80);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(moments.length - 1, Math.max(0, Math.round(v * (moments.length - 1))));
    setActive((prev) => (prev === next ? prev : next));
  });

  return (
    <section ref={ref} id="day" aria-labelledby="day-title" className="relative bg-mist-50">
      <motion.div
        aria-hidden
        style={{ backgroundImage: backdrop }}
        className="absolute inset-0 hidden motion-safe:lg:block"
      />
      <motion.div style={{ color: ink }} className="relative">
        <Container className="py-[clamp(4.5rem,8vw,8rem)] lg:grid lg:grid-cols-12 lg:gap-(--site-gap) motion-safe:lg:py-0">
          <div className="lg:col-span-5">
            <div className="max-lg:text-forest-900 motion-reduce:text-forest-900 motion-safe:lg:sticky motion-safe:lg:top-0 motion-safe:lg:flex motion-safe:lg:h-svh motion-safe:lg:flex-col motion-safe:lg:justify-center">
              <p className="mb-5 font-display text-base italic opacity-70 md:text-lg">A day in the forest</p>
              <h2 id="day-title" className="type-section font-display font-light text-balance">
                From the first light of dawn to the quiet of night
              </h2>

              <div aria-hidden className="mt-12 hidden motion-safe:lg:block">
                <svg viewBox="0 0 200 110" className="w-full max-w-sm" fill="none">
                  <path d="M20 100 A80 80 0 0 1 180 100" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="2 6" />
                  <path d="M0 100 H200" stroke="currentColor" strokeOpacity="0.3" />
                  <motion.circle cx={sunX} cy={sunY} r="9" fill="currentColor" />
                </svg>
                <p className="type-display mt-6 font-display font-light italic">{moments[active].label}</p>
              </div>
            </div>
          </div>

          <ol className="mt-12 space-y-4 lg:col-span-6 lg:col-start-7 motion-safe:lg:mt-0 motion-safe:lg:space-y-0">
            {moments.map((moment, index) => (
              <li
                key={moment.label}
                className={cn(
                  "flex max-lg:rounded-[1.75rem] max-lg:p-7 motion-reduce:rounded-[1.75rem] motion-reduce:p-8 motion-safe:lg:min-h-[90svh] motion-safe:lg:items-center",
                  moment.tone,
                )}
              >
                <div>
                  <p className="flex items-center gap-3 font-display text-lg italic opacity-70">
                    <span className="text-sm not-italic tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                    {moment.label}
                  </p>
                  <h3 className="mt-3 font-display text-[clamp(1.75rem,3vw,3rem)] leading-[1.1] font-light text-balance">
                    {moment.title}
                  </h3>
                  <Prose className="mt-4 text-lg leading-relaxed opacity-80">
                    <p>{moment.text}</p>
                  </Prose>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </motion.div>
    </section>
  );
}
