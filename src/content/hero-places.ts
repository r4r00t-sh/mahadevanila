/**
 * Hero place circles — default active is Misty Peaks (original canopy).
 */
export const heroPlaces = [
  {
    id: "peaks",
    label: "Misty Peaks",
    src: "/images/hero/forest-canopy.jpg",
    thumb: "/images/hero/circles/peaks.webp",
    caption: "Kanyakumari district · Western Ghats",
  },
  {
    id: "falls",
    label: "Waterfall Trail",
    src: "/images/hero/mosaic/hero-4.webp",
    thumb: "/images/hero/circles/falls.webp",
    caption: "Short walks · Monsoon season",
  },
  {
    id: "forest",
    label: "Ancient Forest",
    src: "/images/hero/mosaic/hero-2.webp",
    thumb: "/images/hero/circles/forest.webp",
    caption: "Old-growth canopy",
  },
  {
    id: "stay",
    label: "Your Stay",
    src: "/images/hero/mosaic/hero-3.webp",
    thumb: "/images/hero/circles/stay.webp",
    caption: "Quiet rooms among the trees",
  },
] as const;

export type HeroPlace = {
  id: string;
  label: string;
  src: string;
  thumb: string;
  caption: string;
};

export const heroDefaultPlaceId = "peaks" as const;
