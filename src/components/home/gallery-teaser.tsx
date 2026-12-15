import Link from "next/link";
import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { ForestImage } from "@/components/ui/forest-image";
import type { ImageSlot } from "@/config/images";
import { cn } from "@/lib/utils";

const tiles: { slot: ImageSlot; ratio: string; caption: string }[] = [
  { slot: "hutExterior", ratio: "aspect-[3/4]", caption: "Bamboo huts in the forest canopy" },
  { slot: "waterfall", ratio: "aspect-[4/5]", caption: "A hidden cascade on a mountain stream" },
  { slot: "spiceWalk", ratio: "aspect-[4/3]", caption: "Spice and plantation groves" },
  { slot: "hornbill", ratio: "aspect-square", caption: "A Malabar giant squirrel in the canopy" },
  { slot: "campfire", ratio: "aspect-[3/4]", caption: "Evening campfire under the stars" },
  { slot: "naturalPool", ratio: "aspect-[4/3]", caption: "The natural-water swimming pool" },
  { slot: "diningMeal", ratio: "aspect-square", caption: "Traditional South Indian cooking" },
  { slot: "forestTrek", ratio: "aspect-[4/5]", caption: "A guided trek through the forest" },
];

export function GalleryTeaser() {
  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative bg-mist-50 py-[clamp(4.5rem,8vw,8rem)]">
      <Container className="mb-12 flex flex-col gap-6 md:mb-16 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="mb-5 font-display text-base text-moss-500 italic md:text-lg">Gallery</p>
          <h2 id="gallery-title" className="type-section font-display font-light text-balance text-forest-900">
            A glimpse of the huts, streams, groves and trails
          </h2>
        </div>
        <Link href="/gallery" className={cn(buttonVariants({ variant: "outline" }), "self-start lg:self-auto")}>
          View gallery
        </Link>
      </Container>

      <ul className="columns-2 gap-2 px-2 md:columns-3 md:gap-3 md:px-3 xl:columns-4">
        {tiles.map((tile) => (
          <li key={tile.slot} className="mb-2 break-inside-avoid md:mb-3">
            <Link
              href="/gallery"
              className="group img-zoom relative block overflow-hidden rounded-[1.25rem]"
              aria-label={`${tile.caption} — open the gallery`}
            >
              <ForestImage
                slot={tile.slot}
                alt={tile.caption}
                className={tile.ratio}
                sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
              />
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-forest-900/75 to-transparent p-4 pt-12 text-sm text-mist-50 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                {tile.caption}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
