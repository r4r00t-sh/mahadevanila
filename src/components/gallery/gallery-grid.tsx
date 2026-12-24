"use client";

import { useState } from "react";
import { ForestImage } from "@/components/ui/forest-image";
import type { ImageSlot } from "@/config/images";
import { cn } from "@/lib/utils";

export const galleryCategories = [
  { id: "all", label: "All" },
  { id: "stay", label: "Stay" },
  { id: "water", label: "Waterfalls & pool" },
  { id: "estate", label: "Estate & farm" },
  { id: "forest", label: "Forest & wildlife" },
  { id: "dining", label: "Dining" },
  { id: "evenings", label: "Evenings" },
] as const;

type CategoryId = Exclude<(typeof galleryCategories)[number]["id"], "all">;

export type GalleryItem = {
  id?: string;
  slot?: ImageSlot;
  src?: string;
  alt?: string;
  category: CategoryId;
  ratio: "portrait" | "landscape" | "square";
  caption: string;
};

const ratioClass: Record<GalleryItem["ratio"], string> = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
};

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState<(typeof galleryCategories)[number]["id"]>("all");
  const visible = active === "all" ? items : items.filter((item) => item.category === active);

  return (
    <div>
      <div role="group" aria-label="Filter photos" className="-mx-[var(--site-pad)] mb-10 flex gap-2 overflow-x-auto px-[var(--site-pad)] pb-2 md:mx-0 md:flex-wrap md:px-0">
        {galleryCategories.map((category) => (
          <button
            key={category.id}
            type="button"
            aria-pressed={active === category.id}
            onClick={() => setActive(category.id)}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-sm transition-colors",
              active === category.id
                ? "border-forest-900 bg-forest-900 text-mist-50"
                : "border-forest-900/15 text-forest-900/80 hover:border-forest-900/40",
            )}
          >
            {category.label}
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} photos
      </p>

      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4 md:gap-5">
        {visible.map((item, index) => (
          <li key={item.id ?? `${item.slot}-${index}`} className="mb-4 break-inside-avoid md:mb-5">
            <figure>
              <ForestImage
                slot={item.slot}
                src={item.src}
                alt={item.alt ?? item.caption}
                className={cn("rounded-[1.25rem]", ratioClass[item.ratio])}
                sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
              <figcaption className="mt-2 px-1 text-sm text-forest-900/65">{item.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
