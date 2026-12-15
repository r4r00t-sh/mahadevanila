/**
 * Image slot registry.
 *
 * Every photo on the site is referenced by slot name. Real photography lives
 * under /images/...; any slot still on a placeholder SVG is awaiting a fitting shot.
 * See public/images/README.md for the full shot list.
 */

const P = "/images/placeholders";

export const imageSlots = {
  heroCanopy: {
    src: "/images/hero/forest-canopy.jpg",
    photo: "/images/hero/forest-canopy.jpg",
    alt: "Mist drifting over layered forest ridges of the southern Western Ghats",
  },
  retreatHills: {
    src: "/images/retreat/emerald-hills.jpg",
    photo: "/images/retreat/emerald-hills.jpg",
    alt: "Emerald hills and spice plantations around the retreat",
  },
  hutExterior: {
    src: "/images/stay/bamboo-hut-exterior.jpg",
    photo: "/images/stay/bamboo-hut-exterior.jpg",
    alt: "A handcrafted bamboo hut nestled inside the forest canopy",
  },
  hutInterior: {
    src: "/images/stay/bamboo-hut-interior.jpg",
    photo: "/images/stay/bamboo-hut-interior.jpg",
    alt: "Inside a bamboo hut, with the forest just outside the window",
  },
  hutFamily: {
    src: "/images/stay/family-hut.jpg",
    photo: "/images/stay/family-hut.jpg",
    alt: "A spacious family bamboo hut among the trees",
  },
  canopyMorning: {
    src: "/images/stay/misty-morning.jpg",
    photo: "/images/stay/misty-morning.jpg",
    alt: "Misty mountain view at first light from the huts",
  },
  waterfall: {
    src: "/images/experiences/waterfall-cascade.jpg",
    photo: "/images/experiences/waterfall-cascade.jpg",
    alt: "A hidden cascade fed by a crystal-clear mountain stream",
  },
  streamBath: {
    src: "/images/experiences/stream-bath.jpg",
    photo: "/images/experiences/stream-bath.jpg",
    alt: "Cool forest stream water for a quiet dip",
  },
  naturalPool: {
    src: "/images/experiences/natural-pool.jpg",
    photo: "/images/experiences/natural-pool.jpg",
    alt: "A natural forest pool surrounded by lush greenery",
  },
  spiceWalk: {
    src: "/images/experiences/spice-walk.jpg",
    photo: "/images/experiences/spice-walk.jpg",
    alt: "A walk through groves of arecanut and estate plantations",
  },
  organicFarm: {
    src: "/images/experiences/organic-farm.jpg",
    photo: "/images/experiences/organic-farm.jpg",
    alt: "A traditional thatched farm hut on the estate",
  },
  estateDairy: {
    src: "/images/experiences/estate-dairy.jpg",
    photo: "/images/experiences/estate-dairy.jpg",
    alt: "Farm animals grazing at the estate dairy",
  },
  campfire: {
    src: "/images/experiences/campfire.jpg",
    photo: "/images/experiences/campfire.jpg",
    alt: "An evening campfire beneath the forest canopy",
  },
  forestTrek: {
    src: "/images/experiences/forest-trek.jpg",
    photo: "/images/experiences/forest-trek.jpg",
    alt: "A guided trek along a winding trail through the forest",
  },
  hornbill: {
    src: "/images/wildlife/forest-wildlife.jpg",
    photo: "/images/wildlife/forest-wildlife.jpg",
    alt: "A Malabar giant squirrel in the forest canopy",
  },
  offRoadJeep: {
    src: "/images/getting-here/4x4-trail.jpg",
    photo: "/images/getting-here/4x4-trail.jpg",
    alt: "The rugged 4x4 jeep trail leading into the estate",
  },
  diningMeal: {
    src: "/images/dining/south-indian-meal.jpg",
    photo: "/images/dining/south-indian-meal.jpg",
    alt: "Idli with sambar and chutneys served on a banana leaf",
  },
  diningSpices: {
    src: "/images/dining/estate-spices.jpg",
    photo: "/images/dining/estate-spices.jpg",
    alt: "Fresh green peppercorns growing on the estate",
  },
  seasonPeak: {
    src: "/images/seasons/october-february.jpg",
    photo: "/images/seasons/october-february.jpg",
    alt: "Clear, cool mountain morning in the post-monsoon season",
  },
  seasonMonsoon: {
    src: "/images/seasons/june-september.jpg",
    photo: "/images/seasons/june-september.jpg",
    alt: "Mist rolling through the forest canopy during the monsoon",
  },
  seasonSummer: {
    src: "/images/seasons/march-may.jpg",
    photo: "/images/seasons/march-may.jpg",
    alt: "Shaded forest canopy and cool streams in the warmer months",
  },
  packingFlatlay: {
    src: "/images/plan/what-to-pack.jpg",
    photo: "/images/plan/what-to-pack.jpg",
    alt: "Trail essentials laid out for a forest escape — boots, pack, map and binoculars",
  },
} as const satisfies Record<string, { src: string; photo: string; alt: string }>;

export type ImageSlot = keyof typeof imageSlots;
