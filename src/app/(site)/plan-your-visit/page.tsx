import type { Metadata } from "next";
import Link from "next/link";
import { MonthBar, seasonColor } from "@/components/home/season-strip";
import { Grid, Prose } from "@/components/layout/container";
import { OrganicDivider } from "@/components/layout/organic-divider";
import { PageHero } from "@/components/layout/page-hero";
import { PackingChecklist } from "@/components/plan/packing-checklist";
import { breadcrumbJsonLd, faqPageJsonLd, JsonLd } from "@/components/seo/json-ld";
import { Accordion, type AccordionItem } from "@/components/ui/accordion";
import { ForestImage } from "@/components/ui/forest-image";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { seasons } from "@/content/seasons";
import { formatClockTime } from "@/lib/time";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Plan Your Visit",
  description:
    "When to visit Maha Devanila, what to pack for the trails and streams, and answers to common questions.",
  alternates: { canonical: "/plan-your-visit" },
};

const linkClass = "underline decoration-moss-500/40 underline-offset-4 hover:decoration-clay-500";

const faqs: AccordionItem[] = [
  {
    id: "reach",
    title: "How do I get to the retreat?",
    content: (
      <p>
        The closest major airport is Thiruvananthapuram (TRV), approx. 80–90 km away. Nagercoil Junction (NCJ) and
        Kanyakumari (CAPE) are the nearest railway stations. By road, the estate is reached via NH 44 and the
        Panagudi – Rosemiarpuram road.{" "}
        <Link href="/getting-here" className={linkClass}>
          Full directions
        </Link>
      </p>
    ),
  },
  {
    id: "car",
    title: "Can I drive my own car all the way?",
    content: (
      <p>
        The final {siteConfig.travel.offRoadKm} km is an off-road trail accessible only by 4-wheel drive. If you are
        arriving in a regular car or taxi, park at our designated base point and our estate drivers will transfer you
        and your luggage by 4x4 jeep. Guests with their own 4x4 vehicles are welcome to drive the trail with guidance
        from our team.
      </p>
    ),
  },
  {
    id: "when",
    title: "When is the best time to visit?",
    content: (
      <p>
        We welcome guests year-round. October to February brings cool mornings and full waterfalls; June to
        September is misty and green; March to May offers a shaded, quieter escape from the heat of the plains.
      </p>
    ),
  },
  {
    id: "kids",
    title: "Is the retreat suitable for children?",
    content: (
      <p>
        Yes. Families stay in spacious bamboo huts, and children can try organic farming, meet the animals at the
        estate dairy, and join evening games and stories around the campfire.{" "}
        <Link href="/experiences" className={linkClass}>
          Family experiences
        </Link>
      </p>
    ),
  },
  {
    id: "wildlife",
    title: "Is it safe with wildlife nearby?",
    content: (
      <p>
        All treks and stream visits are led by experienced local naturalists, and the huts sit in secure estate
        zones. We ask guests to keep a respectful distance from wildlife, stay on marked paths and carry a flashlight
        after dusk.{" "}
        <Link href="/wildlife-safety" className={linkClass}>
          Wildlife safety & etiquette
        </Link>
      </p>
    ),
  },
  {
    id: "food",
    title: "What food is served?",
    content: (
      <p>
        Authentic South Indian cuisine, with traditional vegetarian and non-vegetarian dishes made from fresh local
        ingredients. Mention any dietary needs in your special requests when booking.
      </p>
    ),
  },
  {
    id: "times",
    title: "What are the check-in and check-out times?",
    //.booking defaults
    content: (
      <p>
        Check-in is from {formatClockTime(siteConfig.booking.checkInTime)} and check-out is by{" "}
        {formatClockTime(siteConfig.booking.checkOutTime)}. Let
        us know your arrival time when you book so we can arrange your 4x4 transfer.
      </p>
    ),
  },
  {
    id: "screens",
    title: "Will I be able to work remotely?",
    // sample mobile signal / Wi-Fi availability before adding specifics
    content: (
      <p>
        The retreat is designed as a quiet, screen-free escape, and we gently suggest leaving the work laptop behind.
        If staying connected matters for your trip, please{" "}
        <Link href="/contact" className={linkClass}>
          contact us
        </Link>{" "}
        before booking.
      </p>
    ),
  },
];

