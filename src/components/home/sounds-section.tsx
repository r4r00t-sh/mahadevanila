"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Container, Prose } from "@/components/layout/container";
import { cn } from "@/lib/utils";

const BARS = 72;
// Deterministic so server and client render the same heights
const heights = Array.from({ length: BARS }, (_, i) => {
  const wave = Math.sin(i * 0.35) * 0.5 + Math.sin(i * 0.11 + 1.3) * 0.35 + Math.sin(i * 0.9) * 0.15;
  return 0.18 + Math.abs(wave) * 0.82;
});

type SoundsSectionProps = {
  /** Looping ambient recording. Without one, the Listen control explains the recording is still to come. */
  audioSrc?: string;
};

export function SoundsSection({ audioSrc }: SoundsSectionProps) {
  const reduce = useReducedMotion();
  const audio = useRef<HTMLAudioElement>(null);
  const [listening, setListening] = useState(false);

  useEffect(() => {
    const el = audio.current;
    if (!el) return;
    if (listening) {
      el.volume = 0.5;
      el.play().catch(() => setListening(false));
    } else {
      el.pause();
    }
  }, [listening]);

  const animate = !reduce;

  return (
    <section
      id="sounds"
      aria-labelledby="sounds-title"
      className="relative isolate overflow-hidden bg-forest-900 py-[clamp(5rem,10vw,10rem)] text-mist-50"
    >
      <div aria-hidden className="light-rays absolute inset-0 -z-10 opacity-40" />

      <Container>
        <p className="mb-6 font-display text-base text-sage-200 italic md:text-lg">The sounds of nature</p>
        <h2 id="sounds-title" className="type-display max-w-[18ch] font-display font-light text-balance">
          A stay where the sounds of nature become your sweetest memories.
        </h2>
      </Container>

      <div aria-hidden className="mt-14 flex h-40 items-center gap-[3px] px-0 md:mt-20 md:h-56 md:gap-1">
        {heights.map((h, i) => (
          <motion.span
            key={i}
            className={cn(
              "block flex-1 rounded-full",
              i % 5 === 0 ? "bg-spice-300/70" : "bg-moss-400/60",
              i % 2 === 1 && "hidden md:block",
            )}
            style={{ height: `${(h * 100).toFixed(1)}%`, originY: 0.5 }}
            animate={animate ? { scaleY: listening ? [1, 0.35, 1.1, 0.6, 1] : [1, 0.55, 1] } : undefined}
            transition={
              animate
                ? {
                    duration: listening ? 1.4 + (i % 7) * 0.12 : 3.2 + (i % 9) * 0.25,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: (i % 12) * 0.08,
                  }
                : undefined
            }
          />
        ))}
      </div>

      <Container className="mt-14 md:mt-20">
        <div className="site-grid gap-y-10">
          <div className="col-span-12 lg:col-span-3">
            <button
              type="button"
              aria-pressed={listening}
              disabled={!audioSrc}
              onClick={() => setListening((on) => !on)}
              className="inline-flex items-center gap-3 rounded-full border border-mist-50/30 px-5 py-3 text-sm font-medium transition-colors hover:border-mist-50/60 hover:bg-mist-50/10 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-transparent"
            >
              {listening ? <Volume2 aria-hidden className="size-4" /> : <VolumeX aria-hidden className="size-4" />}
              {listening ? "Listening" : "Listen"}
            </button>
            <p className="mt-3 text-xs text-mist-50/55">
              {audioSrc ? "Ambient forest sound, off by default." : "Forest recording coming soon."}
            </p>
            {audioSrc && <audio ref={audio} src={audioSrc} loop preload="none" />}
          </div>
          <Prose className="col-span-12 text-lg leading-relaxed text-mist-50/75 md:col-span-6 lg:col-span-4 lg:col-start-5">
            <p>
              Wake up to the gentle music of nature. The continuous melody of flowing waterfalls and the enchanting
              songs of birds create a naturally calming ambience, making every moment of your stay truly refreshing.
            </p>
          </Prose>
          <Prose className="col-span-12 text-lg leading-relaxed text-mist-50/75 md:col-span-6 lg:col-span-4">
            <p>
              Here, nature is never just outside your window; it is part of your experience, from the first light of
              dawn to the quiet of night.
            </p>
          </Prose>
        </div>
      </Container>
    </section>
  );
}
