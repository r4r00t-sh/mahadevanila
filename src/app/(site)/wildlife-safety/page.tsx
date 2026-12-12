import type { Metadata } from "next";
import { Flashlight, Footprints, Hand, ShieldCheck, type LucideIcon } from "lucide-react";
import { Grid, Prose } from "@/components/layout/container";
import { OrganicDivider } from "@/components/layout/organic-divider";
import { PageHero } from "@/components/layout/page-hero";
import { ForestImage } from "@/components/ui/forest-image";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Wildlife Safety & Forest Etiquette",
  description:
    "Living Harmony: how we keep guests safe and the forest undisturbed along the edge of a thriving Western Ghats wildlife corridor.",
  alternates: { canonical: "/wildlife-safety" },
};

const mammals = [
  "Wild elephants",
  "Tigers",
  "Leopards",
  "Sloth bears",
  "Sambar deer",
  "Nilgiri langurs",
  "Wild hares",
];

const birds = ["Indian hornbills", "Emerald doves", "Dozens of rare endemic species"];

const principles: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: "Guided & secure exploration",
    body: "All forest treks and stream visits are led by experienced local naturalists who know the terrain intimately. Our bamboo huts are thoughtfully situated in secure estate zones, so you can rest easy day and night.",
    icon: ShieldCheck,
  },
  {
    title: "Keep a respectful distance",
    body: "If you spot wildlife along the trails, pause, admire quietly, and never approach, feed, or startle the animals — you are stepping into their natural home.",
    icon: Hand,
  },
  {
    title: "Leave only footprints",
    body: "Help us keep the Western Ghats pristine by carrying back all wrappers, avoiding single-use plastics, and keeping noise low so the sounds of the forest remain undisturbed.",
    icon: Footprints,
  },
  {
    title: "Stay on marked paths",
    body: "After dusk, unwind by the campfire or within the estate grounds, and always carry a flashlight when walking between huts.",
    icon: Flashlight,
  },
];

export default function WildlifeSafetyPage() {
  return (
    <>
      <PageHero
        image="hornbill"
        eyebrow="Wildlife safety & forest etiquette"
        title="Living Harmony"
        intro={`At ${siteConfig.brand.name}, your safety and the well-being of the forest go hand in hand.`}
      />

      <Section id="biodiversity" title="Wildlife and biodiversity" className="pt-12 md:pt-16">
        <Grid className="gap-y-12">
          <Prose className="col-span-12 space-y-5 text-lg leading-relaxed text-forest-900/75 lg:col-span-7">
            <p>
              Sitting right along the edge of the untamed southern Western Ghats, {siteConfig.brand.name} borders a
              thriving wildlife corridor teeming with life.
            </p>
            <p>
              Lucky early risers and keen-eyed trekkers may catch glimpses — or spot the fresh tracks — of majestic
              forest inhabitants, including wild elephants, tigers, leopards, and sloth bears, alongside graceful
              sambar deer, Nilgiri langurs swinging through the canopy, and wild hares darting across the undergrowth.
            </p>
            <p>
              Overhead, the estate is a vibrant sanctuary for birdwatchers, alive with the sights and calls of Indian
              hornbills, emerald doves, and dozens of rare endemic species.
            </p>
            <p>
              Experienced from the safety of guided trails or heard echoing softly from your bamboo hut, the presence
              of these wild neighbours is a humbling reminder that you are a guest in one of South India&apos;s richest
              living ecosystems.
            </p>
          </Prose>
          <aside className="col-span-12 lg:col-span-4 lg:col-start-9">
            <div className="rounded-[2rem] bg-sage-100 p-7 md:p-9">
              <h3 className="font-display text-xl text-forest-900">Our wild neighbours</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {mammals.map((name) => (
                  <li key={name} className="rounded-full bg-mist-50 px-4 py-2 text-sm text-forest-900">
                    {name}
                  </li>
                ))}
              </ul>
              <h3 className="mt-8 font-display text-xl text-forest-900">Overhead</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {birds.map((name) => (
                  <li key={name} className="rounded-full bg-mist-50 px-4 py-2 text-sm text-forest-900">
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </Grid>
      </Section>

      <OrganicDivider className="bg-mist-50 text-forest-900" />
      <Section tone="forest" title="How we explore together" className="pt-12 md:pt-16">
        <ul className="grid gap-x-[var(--site-gap)] gap-y-12 md:grid-cols-2 xl:gap-x-24">
          {principles.map(({ title, body, icon: Icon }) => (
            <li key={title} className="border-t border-mist-50/15 pt-7">
              <Icon aria-hidden className="size-6 text-sage-200" strokeWidth={1.5} />
              <h3 className="mt-5 font-display text-2xl md:text-3xl">{title}</h3>
              <p className="mt-3 max-w-[46ch] leading-relaxed text-mist-50/75">{body}</p>
            </li>
          ))}
        </ul>
      </Section>
      <OrganicDivider className="bg-forest-900 text-mist-50" />

      <Section className="pt-14 md:pt-20">
        <Grid className="items-center gap-y-10">
          <ForestImage slot="forestTrek" className="col-span-12 aspect-[4/3] rounded-[2rem] lg:col-span-5" />
          <p className="col-span-12 font-display text-3xl leading-[1.2] font-light text-balance text-forest-900 md:text-[2.6rem] lg:col-span-6 lg:col-start-7">
            You are a guest in one of South India&apos;s richest living ecosystems. Tread lightly, and listen.
          </p>
        </Grid>
      </Section>
    </>
  );
}
