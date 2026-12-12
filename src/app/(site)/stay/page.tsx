import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { BookingBar } from "@/components/booking/booking-bar";
import { Container, Grid, Prose } from "@/components/layout/container";
import { OrganicDivider } from "@/components/layout/organic-divider";
import { PageHero } from "@/components/layout/page-hero";
import { HutList, HutListFallback } from "@/components/stay/hut-list";
import { ForestImage } from "@/components/ui/forest-image";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { formatClockTime } from "@/lib/time";

export const metadata: Metadata = {
  title: "Stay",
  description:
    "Handcrafted bamboo huts nestled inside the forest canopy — cozy privacy for couples and spacious comfort for families.",
  alternates: { canonical: "/stay" },
};

export default function StayPage() {
  const { checkInTime, checkOutTime } = siteConfig.booking;

  return (
    <>
      <PageHero
        image="hutExterior"
        eyebrow="Bamboo huts in the canopy"
        title="Stay among the trees"
        intro="Wake up to the rustle of leaves and misty mountain views in our handcrafted bamboo huts, nestled right inside the forest canopy."
      />

      <Section className="pt-12 md:pt-16">
        <Grid>
          <p className="col-span-12 font-display text-2xl leading-[1.35] font-light text-forest-900 md:text-[2.1rem] lg:col-span-9 xl:col-span-8">
            Designed to blend seamlessly with the surrounding wilderness, our eco-friendly stays bring you closer to
            nature without leaving comfort behind.
          </p>
        </Grid>

        <Suspense fallback={<HutListFallback />}>
          <HutList />
        </Suspense>
      </Section>

      <OrganicDivider className="bg-mist-50 text-forest-900" />
      <section aria-labelledby="sounds-title" className="bg-forest-900 text-mist-50">
        <Container className="py-20 md:py-28">
          <Grid className="items-center gap-y-12">
            <ForestImage
              slot="canopyMorning"
              className="col-span-12 aspect-[3/2] rounded-[2rem_5rem_2rem_2rem] lg:col-span-7"
              sizes="(min-width: 1024px) 58vw, 100vw"
            />
            <div className="col-span-12 lg:col-span-4 lg:col-start-9">
              <h2 id="sounds-title" className="font-display text-3xl leading-[1.15] font-light text-balance md:text-5xl">
                Nature is never just outside your window
              </h2>
              <Prose as="p" className="mt-6 text-lg leading-relaxed text-mist-50/75">
                Every room offers a soothing connection with the wilderness. The continuous melody of flowing
                waterfalls and the songs of birds create a naturally calming ambience — from the first light of dawn
                to the quiet of night.
              </Prose>
            </div>
          </Grid>
        </Container>
      </section>
      <OrganicDivider className="bg-forest-900 text-mist-50" />

      <Section title="Good to know" className="pt-14 md:pt-20">
        <dl className="grid gap-x-[var(--site-gap)] gap-y-10 md:grid-cols-2 xl:grid-cols-4">
          <div className="border-t border-forest-900/10 pt-6">
            <dt className="font-display text-xl text-forest-900">Check-in and check-out</dt>
            <dd className="mt-2 leading-relaxed text-forest-900/75">
              Check-in from {formatClockTime(checkInTime)}, check-out by {formatClockTime(checkOutTime)}.
            </dd>
          </div>
          <div className="border-t border-forest-900/10 pt-6">
            <dt className="font-display text-xl text-forest-900">Secure estate zones</dt>
            <dd className="mt-2 leading-relaxed text-forest-900/75">
              The huts are thoughtfully situated in secure estate zones, so you can rest easy day and night.
            </dd>
          </div>
          <div className="border-t border-forest-900/10 pt-6">
            <dt className="font-display text-xl text-forest-900">After dark</dt>
            <dd className="mt-2 leading-relaxed text-forest-900/75">
              Carry a flashlight or headlamp when walking between huts after dusk.{" "}
              <Link
                href="/wildlife-safety"
                className="underline decoration-moss-500/40 underline-offset-4 hover:decoration-clay-500"
              >
                Forest etiquette
              </Link>
            </dd>
          </div>
          <div className="border-t border-forest-900/10 pt-6">
            <dt className="font-display text-xl text-forest-900">The last {siteConfig.travel.offRoadKm} km</dt>
            <dd className="mt-2 leading-relaxed text-forest-900/75">
              The estate is reached by 4x4 only. Our drivers can collect you and your luggage from the base point.{" "}
              <Link
                href="/getting-here"
                className="underline decoration-moss-500/40 underline-offset-4 hover:decoration-clay-500"
              >
                Getting here
              </Link>
            </dd>
          </div>
        </dl>
      </Section>

      <Section title="Find your dates" className="pt-0 md:pt-0">
        <BookingBar />
      </Section>
    </>
  );
}
