"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Container } from "@/components/layout/container";
import { ForestImage } from "@/components/ui/forest-image";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

function HillLayer({
  className,
  d,
  fill,
}: {
  className?: string;
  d: string;
  fill: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      className={cn("absolute inset-x-[-4%] bottom-0 w-[108%]", className)}
    >
      <path d={d} fill={fill} />
    </svg>
  );
}

/**
 * Hero content only. The booking bar sits *between* Hero and the next section
 * (see home page) so overflow/clipping on decorative layers cannot cut it off.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "12%"]);
  const hill1Y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "8%"]);
  const hill2Y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "18%"]);
  const hill3Y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "28%"]);

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: reduce ? { duration: 0 } : { duration: 1.1, delay, ease },
  });

  return (
    <section
      ref={ref}
      aria-label={`${siteConfig.brand.name} ${siteConfig.brand.tagline.toLowerCase()}`}
      className="relative isolate flex min-h-[85svh] flex-col bg-forest-900 text-mist-50 md:min-h-svh"
    >
      {/* Background stack — overflow clipped here only, never on content */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <motion.div style={{ y: imageY }} className="absolute inset-x-0 -top-[8%] h-[120%]">
          <ForestImage slot="heroCanopy" className="h-full w-full" sizes="100vw" preload />
        </motion.div>
        <div className="absolute inset-0 bg-linear-to-b from-forest-900/50 via-forest-900/25 to-forest-900/90" />

        <div className="absolute inset-x-0 bottom-0 h-[55%] max-md:hidden">
          <motion.div style={{ y: hill1Y }} className="absolute inset-0">
            <HillLayer
              fill="rgba(31,74,53,0.55)"
              d="M0,220 C180,160 320,260 480,200 C640,140 780,240 960,190 C1140,140 1280,210 1440,170 L1440,320 L0,320 Z"
            />
          </motion.div>
          <motion.div style={{ y: hill2Y }} className="absolute inset-0">
            <HillLayer
              fill="rgba(15,42,30,0.72)"
              d="M0,250 C220,190 380,280 560,230 C740,180 900,270 1100,220 C1260,180 1360,240 1440,210 L1440,320 L0,320 Z"
            />
          </motion.div>
          <motion.div style={{ y: hill3Y }} className="absolute inset-0">
            <HillLayer
              fill="rgba(15,42,30,0.92)"
              d="M0,280 C200,240 360,300 520,270 C720,230 880,300 1080,265 C1240,240 1340,280 1440,255 L1440,320 L0,320 Z"
            />
          </motion.div>
        </div>

        <div className="absolute inset-0 max-md:hidden">
          <div className="light-rays absolute inset-0" />
          {!reduce && (
            <>
              <div className="mist-drift absolute inset-x-[-10%] top-[18%] h-40 bg-linear-to-r from-transparent via-mist-50/20 to-transparent blur-2xl" />
              <div className="mist-drift absolute inset-x-[-10%] top-[42%] h-28 bg-linear-to-r from-transparent via-sage-200/15 to-transparent blur-3xl [animation-delay:-10s]" />
              <span className="firefly absolute top-[28%] left-[18%] size-1.5 rounded-full bg-spice-300/80" />
              <span className="firefly absolute top-[46%] left-[62%] size-1 rounded-full bg-mist-50/70 [animation-delay:-2s]" />
              <span className="firefly absolute top-[34%] left-[78%] size-1.5 rounded-full bg-spice-300/60 [animation-delay:-4s]" />
              <span className="firefly absolute top-[58%] left-[40%] size-1 rounded-full bg-mist-50/50 [animation-delay:-1s]" />
            </>
          )}
        </div>
      </div>

      <Container className="relative z-10 flex flex-1 flex-col justify-end pt-[6.5rem] pb-16 md:pt-32 md:pb-28">
        <div className="grid items-end gap-6 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7 lg:col-span-8">
            <h1>
              <motion.span
                {...rise(0.1)}
                className="type-hero block font-display font-light text-mist-50 [text-shadow:0_2px_40px_rgba(15,42,30,0.45)]"
              >
                {siteConfig.brand.name}
              </motion.span>
            </h1>
            {/* Mobile: one-line tagline under brand */}
            <motion.p
              {...rise(0.25)}
              className="mt-3 font-display text-lg leading-snug font-light text-mist-50/90 md:hidden"
            >
              Escape to the Wild. Embrace the Stillness.
            </motion.p>
          </div>
          <div className="hidden md:col-span-5 md:block lg:col-span-4">
            <motion.p
              {...rise(0.35)}
              className="font-display text-[clamp(1.5rem,2.6vw,2.6rem)] leading-[1.15] font-light text-mist-50 [text-shadow:0_2px_24px_rgba(15,42,30,0.55)]"
            >
              Escape to the Wild. Embrace the Stillness.
            </motion.p>
            <motion.p
              {...rise(0.55)}
              className="site-prose mt-5 text-base leading-relaxed text-mist-50/90 md:text-lg [text-shadow:0_1px_18px_rgba(15,42,30,0.5)]"
            >
              Step into a sanctuary of ancient trees, crisp mountain air, and unhurried mornings. Your quiet reset
              begins where the pavement ends.
            </motion.p>
          </div>
        </div>

        <div className="mt-8 mb-2 hidden items-end justify-between gap-6 text-xs tracking-wide text-mist-50/65 md:flex md:text-sm">
          <a href="#retreat" className="group link-grow inline-flex items-center gap-3">
            <span>Scroll to enter</span>
            <span
              aria-hidden
              className="block h-8 w-px origin-top bg-mist-50/50 transition-transform group-hover:scale-y-125"
            />
          </a>
          <p className="text-right">
            Kanyakumari district, Western Ghats
            <span className="mt-1 block text-mist-50/45">20–30°C · Oct–Feb</span>
          </p>
        </div>
      </Container>
    </section>
  );
}
