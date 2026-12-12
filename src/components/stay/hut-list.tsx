import Link from "next/link";
import { Grid } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { ForestImage } from "@/components/ui/forest-image";
import { mockRooms } from "@/mock";
import { cn, formatINR } from "@/lib/utils";
import type { ImageSlot } from "@/config/images";

export function HutListFallback() {
  return (
    <div aria-hidden className="mt-16 grid gap-16 md:mt-24">
      {[0, 1].map((i) => (
        <div key={i} className="h-64 animate-pulse rounded-[2rem] bg-forest-900/5 md:h-80" />
      ))}
    </div>
  );
}

export function HutList() {
  const huts = mockRooms;

  return (
    <div className="mt-16 grid gap-16 md:mt-24">
      {huts.map((hut, index) => (
        <Grid
          key={hut.id}
          className={cn("items-center gap-y-8", index % 2 === 1 && "lg:[&>*:first-child]:order-2")}
        >
          <div className="col-span-12 lg:col-span-6">
            <ForestImage
              slot={(hut.photos[0] as ImageSlot) || "hutExterior"}
              className="aspect-[4/3] rounded-[2rem]"
              sizes="(min-width: 1024px) 45vw, 92vw"
            />
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <p className="font-display text-base text-moss-500 italic">{hut.tagline}</p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3.4vw,3rem)] font-light text-forest-900">
              {hut.name}
            </h2>
            <p className="mt-4 leading-relaxed text-forest-900/75">{hut.description}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {hut.amenities.map((a) => (
                <li key={a} className="rounded-full border border-forest-900/15 px-3 py-1.5 text-sm">
                  {a}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-forest-900/60">
              From {formatINR(hut.basePricePaise)} / night · sample rate · up to {hut.maxAdults} adults
              {hut.maxChildren ? `, ${hut.maxChildren} children` : ""}
            </p>
            <Link href="/book/" className={cn(buttonVariants({ variant: "outline" }), "mt-6")}>
              Check availability
            </Link>
          </div>
        </Grid>
      ))}
    </div>
  );
}
