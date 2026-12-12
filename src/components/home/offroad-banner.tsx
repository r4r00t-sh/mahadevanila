import { Car, MapPin, SquareParking, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { Container, Prose } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { ForestImage } from "@/components/ui/forest-image";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const arrival: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Park", text: "Leave your car or taxi safely at our base point.", icon: SquareParking },
  { title: "Pickup", text: "Estate drivers transfer you and your luggage by 4x4.", icon: Car },
  { title: "Arrive", text: "Complete privacy, zero traffic, untouched wilderness.", icon: MapPin },
];

export function OffroadBanner() {
  const km = siteConfig.travel.offRoadKm;
  return (
    <section
      id="offroad"
      aria-labelledby="offroad-title"
      className="relative isolate flex min-h-[80svh] flex-col justify-center overflow-hidden bg-forest-900 py-[clamp(5rem,9vw,9rem)] text-mist-50"
    >
      <ForestImage slot="offRoadJeep" className="absolute inset-0 -z-20" sizes="100vw" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-r from-forest-900 via-forest-900/80 to-forest-900/25"
      />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-forest-900 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-linear-to-t from-forest-900 to-transparent" />

      <Container>
        <div className="site-grid items-end gap-y-12">
          <div className="col-span-12 lg:col-span-7">
            <p className="font-display text-lg text-sage-200 italic">Shift into 4WD and leave the world behind</p>
            <p
              aria-hidden
              className="type-hero mt-4 font-display font-light text-spice-300"
            >
              {km}&nbsp;km
            </p>
            <h2 id="offroad-title" className="type-section mt-6 font-display font-light text-balance">
              An off-road forest trail to seclusion
            </h2>
            <Prose className="mt-6 text-lg leading-relaxed text-mist-50/80">
              <p>
                True sanctuary begins where the paved road ends. The final {km} kilometres into the estate are
                accessible only by 4-wheel drive — ensuring complete privacy, zero traffic, and an untouched wilderness
                atmosphere.
              </p>
            </Prose>
          </div>

          <dl className="col-span-12 grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <div className="rounded-[1.75rem] border border-mist-50/15 bg-mist-50/10 p-7 backdrop-blur-md md:p-8">
              <dt className="font-display text-xl md:text-2xl">Arriving by car or taxi</dt>
              <dd className="mt-2 leading-relaxed text-mist-50/75">
                Park safely at our base point. Estate drivers transfer you and your luggage in our 4x4 jeeps.
              </dd>
            </div>
            <div className="rounded-[1.75rem] border border-mist-50/15 bg-mist-50/10 p-7 backdrop-blur-md md:p-8">
              <dt className="font-display text-xl md:text-2xl">Bringing your own 4WD</dt>
              <dd className="mt-2 leading-relaxed text-mist-50/75">
                Adventure enthusiasts are welcome to drive the trail, with guidance from our team.
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-16 flex flex-col gap-10 border-t border-mist-50/15 pt-10 lg:flex-row lg:items-center lg:justify-between">
          <ol className="grid flex-1 gap-8 sm:grid-cols-3 sm:gap-6">
            {arrival.map(({ title, text, icon: Icon }, index) => (
              <li key={title} className="flex gap-4">
                <span
                  aria-hidden
                  className="flex size-11 shrink-0 items-center justify-center rounded-full border border-mist-50/25 text-spice-300"
                >
                  <Icon className="size-5" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="font-display text-lg">
                    <span className="mr-2 text-sm text-mist-50/50 tabular-nums">0{index + 1}</span>
                    {title}
                  </p>
                  <p className="mt-1 max-w-[28ch] text-sm leading-relaxed text-mist-50/70">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link href="/getting-here" className={cn(buttonVariants({ variant: "inverse", size: "lg" }), "self-start lg:self-auto")}>
            How to get here
          </Link>
        </div>
      </Container>
    </section>
  );
}