/** Plain-text mirror of `faqs` above for FAQPage structured data — keep the two in sync. */
const faqJsonLd = faqPageJsonLd([
  {
    question: "How do I get to the retreat?",
    answer:
      "The closest major airport is Thiruvananthapuram (TRV), approx. 80–90 km away. Nagercoil Junction (NCJ) and Kanyakumari (CAPE) are the nearest railway stations. By road, the estate is reached via NH 44 and the Panagudi – Rosemiarpuram road.",
  },
  {
    question: "Can I drive my own car all the way?",
    answer: `The final ${siteConfig.travel.offRoadKm} km is an off-road trail accessible only by 4-wheel drive. If you are arriving in a regular car or taxi, park at our designated base point and our estate drivers will transfer you and your luggage by 4x4 jeep. Guests with their own 4x4 vehicles are welcome to drive the trail with guidance from our team.`,
  },
  {
    question: "When is the best time to visit?",
    answer:
      "We welcome guests year-round. October to February brings cool mornings and full waterfalls; June to September is misty and green; March to May offers a shaded, quieter escape from the heat of the plains.",
  },
  {
    question: "Is the retreat suitable for children?",
    answer:
      "Yes. Families stay in spacious bamboo huts, and children can try organic farming, meet the animals at the estate dairy, and join evening games and stories around the campfire.",
  },
  {
    question: "Is it safe with wildlife nearby?",
    answer:
      "All treks and stream visits are led by experienced local naturalists, and the huts sit in secure estate zones. We ask guests to keep a respectful distance from wildlife, stay on marked paths and carry a flashlight after dusk.",
  },
  {
    question: "What food is served?",
    answer:
      "Authentic South Indian cuisine, with traditional vegetarian and non-vegetarian dishes made from fresh local ingredients. Mention any dietary needs in your special requests when booking.",
  },
  {
    question: "What are the check-in and check-out times?",
    answer: `Check-in is from ${formatClockTime(siteConfig.booking.checkInTime)} and check-out is by ${formatClockTime(siteConfig.booking.checkOutTime)}. Let us know your arrival time when you book so we can arrange your 4x4 transfer.`,
  },
  {
    question: "Will I be able to work remotely?",
    answer:
      "The retreat is designed as a quiet, screen-free escape, and we gently suggest leaving the work laptop behind. If staying connected matters for your trip, please contact us before booking.",
  },
]);

const breadcrumbs = breadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Plan Your Visit", path: "/plan-your-visit" },
]);

export default function PlanYourVisitPage() {
  return (
    <>
      <JsonLd data={[faqJsonLd, breadcrumbs]} />
      <PageHero
        image="seasonPeak"
        eyebrow="Plan your visit"
        title="Each season paints the forest in a different mood"
        intro={`${siteConfig.brand.name} welcomes guests year-round. Here's what to expect, and what to bring.`}
      />

      <Section id="seasons" title="Best time to visit" className="pt-12 md:pt-16">
        <MonthBar className="mb-14 max-w-[56rem]" />
        <ol className="space-y-14 md:space-y-20">
          {seasons.map((season, index) => (
            <li key={season.id} className="site-grid items-center gap-y-8">
              <ForestImage
                slot={season.image}
                className={cn(
                  "col-span-12 aspect-[4/3] rounded-[2rem] lg:col-span-6",
                  index % 2 === 1 ? "lg:order-2 lg:col-start-7" : "lg:col-start-1",
                )}
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
              <div className={cn("col-span-12 lg:col-span-5", index % 2 === 1 ? "lg:order-1 lg:col-start-1" : "lg:col-start-8")}>
                <p className="flex items-center gap-2.5 font-display text-lg text-forest-900/70 italic">
                  <span aria-hidden className={cn("size-2.5 rounded-full", seasonColor[season.id])} />
                  {season.name}
                </p>
                <h3 className="mt-2 font-display text-3xl text-forest-900 md:text-4xl">{season.months}</h3>
                <Prose as="p" className="mt-4 text-lg leading-relaxed text-forest-900/75">
                  {season.summary}
                </Prose>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <OrganicDivider className="bg-mist-50 text-sage-100" />
      <Section
        id="packing"
        tone="sage"
        title="What to pack for your forest escape"
        intro="Keep it light, breathable, and ready for the trails and streams. Tick things off as you go — your list is saved on this device."
        className="scroll-mt-24 pt-12 md:pt-16"
      >
        <div className="site-grid mb-12 items-start gap-y-8 md:mb-16">
          <ForestImage
            slot="packingFlatlay"
            className="col-span-12 aspect-[3/2] rounded-[2rem] lg:col-span-6"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <p className="font-display text-lg text-forest-900/70 italic">Trail kit</p>
            <p className="mt-3 text-lg leading-relaxed text-forest-900/75">
              Sturdy shoes, a light daypack, binoculars for the canopy — pack for streams, mist and
              evenings by the fire.
            </p>
          </div>
        </div>
        <PackingChecklist />
      </Section>
      <OrganicDivider className="bg-sage-100 text-mist-50" />

      <Section id="faq" title="Questions guests ask" className="pt-14 md:pt-20">
        <Grid>
          <div className="col-span-12 lg:col-span-10 xl:col-span-9">
            <Accordion items={faqs} />
          </div>
        </Grid>
      </Section>
    </>
  );
}
