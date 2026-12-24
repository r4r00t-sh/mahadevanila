import type { Metadata } from "next";
import { GalleryGrid, type GalleryItem } from "@/components/gallery/gallery-grid";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/section";
import { getImageStore } from "@/lib/store/images";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Bamboo huts, waterfalls, spice plantations, farm life and forest trails at Maha Devanila.",
  alternates: { canonical: "/gallery" },
};

const items: GalleryItem[] = [
  { slot: "hutExterior", category: "stay", ratio: "portrait", caption: "Bamboo huts in the forest canopy" },
  { slot: "waterfall", category: "water", ratio: "portrait", caption: "A hidden cascade on a mountain stream" },
  { slot: "spiceWalk", category: "estate", ratio: "landscape", caption: "Spice and plantation groves" },
  { slot: "canopyMorning", category: "stay", ratio: "landscape", caption: "Misty mornings from the huts" },
  { slot: "hornbill", category: "forest", ratio: "square", caption: "A Malabar giant squirrel in the canopy" },
  { slot: "naturalPool", category: "water", ratio: "landscape", caption: "The natural-water swimming pool" },
  { slot: "campfire", category: "evenings", ratio: "portrait", caption: "Evening campfire under the stars" },
  { slot: "diningMeal", category: "dining", ratio: "square", caption: "Traditional South Indian cooking" },
  { slot: "estateDairy", category: "estate", ratio: "landscape", caption: "Farm animals at the estate dairy" },
  { slot: "forestTrek", category: "forest", ratio: "portrait", caption: "A guided trek through the forest" },
  { slot: "hutInterior", category: "stay", ratio: "landscape", caption: "Inside a bamboo hut" },
  { slot: "streamBath", category: "water", ratio: "square", caption: "Stream baths in cool forest water" },
  { slot: "organicFarm", category: "estate", ratio: "portrait", caption: "Chemical-free farming, hands-on" },
  { slot: "diningSpices", category: "dining", ratio: "landscape", caption: "Aromatic spices from the estate" },
  { slot: "offRoadJeep", category: "forest", ratio: "landscape", caption: "The 4x4 trail into the estate" },
  { slot: "hutFamily", category: "stay", ratio: "portrait", caption: "Room for the whole family" },
];

export default async function GalleryPage() {
  const extras = (await getImageStore()).extras.map(
    (item): GalleryItem => ({
      id: item.id,
      src: item.src,
      alt: item.alt,
      category: item.category,
      ratio: "landscape",
      caption: item.caption,
    }),
  );
  return (
    <>
      <PageHero
        image="canopyMorning"
        size="compact"
        title="Gallery"
        intro="A glimpse of the huts, streams, groves and trails that make up a stay here."
      />
      <Section className="pt-10 md:pt-14">
        <GalleryGrid items={[...extras, ...items]} />
      </Section>
    </>
  );
}
