import type { Metadata } from "next";
import Link from "next/link";
import { Grid, Prose } from "@/components/layout/container";
import { OrganicDivider } from "@/components/layout/organic-divider";
import { PageHero } from "@/components/layout/page-hero";
import { buttonVariants } from "@/components/ui/button";
import { ForestImage } from "@/components/ui/forest-image";
import { Section } from "@/components/ui/section";
import { experiences } from "@/content/experiences";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Experiences",
  description:
    "Natural waterfalls and stream baths, a natural-water pool, spice plantation walks, organic farming, the estate dairy, guided forest treks and evening campfires.",
  alternates: { canonical: "/experiences" },
};

const familyDay = [
  "Settle into your family bamboo hut.",
  "Head out for a guided walk through coconut, coffee and arecanut plantations.",
  "Let the kids try organic farming and meet the animals at the estate dairy.",
  "Close the day with games and stories around the campfire.",
];

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        image="waterfall"
        eyebrow="Waterfalls, groves and forest trails"
        title="Days shaped by the forest"
        intro="Follow crystal-clear streams to hidden cascades, learn how spices are grown, get your hands in the soil, and walk the untouched southern Western Ghats with local naturalists."
      />

      <Section className="pt-12 md:pt-16">
        <div className="space-y-20 md:space-y-32">
          {experiences.map((experience, index) => {
            const flip = index % 2 === 1;
            return (
              <article
                key={experience.id}
                id={experience.id}
                className="site-grid scroll-mt-28 items-center gap-y-10"
              >
                <ForestImage
                  slot={experience.image}
                  className={cn(
                    "col-span-12 aspect-[4/3] lg:col-span-7",
                    flip
                      ? "rounded-[2rem_6rem_2rem_2rem] lg:order-2 lg:col-start-6"
                      : "rounded-[6rem_2rem_2rem_2rem] lg:col-start-1",
                  )}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                />
                <div className={cn("col-span-12 lg:col-span-4", flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-9")}>
                  <h2 className="font-display text-3xl leading-[1.1] text-forest-900 md:text-[2.6rem]">
                    {experience.title}
                  </h2>
                  <p className="mt-5 text-lg leading-relaxed text-forest-900/75">{experience.body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <OrganicDivider className="bg-mist-50 text-sage-100" />
      <Section
        tone="sage"
        eyebrow="A day for families"
        title="Farm life & bonfire stories"
        intro="A screen-free day the whole family can share."
        className="pt-12 md:pt-16"
      >
        <ol className="grid gap-8 sm:grid-cols-2 md:gap-[var(--site-gap)] lg:grid-cols-4">
          {familyDay.map((step, index) => (
            <li key={step} className="border-t border-forest-900/15 pt-5">
              <span className="font-display text-3xl text-moss-500">{index + 1}</span>
              <p className="mt-3 leading-relaxed text-forest-900/80">{step}</p>
            </li>
          ))}
        </ol>
      </Section>
      <OrganicDivider className="bg-sage-100 text-mist-50" />

      <Section className="pt-14 md:pt-20">
        <Grid className="items-end gap-y-10">
          <div className="col-span-12 lg:col-span-8">
            <h2 className="font-display text-3xl leading-[1.15] font-light text-balance text-forest-900 md:text-5xl">
              Every trek and stream visit is led by experienced local naturalists.
            </h2>
            <Prose as="p" className="mt-6 text-lg leading-relaxed text-forest-900/75">
              The estate borders a thriving wildlife corridor. Please read our wildlife safety and forest etiquette
              before you arrive.
            </Prose>
          </div>
          <div className="col-span-12 flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <Link href="/wildlife-safety" className={buttonVariants({ variant: "outline" })}>
              Wildlife safety
            </Link>
            <Link href="/book" className={buttonVariants()}>
              Check availability
            </Link>
          </div>
        </Grid>
      </Section>
    </>
  );
}
