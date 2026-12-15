import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { BookingBar } from "@/components/booking/booking-bar";
import { ClosingCta } from "@/components/home/closing-cta";
import { DayTimeline } from "@/components/home/day-timeline";
import { DiningTeaser } from "@/components/home/dining-teaser";
import { ExperienceMarquee } from "@/components/home/experience-marquee";
import { ExperienceStrip } from "@/components/home/experience-strip";
import { GalleryTeaser } from "@/components/home/gallery-teaser";
import { GuestVoices } from "@/components/home/guest-voices";
import { Hero } from "@/components/home/hero";
import { IntroRetreat } from "@/components/home/intro-retreat";
import { JourneyTrail } from "@/components/home/journey-trail";
import {
  MobileDiningSounds,
  MobileGalleryGrid,
  MobileGettingHereCard,
  MobileSeasonPack,
} from "@/components/home/mobile-home-condensed";
import { OffroadBanner } from "@/components/home/offroad-banner";
import { PackTeaser } from "@/components/home/pack-teaser";
import { RouteMap } from "@/components/home/route-map";
import { SeasonStrip } from "@/components/home/season-strip";
import { SoundsSection } from "@/components/home/sounds-section";
import { StayTeaser } from "@/components/home/stay-teaser";
import { WildlifeStrip } from "@/components/home/wildlife-strip";
import { Container } from "@/components/layout/container";
import { OrganicDivider } from "@/components/layout/organic-divider";
import { JsonLd, lodgingBusinessJsonLd } from "@/components/seo/json-ld";
import { buttonVariants } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={lodgingBusinessJsonLd()} />
      <Hero />

      {/* Booking bar between hero and intro — z-30 so intro never paints over it.
          Mobile: light overlap + bottom padding so the CTA clears the fixed action bar. */}
      <div className="relative z-30 -mt-8 px-[var(--site-pad)] pb-8 md:-mt-20 md:pb-0">
        <div className="mx-auto w-full max-w-[var(--site-max)]">
          <Suspense
            fallback={
              <div className="h-28 animate-pulse rounded-[1.75rem] border border-forest-900/10 bg-mist-50 md:h-24" />
            }
          >
            <BookingBar variant="overlay" />
          </Suspense>
        </div>
      </div>

      <IntroRetreat />

      {/* Desktop journey — hidden on mobile (merged into experiences narrative) */}
      <Section
        id="journey"
        eyebrow="A stay here follows the rhythm of the forest"
        title="From the trailhead to the fireside"
        intro="This is how most days unfold."
        className="hidden overflow-hidden md:block"
      >
        <JourneyTrail />
      </Section>

      <OrganicDivider className="hidden bg-mist-50 text-sage-100 md:block" />
      <StayTeaser />
      <OrganicDivider className="hidden bg-sage-100 text-forest-900 md:block" />

      <div className="hidden md:block">
        <SoundsSection audioSrc="/audio/forest-ambient.mp3" />
      </div>
      <OrganicDivider className="hidden bg-forest-900 text-mist-50 md:block" />

      <WildlifeStrip />

      <Section
        id="experiences"
        bleed
        align="spread"
        title="Waterfalls, spice groves and forest trails"
        intro="Follow crystal-clear streams to hidden cascades, walk through the plantations, meet the animals at the estate dairy, and close the day by the fire."
        headerAction={
          <Link href="/experiences" className={cn(buttonVariants({ variant: "outline" }), "self-start lg:self-auto")}>
            All experiences
          </Link>
        }
        className="pt-5 pb-6 md:pt-12 md:pb-[clamp(3rem,6vw,8rem)] [&_header]:mb-3 md:[&_header]:mb-16 [&_header_.site-prose]:hidden md:[&_header_.site-prose]:block [&_header_p.font-display]:hidden md:[&_header_p.font-display]:block"
      >
        <ExperienceStrip />
        <div className="hidden md:block">
          <ExperienceMarquee className="mt-16 md:mt-24" />
        </div>
      </Section>

      <MobileDiningSounds />
      <OrganicDivider className="hidden bg-mist-50 text-bark-700 md:block" />
      <div className="hidden md:block">
        <DiningTeaser />
      </div>

      <MobileGettingHereCard />
      <div className="hidden md:block">
        <OffroadBanner />
        <OrganicDivider className="bg-forest-900 text-sage-100" />
        <RouteMap />
        <DayTimeline />
      </div>

      <MobileSeasonPack />
      <Section
        id="seasons"
        tone="sage"
        align="spread"
        eyebrow="Best time to visit"
        title="Open all year, with a different mood each season"
        headerAction={
          <Link
            href="/plan-your-visit"
            className="link-grow self-start pb-0.5 text-sm font-medium text-forest-800 lg:self-auto"
          >
            Plan your visit and what to pack
          </Link>
        }
        className="hidden md:block"
      >
        <SeasonStrip />
      </Section>
      <OrganicDivider className="hidden bg-sage-100 text-mist-50 md:block" />

      <div className="hidden md:block">
        <PackTeaser />
        <Container>
          <OrganicDivider variant="leaf" />
        </Container>
        <GalleryTeaser />
      </div>
      <MobileGalleryGrid />

      <div className="hidden md:block">
        <GuestVoices />
      </div>

      <ClosingCta />
    </>
  );
}
