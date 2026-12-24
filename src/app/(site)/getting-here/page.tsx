import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Plane, TrainFront, Car } from "lucide-react";
import { Grid } from "@/components/layout/container";
import { OrganicDivider } from "@/components/layout/organic-divider";
import { PageHero } from "@/components/layout/page-hero";
import { buttonVariants } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { liveWhatsapp } from "@/lib/contact";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Getting Here",
  description:
    "Reach Maha Devanila by air via Thiruvananthapuram (TRV), by rail via Nagercoil Junction, or by road on NH 44. The final 4 km is an off-road 4x4 trail.",
  alternates: { canonical: "/getting-here" },
};

const routeStops = [
  { label: "NH 44 & state highways", note: "Through Kanyakumari's rubber, banana and spice belt" },
  { label: "Panagudi", note: "Access road" },
  { label: "Rosemiarpuram", note: "Access road" },
  { label: "Base point", note: "Park here; estate 4x4 pickup" },
  { label: siteConfig.brand.name, note: `${siteConfig.travel.offRoadKm} km by 4x4 through the forest` },
];

export default function GettingHerePage() {
  const { address, travel, geo } = siteConfig;
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${geo.estate.lat},${geo.estate.lng}`;

  return (
    <>
      <PageHero
        image="offRoadJeep"
        eyebrow="How to reach"
        title="Tucked away, yet effortlessly connected"
        intro="Maha Devanila sits in the forested foothills of the southern Western Ghats in Kanyakumari district."
      />

      <Section className="pt-12 md:pt-16">
        <Grid className="gap-y-14">
          <div className="col-span-12 lg:col-span-7">
            <ul className="space-y-12">
              <li className="grid grid-cols-[auto_1fr] gap-5">
                <Plane aria-hidden className="mt-1 size-6 text-moss-500" strokeWidth={1.5} />
                <div>
                  <h2 className="font-display text-2xl text-forest-900 md:text-3xl">By air</h2>
                  <ul className="mt-4 space-y-4 leading-relaxed text-forest-900/75">
                    {travel.airports.map((airport) => (
                      <li key={airport.code}>
                        <span className="font-medium text-forest-900">
                          {airport.name} ({airport.code})
                        </span>
                        <br />
                        {"note" in airport ? `${airport.note}, ` : "The closest major airport, "}
                        {airport.distance}.
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
              <li className="grid grid-cols-[auto_1fr] gap-5">
                <TrainFront aria-hidden className="mt-1 size-6 text-moss-500" strokeWidth={1.5} />
                <div>
                  <h2 className="font-display text-2xl text-forest-900 md:text-3xl">By rail</h2>
                  <p className="mt-4 leading-relaxed text-forest-900/75">
                    {travel.rail.map((station, i) => (
                      <span key={station.code}>
                        {i > 0 && " and "}
                        <span className="font-medium text-forest-900">
                          {station.name} ({station.code})
                        </span>
                        {"note" in station && ` — the district's primary railhead —`}
                      </span>
                    ))}{" "}
                    offer daily train connections to major South Indian and national cities. Private cabs and estate
                    pickups can be arranged directly from the station.
                  </p>
                </div>
              </li>
              <li className="grid grid-cols-[auto_1fr] gap-5">
                <Car aria-hidden className="mt-1 size-6 text-moss-500" strokeWidth={1.5} />
                <div>
                  <h2 className="font-display text-2xl text-forest-900 md:text-3xl">By road</h2>
                  <p className="mt-4 leading-relaxed text-forest-900/75">
                    Easily accessible via NH 44 (formerly NH 7) and scenic state highways winding through
                    Kanyakumari&apos;s lush rubber, banana, and spice belt. The estate is approached via{" "}
                    {address.accessVia.replace(" - ", " – ")}.
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <aside className="col-span-12 lg:col-span-4 lg:col-start-9">
            <div className="rounded-[2rem] bg-sage-100 p-7 md:p-9">
              <h2 className="font-display text-xl text-forest-900">The way in</h2>
              <ol className="relative mt-6 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[0.4375rem] before:w-px before:bg-moss-500/40">
                {routeStops.map((stop, i) => {
                  const last = i === routeStops.length - 1;
                  return (
                    <li key={stop.label} className="relative pl-9">
                      <span
                        aria-hidden
                        className={cn(
                          "absolute top-1.5 left-0 size-3.5 rounded-full border-2",
                          last ? "border-clay-500 bg-clay-500" : "border-moss-500 bg-sage-100",
                        )}
                      />
                      <p className="font-medium text-forest-900">{stop.label}</p>
                      <p className="text-sm text-forest-900/65">{stop.note}</p>
                    </li>
                  );
                })}
              </ol>
              <address className="mt-8 border-t border-forest-900/10 pt-6 text-sm leading-relaxed text-forest-900/75 not-italic">
                {address.full}
              </address>
              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "outline", size: "sm" }), "mt-5")}
              >
                <MapPin aria-hidden />
                Open in Google Maps
              </a>
            </div>
          </aside>
        </Grid>
      </Section>

      <OrganicDivider className="bg-mist-50 text-forest-900" />
      <Section
        tone="forest"
        eyebrow="Shift into 4WD and leave the world behind"
        title="The last 4 kilometres"
        intro={`Accessible exclusively by 4-wheel drive, the final ${travel.offRoadKm} km into the estate is an off-road journey through the heart of the southern Western Ghats — beneath towering canopies, across rocky mountain paths and alongside whispering bamboo groves.`}
        className="pt-12 md:pt-16"
      >
        <div className="grid gap-12 md:grid-cols-2 md:gap-[var(--site-gap)] xl:gap-x-24">
          <div className="border-t border-mist-50/15 pt-7">
            <h3 className="font-display text-2xl md:text-3xl">Estate 4x4 pickup</h3>
            <p className="mt-3 leading-relaxed text-mist-50/75">
              Arriving in a regular car or taxi? Park safely at our designated base point, and our experienced estate
              drivers will transfer you and your luggage in our rugged 4x4 jeeps. Share your arrival time when you
              book so we can meet you.
            </p>
          </div>
          <div className="border-t border-mist-50/15 pt-7">
            <h3 className="font-display text-2xl md:text-3xl">Bringing your own 4WD?</h3>
            <p className="mt-3 leading-relaxed text-mist-50/75">
              Adventure enthusiasts driving their own 4x4 vehicles are welcome to navigate the trail, with guidance
              from our team.
            </p>
          </div>
        </div>
      </Section>
      <OrganicDivider className="bg-forest-900 text-mist-50" />

      <Section className="pt-14 md:pt-20">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[28ch] font-display text-3xl leading-[1.15] font-light text-forest-900 md:text-4xl">
            Complete privacy, zero traffic, untouched wilderness.
          </p>
          {liveWhatsapp(siteConfig.contact.whatsapp) ? (
            <a
              href={`https://wa.me/${liveWhatsapp(siteConfig.contact.whatsapp)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ size: "lg" })}
            >
              Arrange your pickup on WhatsApp
            </a>
          ) : (
            <Link href="/contact/" className={buttonVariants({ size: "lg" })}>
              Arrange your pickup
            </Link>
          )}
        </div>
      </Section>
    </>
  );
}
