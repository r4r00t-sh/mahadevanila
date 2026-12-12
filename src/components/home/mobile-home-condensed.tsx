import Link from "next/link";
import { Prose } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { ForestImage } from "@/components/ui/forest-image";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** Compact mobile-only blocks that replace several long desktop sections. */
export function MobileDiningSounds() {
  return (
    <section className="bg-bark-700 px-[var(--site-pad)] py-8 text-mist-50 md:hidden">
      <h2 className="font-display text-[clamp(1.5rem,5.5vw,2rem)] leading-tight font-light">
        Homestyle meals &amp; forest hush
      </h2>
      <Prose className="mt-2 max-w-prose text-base leading-snug text-mist-50/80">
        <p>Estate spices on the plate, cicadas after dark. Slow meals, quieter nights.</p>
      </Prose>
      <ForestImage slot="diningMeal" className="mt-4 aspect-[2/1] rounded-2xl" sizes="92vw" />
      <div className="mt-4 flex flex-wrap gap-2">
        <Link href="/dining" className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}>
          Dining
        </Link>
        <Link
          href="/experiences"
          className={cn(buttonVariants({ variant: "outline", size: "sm" }), "border-mist-50/30 text-mist-50")}
        >
          Experiences
        </Link>
      </div>
    </section>
  );
}

export function MobileGettingHereCard() {
  const steps = [
    { label: "Park", detail: "Base point" },
    { label: "4×4 pickup", detail: `${siteConfig.travel.offRoadKm} km trail` },
    { label: "Arrive", detail: "Estate gate" },
  ];
  return (
    <section className="bg-mist-50 px-[var(--site-pad)] py-8 md:hidden">
      <div className="rounded-2xl border border-forest-900/10 bg-white p-4 shadow-soft">
        <h2 className="font-display text-[clamp(1.35rem,5vw,1.75rem)] leading-tight font-light text-forest-900">
          Last {siteConfig.travel.offRoadKm} km is 4×4 only — we pick you up
        </h2>
        <ol className="mt-4 grid grid-cols-3 gap-1.5 text-center">
          {steps.map((step, i) => (
            <li key={step.label} className="rounded-xl bg-sage-100/80 px-1.5 py-2.5">
              <span className="block text-[0.6rem] tracking-wide text-moss-500 uppercase">{i + 1}</span>
              <span className="mt-0.5 block text-xs font-medium text-forest-900">{step.label}</span>
              <span className="mt-0.5 block text-[0.65rem] text-forest-900/55">{step.detail}</span>
            </li>
          ))}
        </ol>
        <Link href="/getting-here" className={cn(buttonVariants({ variant: "outline", size: "sm" }), "mt-4")}>
          How to reach
        </Link>
      </div>
    </section>
  );
}

export function MobileSeasonPack() {
  const seasons = [
    { name: "Oct–Feb", note: "Cool & clear" },
    { name: "Mar–May", note: "Warm days" },
    { name: "Jun–Sep", note: "Monsoon mist" },
  ];
  return (
    <section className="bg-sage-100 px-[var(--site-pad)] py-8 md:hidden">
      <h2 className="font-display text-[clamp(1.35rem,5vw,1.75rem)] leading-tight font-light text-forest-900">
        Best time &amp; packing
      </h2>
      <ul className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {seasons.map((s) => (
          <li
            key={s.name}
            className="shrink-0 rounded-full border border-forest-900/10 bg-mist-50 px-3.5 py-2 text-sm"
          >
            <span className="font-medium text-forest-900">{s.name}</span>
            <span className="ml-1.5 text-forest-900/55">{s.note}</span>
          </li>
        ))}
      </ul>
      <Link href="/plan-your-visit" className={cn(buttonVariants({ variant: "outline", size: "sm" }), "mt-4")}>
        Packing checklist
      </Link>
    </section>
  );
}

export function MobileGalleryGrid() {
  return (
    <section className="bg-mist-50 px-[var(--site-pad)] py-8 md:hidden">
      <div className="mb-3 flex items-end justify-between gap-4">
        <h2 className="font-display text-[clamp(1.35rem,5vw,1.75rem)] font-light text-forest-900">A glimpse</h2>
        <Link href="/gallery" className="text-sm font-medium text-forest-800 underline-offset-2 hover:underline">
          View gallery
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        {(["hutExterior", "waterfall", "campfire", "canopyMorning"] as const).map((slot) => (
          <ForestImage key={slot} slot={slot} className="aspect-[4/3] rounded-xl" sizes="45vw" />
        ))}
      </div>
    </section>
  );
}
