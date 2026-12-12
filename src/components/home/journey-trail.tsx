"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { BedDouble, Compass, Flame, Route, UtensilsCrossed, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { cn } from "@/lib/utils";

type Step = {
  verb: string;
  title: string;
  text: string;
  href: string;
  linkLabel: string;
  icon: LucideIcon;
};

const steps: Step[] = [
  {
    verb: "Arrive",
    title: "Where the paved road ends",
    text: "The final 4 kilometres climb through the forest by 4x4 — beneath towering canopies, across rocky mountain paths, alongside whispering bamboo.",
    href: "/getting-here",
    linkLabel: "Getting here",
    icon: Route,
  },
  {
    verb: "Stay",
    title: "Among the trees",
    text: "Handcrafted bamboo huts nestled inside the forest canopy, with cozy privacy for couples and spacious comfort for families.",
    href: "/stay",
    linkLabel: "See the huts",
    icon: BedDouble,
  },
  {
    verb: "Wander",
    title: "Streams, groves and trails",
    text: "Hidden waterfalls and stream baths, a natural pool, spice plantation walks, the estate dairy, and guided treks with local naturalists.",
    href: "/experiences",
    linkLabel: "Experiences",
    icon: Compass,
  },
  {
    verb: "Eat",
    title: "From earth to table",
    text: "Authentic South Indian cooking — vegetarian and non-vegetarian — made with fresh local ingredients and aromatic spices.",
    href: "/dining",
    linkLabel: "Dining",
    icon: UtensilsCrossed,
  },
  {
    verb: "Gather",
    title: "Around the fire",
    text: "Starlit skies, crackling flames, and unhurried conversations to close out the day.",
    href: "/experiences#campfire",
    linkLabel: "Evenings here",
    icon: Flame,
  },
];

/** Wave through each stop's centre (stops sit at the middle of five equal columns), cresting between them. */
function wavePath(count: number, width = 1000, mid = 60, amp = 46) {
  const xs = Array.from({ length: count }, (_, i) => ((i + 0.5) / count) * width);
  const span = width / count;
  let d = `M0 ${mid} C${span * 0.25} ${mid} ${xs[0] - span * 0.3} ${mid + amp} ${xs[0]} ${mid}`;
  for (let i = 0; i < count - 1; i++) {
    const dir = i % 2 === 0 ? -1 : 1;
    d += ` C${xs[i] + span * 0.35} ${mid + dir * amp} ${xs[i + 1] - span * 0.35} ${mid + dir * amp} ${xs[i + 1]} ${mid}`;
  }
  const last = xs[count - 1];
  d += ` C${last + span * 0.3} ${mid - amp} ${width - span * 0.25} ${mid} ${width} ${mid}`;
  return d;
}

const trailPath = wavePath(steps.length);

function StepLink({ step }: { step: Step }) {
  return (
    <Link
      href={step.href}
      className="link-grow mt-4 inline-block pb-0.5 text-sm font-medium text-forest-800 transition-colors hover:text-clay-600"
    >
      {step.linkLabel}
    </Link>
  );
}

export function JourneyTrail() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 24, restDelta: 0.001 });

  return (
    <div ref={ref} className="relative">
      <p
        aria-hidden
        className="watermark-outline pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-display text-[clamp(5rem,17vw,19rem)] whitespace-nowrap [-webkit-text-stroke:1px_rgba(15,42,30,0.14)]"
      >
        JOURNEY
      </p>

      {/* Desktop: horizontal wave with stops alternating above and below */}
      <ol className="relative hidden grid-cols-5 grid-rows-[1fr_7rem_1fr] lg:grid">
        <svg
          aria-hidden
          viewBox="0 0 1000 120"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-28 w-full -translate-y-1/2 overflow-visible"
          fill="none"
        >
          <path
            d={trailPath}
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="2 7"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="text-moss-500/45"
          />
          <motion.path
            d={trailPath}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="text-clay-500 motion-reduce:[stroke-dasharray:none]"
            style={{ pathLength: progress }}
          />
        </svg>

        {steps.map((step, index) => {
          const Icon = step.icon;
          const above = index % 2 === 0;
          return (
            <li key={step.verb} className="relative row-span-3 grid grid-rows-subgrid px-4 text-center xl:px-6">
              <div className={cn("flex flex-col items-center", above ? "row-start-1 justify-end pb-8" : "row-start-3 pt-8")}>
                <p className="font-display text-lg text-clay-500 italic">{step.verb}</p>
                <h3 className="mt-1 font-display text-[clamp(1.4rem,1.8vw,2rem)] leading-tight text-forest-900 text-balance">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-[30ch] text-[0.95rem] leading-relaxed text-forest-900/75">{step.text}</p>
                <StepLink step={step} />
              </div>
              <div className="row-start-2 flex items-center justify-center">
                <span
                  aria-hidden
                  className="relative flex size-14 items-center justify-center rounded-full border border-moss-500/40 bg-mist-50 text-moss-500 shadow-soft"
                >
                  <Icon className="size-5" strokeWidth={1.6} />
                  <span
                    className={cn(
                      "absolute left-1/2 h-8 w-px -translate-x-1/2 bg-moss-500/30",
                      above ? "bottom-full" : "top-full",
                    )}
                  />
                </span>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Mobile and tablet: vertical timeline */}
      <ol className="relative space-y-12 lg:hidden">
        <span aria-hidden className="absolute top-2 bottom-2 left-5 w-px -translate-x-1/2 bg-moss-500/30" />
        <motion.span
          aria-hidden
          style={{ scaleY: progress, x: "-50%" }}
          className="absolute top-2 bottom-2 left-5 w-0.5 origin-top rounded-full bg-clay-500 motion-reduce:transform-[translateX(-50%)]!"
        />
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <li key={step.verb} className="relative pl-16">
              <span
                aria-hidden
                className="absolute top-0 left-5 flex size-10 -translate-x-1/2 items-center justify-center rounded-full border border-moss-500/40 bg-mist-50 text-moss-500"
              >
                <Icon className="size-4" strokeWidth={1.6} />
              </span>
              <p className="font-display text-lg text-clay-500 italic">{step.verb}</p>
              <h3 className="mt-1 font-display text-2xl leading-tight text-forest-900">{step.title}</h3>
              <p className="site-prose mt-3 leading-relaxed text-forest-900/75">{step.text}</p>
              <StepLink step={step} />
            </li>
          );
        })}
      </ol>
    </div>
  );
}
