import type { Metadata } from "next";
import Link from "next/link";
import { Grid, Prose } from "@/components/layout/container";
import { OrganicDivider } from "@/components/layout/organic-divider";
import { PageHero } from "@/components/layout/page-hero";
import { buttonVariants } from "@/components/ui/button";
import { ForestImage } from "@/components/ui/forest-image";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Dining",
  description:
    "Authentic South Indian cuisine — traditional vegetarian and non-vegetarian dishes made with fresh local ingredients, aromatic spices and homestyle recipes.",
  alternates: { canonical: "/dining" },
};

const crops = ["Black pepper", "Cloves", "Coffee", "Coconut", "Arecanut"];

export default function DiningPage() {
  return (
    <>
      <PageHero
        image="diningMeal"
        eyebrow="Dining"
        title="A true taste of Kerala & Tamil Nadu"
        intro="Authentic South Indian cuisine, with a delicious variety of traditional vegetarian and non-vegetarian dishes."
      />

      <Section className="pt-12 md:pt-16">
        <Grid className="gap-y-12">
          <div className="col-span-12 lg:col-span-6">
            <p className="font-display text-2xl leading-[1.35] font-light text-forest-900 md:text-[2.1rem]">
              Prepared with fresh local ingredients, aromatic spices and homestyle recipes, every meal offers a true
              taste of the region&apos;s rich culinary heritage.
            </p>
            <dl className="mt-12 space-y-8">
              <div className="border-t border-forest-900/10 pt-6">
                <dt className="font-display text-xl text-forest-900">Vegetarian and non-vegetarian</dt>
                <dd className="mt-2 leading-relaxed text-forest-900/75">
                  Traditional dishes from both kitchens of the south, cooked the homestyle way.
                </dd>
              </div>
              <div className="border-t border-forest-900/10 pt-6">
                <dt className="font-display text-xl text-forest-900">Dietary needs</dt>
                <dd className="mt-2 leading-relaxed text-forest-900/75">
                  Let us know about allergies or preferences in the special requests when you book.
                </dd>
              </div>
            </dl>
          </div>
          <ForestImage
            slot="diningSpices"
            className="aspect-[4/5] rounded-[2rem_6rem_2rem_2rem] col-span-12 lg:col-span-5 lg:col-start-8"
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
        </Grid>
      </Section>

      <OrganicDivider className="bg-mist-50 text-sage-100" />
      <Section tone="sage" title="From earth to table" className="pt-12 md:pt-16">
        <Grid className="gap-y-12">
          <div className="col-span-12 lg:col-span-6">
            <Prose as="p" className="text-lg leading-relaxed text-forest-900/75">
              The estate is a working landscape. Groves of spice and plantation crops are sustainably cultivated and
              harvested here, alongside chemical-free farming and the estate dairy — a chance to see where fresh,
              wholesome food comes from.
            </Prose>
            <Link href="/experiences#spice-walks" className={cn(buttonVariants({ variant: "outline" }), "mt-8")}>
              Join a spice walk
            </Link>
          </div>
          <ul className="flex flex-wrap content-start gap-3 col-span-12 lg:col-span-5 lg:col-start-8">
            {crops.map((crop) => (
              <li
                key={crop}
                className="rounded-full border border-forest-900/15 px-5 py-2.5 font-display text-lg text-forest-900"
              >
                {crop}
              </li>
            ))}
          </ul>
        </Grid>
      </Section>
      <OrganicDivider className="bg-sage-100 text-mist-50" />

      <Section className="pt-14 md:pt-20">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-[24ch] font-display text-3xl leading-[1.15] font-light text-forest-900 md:text-4xl">
            Unhurried mornings, homestyle meals.
          </h2>
          <Link href="/book" className={buttonVariants({ size: "lg" })}>
            Check availability
          </Link>
        </div>
      </Section>
    </>
  );
}
