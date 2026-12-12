import type { Metadata } from "next";
import Link from "next/link";
import { Grid, Prose } from "@/components/layout/container";
import { OrganicDivider } from "@/components/layout/organic-divider";
import { PageHero } from "@/components/layout/page-hero";
import { buttonVariants } from "@/components/ui/button";
import { ForestImage } from "@/components/ui/forest-image";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Maha Devanila is a quiet, screen-free forest retreat at Mahendragiri Thidal, on the southern tip of the Western Ghats.",
  alternates: { canonical: "/about" },
};

const linkClass = "underline decoration-moss-500/40 underline-offset-4 hover:decoration-clay-500";

const threads = [
  {
    title: "Stay in the canopy",
    body: "Handcrafted bamboo huts sit inside the forest, with space for couples and families who want privacy without leaving the trees.",
    href: "/stay",
    label: "See the huts",
  },
  {
    title: "Days shaped by the forest",
    body: "Guided treks, stream baths, spice walks, the estate dairy, organic farming, and a natural-water pool follow the rhythm of the land.",
    href: "/experiences",
    label: "Explore experiences",
  },
  {
    title: "A kitchen of the south",
    body: "Meals are homestyle Kerala and Tamil Nadu cooking, built from local produce, plantation spices, and recipes that taste like the region.",
    href: "/dining",
    label: "Read about dining",
  },
  {
    title: "Guests of a living forest",
    body: "The estate borders a wildlife corridor. We walk with naturalists, keep distance, and leave only footprints.",
    href: "/wildlife-safety",
    label: "Wildlife and etiquette",
  },
];

export default function AboutPage() {
  const { brand, address, travel } = siteConfig;

  return (
    <>
      <PageHero
        image="retreatHills"
        eyebrow="About the retreat"
        title="A sanctuary at the southern tip of the Western Ghats"
        intro={`${brand.name} is a quiet, screen-free forest stay in ${address.line2.split(",")[0]}, Tamil Nadu.`}
      />

      <Section className="pt-12 md:pt-16">
        <Grid className="items-start gap-y-12">
          <Prose className="col-span-12 space-y-5 text-lg leading-relaxed text-forest-900/75 lg:col-span-7">
            <p>
              Tucked away at Mahendragiri Thidal, {brand.name} is a timeless sanctuary where emerald hills meet
              untouched tropical wilderness. Misty spice plantations, bamboo groves, and the biodiversity of South
              India&apos;s oldest mountain range sit right outside the huts.
            </p>
            <p>
              The retreat is run by {brand.legalEntity}. Guests come to slow down: a romantic hideaway beneath a
              canopy of stars, or a screen-free nature stay for the family. The last {travel.offRoadKm} km is an
              off-road trail, reached by 4x4 from the base point.
            </p>
            <p>
              We keep the stay simple on purpose. Check in, put the phone away, listen to waterfalls and birds, and
              let the forest set the pace. {siteConfig.sustainabilityLine}
            </p>
          </Prose>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <ForestImage
              slot="canopyMorning"
              className="organic-mask aspect-[4/5]"
              sizes="(min-width: 1024px) 32vw, 100vw"
            />
            <p className="mt-4 text-sm leading-relaxed text-forest-900/60">
              {address.full}. Access via {address.accessVia}.
            </p>
          </div>
        </Grid>
      </Section>

      <OrganicDivider className="bg-mist-50 text-forest-900" />
      <Section tone="forest" title="What the stay is made of" className="pt-12 md:pt-16">
        <ul className="grid gap-x-[var(--site-gap)] gap-y-12 md:grid-cols-2 xl:gap-x-24">
          {threads.map((item) => (
            <li key={item.title} className="border-t border-mist-50/15 pt-7">
              <h3 className="font-display text-2xl md:text-3xl">{item.title}</h3>
              <p className="mt-3 max-w-[46ch] leading-relaxed text-mist-50/75">{item.body}</p>
              <Link
                href={item.href}
                className="mt-4 inline-block text-sm text-sage-200 underline decoration-sage-200/40 underline-offset-4 hover:text-mist-50 hover:decoration-mist-50"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <OrganicDivider className="bg-forest-900 text-mist-50" />

      <Section title="Finding us" className="pt-14 md:pt-20">
        <Grid className="items-end gap-y-10">
          <Prose className="col-span-12 max-w-[42rem] space-y-4 text-lg leading-relaxed text-forest-900/75 lg:col-span-7">
            <p>
              The closest major airport is Thiruvananthapuram. Nagercoil Junction and Kanyakumari are the nearest
              railway stations. From the plains, the estate is reached via the Panagudi – Rosemiarpuram road, then
              the {travel.offRoadKm} km forest trail.
            </p>
            <p>
              Plan the journey on{" "}
              <Link href="/getting-here" className={linkClass}>
                Getting Here
              </Link>
              , check seasons and packing on{" "}
              <Link href="/plan-your-visit" className={linkClass}>
                Plan Your Visit
              </Link>
              , or write to us from{" "}
              <Link href="/contact" className={linkClass}>
                Contact
              </Link>
              .
            </p>
          </Prose>
          <div className="col-span-12 flex flex-wrap gap-3 lg:col-span-4 lg:col-start-9 lg:justify-end">
            <Link href="/book" className={cn(buttonVariants({ size: "lg" }))}>
              Book a stay
            </Link>
            <Link href="/gallery" className={cn(buttonVariants({ variant: "outline", size: "lg" }))}>
              View the gallery
            </Link>
          </div>
        </Grid>
      </Section>
    </>
  );
}
