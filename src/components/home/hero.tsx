"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { Container } from "@/components/layout/container";
import {
  heroDefaultPlaceId,
  heroPlaces,
  type HeroPlace,
} from "@/content/hero-places";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;
const revealMs = 1100;

function HillLayer({ d, fill, className }: { d: string; fill: string; className?: string }) {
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

function preloadImage(src: string) {
  return new Promise<void>((resolve) => {
    const img = new window.Image();
    const done = () => resolve();
    img.onload = () => {
      if (typeof img.decode === "function") void img.decode().then(done, done);
      else done();
    };
    img.onerror = done;
    img.src = src;
  });
}

type BgLayer = {
  key: string;
  place: HeroPlace;
  phase: "opening" | "open" | "closing";
  cx: string;
  cy: string;
};

function placeById(places: readonly HeroPlace[], id: string) {
  return places.find((p) => p.id === id) ?? places[0]!;
}

/**
 * Always-on photo hero with a compact circle row. Clicking a circle expands
 * that place's photo from the circle into the full-bleed background.
 */
export function Hero({ places = heroPlaces }: { places?: readonly HeroPlace[] }) {
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLElement>(null);
  const circleRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const busyRef = useRef(false);
  const interactedRef = useRef(false);
  const [activeId, setActiveId] = useState<string>(heroDefaultPlaceId);
  const [layers, setLayers] = useState<BgLayer[]>([]);
  const [introDone, setIntroDone] = useState(false);
  const [captionVisible, setCaptionVisible] = useState(true);
  const [wiggleId, setWiggleId] = useState<string | null>(null);
  const [liveMessage, setLiveMessage] = useState("");
  const [contentReady, setContentReady] = useState(false);
  const liveId = useId();

  const activePlace = placeById(places, activeId);

  useEffect(() => {
    document.documentElement.dataset.heroState = "open";
    return () => {
      delete document.documentElement.dataset.heroState;
    };
  }, []);

  useEffect(() => {
    const onLoad = () => {
      void Promise.all(
        places.filter((p) => p.id !== heroDefaultPlaceId).map((p) => preloadImage(p.src)),
      );
    };
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    return () => window.removeEventListener("load", onLoad);
  }, []);

  const measureCenter = useCallback((placeId: string) => {
    const root = rootRef.current;
    const btn = circleRefs.current.get(placeId);
    if (!root || !btn) return { cx: "28%", cy: "72%" };
    const rootRect = root.getBoundingClientRect();
    const rect = btn.getBoundingClientRect();
    const x = ((rect.left + rect.width / 2 - rootRect.left) / rootRect.width) * 100;
    const y = ((rect.top + rect.height / 2 - rootRect.top) / rootRect.height) * 100;
    return { cx: `${x}%`, cy: `${y}%` };
  }, []);

  // Intro reveal from the default circle
  useEffect(() => {
    const place = placeById(places, heroDefaultPlaceId);
    const boot = () => {
      const { cx, cy } = measureCenter(heroDefaultPlaceId);
      const key = `intro-${place.id}`;
      if (reduce) {
        setLayers([{ key, place, phase: "open", cx, cy }]);
        setIntroDone(true);
        setContentReady(true);
        return;
      }
      setLayers([{ key, place, phase: "opening", cx, cy }]);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setLayers([{ key, place, phase: "open", cx, cy }]);
        });
      });
      window.setTimeout(() => setContentReady(true), 300);
      window.setTimeout(() => setIntroDone(true), revealMs);
    };
    // Wait a tick so circle refs are mounted for measure
    const id = window.setTimeout(boot, 50);
    return () => window.clearTimeout(id);
  }, [measureCenter, places, reduce]);

  useEffect(() => {
    setCaptionVisible(false);
    const id = window.setTimeout(() => setCaptionVisible(true), 300);
    return () => window.clearTimeout(id);
  }, [activePlace.caption]);

  // Idle wiggle after 12s without interaction
  useEffect(() => {
    if (reduce) return;
    const id = window.setTimeout(() => {
      if (interactedRef.current) return;
      const idx = places.findIndex((p) => p.id === activeId);
      const next = places[(idx + 1) % places.length]!;
      setWiggleId(next.id);
      window.setTimeout(() => setWiggleId(null), 600);
    }, 12_000);
    return () => window.clearTimeout(id);
  }, [activeId, places, reduce]);

  const openPlace = useCallback(
    async (place: HeroPlace) => {
      if (busyRef.current || !introDone) return;
      if (place.id === activeId) return;
      busyRef.current = true;
      interactedRef.current = true;

      await preloadImage(place.src);
      const { cx, cy } = measureCenter(place.id);
      const key = `${place.id}-${Date.now()}`;
      const duration = reduce ? 250 : revealMs;

      setLayers((prev) => {
        const current = prev.filter((l) => l.phase === "open");
        return [...current, { key, place, phase: "opening", cx, cy }];
      });
      setActiveId(place.id);
      setLiveMessage(`Showing ${place.label}`);

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setLayers((prev) =>
            prev.map((l) => (l.key === key ? { ...l, phase: "open" as const } : l)),
          );
        });
      });

      window.setTimeout(() => {
        setLayers((prev) => prev.filter((l) => l.key === key));
        busyRef.current = false;
      }, duration);
    },
    [activeId, introDone, measureCenter, reduce],
  );

  const onCircleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const buttons = [...circleRefs.current.values()];
    const current = buttons.findIndex((b) => b === document.activeElement);
    if (event.key === "ArrowRight") {
      event.preventDefault();
      buttons[(current + 1 + buttons.length) % buttons.length]?.focus();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      buttons[(current - 1 + buttons.length) % buttons.length]?.focus();
    }
  };

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: contentReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    transition: reduce ? { duration: 0.25 } : { duration: 0.6, delay, ease },
  });

  return (
    <section
      ref={rootRef}
      data-state="open"
      data-place={activeId}
      aria-label={`${siteConfig.brand.name} ${siteConfig.brand.tagline.toLowerCase()}`}
      className="hero-step-in relative isolate flex min-h-[85svh] flex-col overflow-hidden bg-forest-900 text-mist-50 md:min-h-svh"
    >
      {layers.map((layer) => (
        <div
          key={layer.key}
          className={cn(
            "hero-bg-layer",
            reduce && "hero-bg-layer--fade",
            layer.phase === "open" && "hero-bg-layer--open",
          )}
          style={{ ["--reveal-x" as string]: layer.cx, ["--reveal-y" as string]: layer.cy }}
          aria-hidden
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={layer.place.src}
            alt=""
            width={2000}
            height={1333}
            decoding={layer.place.id === heroDefaultPlaceId ? "sync" : "async"}
            fetchPriority={layer.place.id === heroDefaultPlaceId ? "high" : "low"}
            className={cn(
              "hero-bg-photo",
              layer.phase === "open" && !reduce && "hero-bg-photo--settled",
            )}
          />
        </div>
      ))}

      {/* Fallback base while intro boots */}
      {layers.length === 0 && (
        <div className="absolute inset-0 z-[1]" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={placeById(places, heroDefaultPlaceId).src}
            alt=""
            width={2000}
            height={1333}
            decoding="sync"
            fetchPriority="high"
            className="hero-bg-photo hero-bg-photo--settled h-full w-full object-cover"
          />
        </div>
      )}

      <div className="hero-step-in-scrim hero-step-in-scrim--visible" aria-hidden />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[42%] max-md:h-[28%]" aria-hidden>
        <HillLayer
          fill="rgba(31,74,53,0.55)"
          d="M0,220 C180,160 320,260 480,200 C640,140 780,240 960,190 C1140,140 1280,210 1440,170 L1440,320 L0,320 Z"
        />
        <HillLayer
          fill="rgba(15,42,30,0.72)"
          d="M0,250 C220,190 380,280 560,230 C740,180 900,270 1100,220 C1260,180 1360,240 1440,210 L1440,320 L0,320 Z"
        />
        <HillLayer
          fill="rgba(15,42,30,0.92)"
          d="M0,280 C200,240 360,300 520,270 C720,230 880,300 1080,265 C1240,240 1340,280 1440,255 L1440,320 L0,320 Z"
        />
      </div>

      <p id={liveId} className="sr-only" aria-live="polite">
        {liveMessage}
      </p>

      <Container className="pointer-events-none relative z-10 flex flex-1 flex-col justify-end pt-[6.5rem] pb-16 md:pt-32 md:pb-28">
        <div className="grid items-end gap-6 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7 lg:col-span-8">
            <h1>
              <motion.span
                {...rise(0)}
                className="type-hero hero-step-in-title block font-display font-light"
              >
                {siteConfig.brand.name}
              </motion.span>
            </h1>
            <motion.p
              {...rise(0.05)}
              className="hero-step-in-lead mt-3 font-display text-lg leading-snug font-light md:hidden"
            >
              Escape to the Wild. Embrace the Stillness.
            </motion.p>
          </div>
          <div className="hidden md:col-span-5 md:block lg:col-span-4">
            <motion.p
              {...rise(0.08)}
              className="hero-step-in-lead font-display text-[clamp(1.5rem,2.6vw,2.6rem)] leading-[1.15] font-light"
            >
              Escape to the Wild. Embrace the Stillness.
            </motion.p>
            <motion.p
              {...rise(0.12)}
              className="hero-step-in-copy site-prose mt-5 text-base leading-relaxed md:text-lg"
            >
              Step into a sanctuary of ancient trees, crisp mountain air, and unhurried mornings. Your quiet reset
              begins where the pavement ends.
            </motion.p>
          </div>
        </div>

        <div
          className="pointer-events-auto hero-circles hero-circles--row"
          role="group"
          aria-label="Places"
          onKeyDown={onCircleKeyDown}
        >
          {places.map((place) => {
            const pressed = activeId === place.id;
            return (
              <div key={place.id} className="hero-circle-wrap">
                <button
                  type="button"
                  ref={(node) => {
                    if (node) circleRefs.current.set(place.id, node);
                    else circleRefs.current.delete(place.id);
                  }}
                  className={cn(
                    "hero-circle",
                    pressed && "hero-circle--active",
                    wiggleId === place.id && "hero-circle--wiggle",
                  )}
                  aria-label={`Show ${place.label}`}
                  aria-pressed={pressed}
                  onPointerEnter={() => void preloadImage(place.src)}
                  onClick={() => void openPlace(place)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={place.thumb} alt="" className="hero-circle-img" width={400} height={400} />
                </button>
                <span className={cn("hero-circle-label", pressed && "hero-circle-label--active")}>
                  {place.label}
                </span>
              </div>
            );
          })}
        </div>

        <div className="pointer-events-auto mt-6 mb-2 flex items-end justify-between gap-6 text-xs tracking-wide md:text-sm">
          <a href="#retreat" className="hero-step-in-muted group link-grow inline-flex items-center gap-3">
            <span>Scroll to enter</span>
            <span
              aria-hidden
              className="block h-8 w-px origin-top bg-current/50 transition-transform group-hover:scale-y-125"
            />
          </a>
          <p
            className={cn(
              "hero-step-in-muted hidden text-right transition-opacity duration-300 md:block",
              captionVisible ? "opacity-100" : "opacity-0",
            )}
          >
            {activePlace.caption}
            <span className="mt-1 block opacity-70">20–30°C · Oct–Feb</span>
          </p>
        </div>
      </Container>
    </section>
  );
}
