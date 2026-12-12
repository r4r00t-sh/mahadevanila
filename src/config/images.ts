/**
 * Image slot registry.
 *
 * Every photo on the site is referenced by slot name. Until real photography
 * arrives, each slot points at a muted SVG placeholder in /images/placeholders.
 * To go live with a photo: drop the file at `photo` and set `src` to the same path.
 * See public/images/README.md for the full shot list.
 */

const P = "/images/placeholders";

export const imageSlots = {
  heroCanopy: {
    src: `${P}/canopy.svg`,
    photo: "/images/hero/forest-canopy.jpg",
    alt: "Mist drifting over layered forest ridges of the southern Western Ghats",
  },
  retreatHills: {
    src: `${P}/plantation.svg`,
    photo: "/images/retreat/emerald-hills.jpg",
    alt: "Emerald hills and spice plantations around the retreat",
  },
  hutExterior: {
    src: `${P}/hut.svg`,
    photo: "/images/stay/bamboo-hut-exterior.jpg",
    alt: "A handcrafted bamboo hut nestled inside the forest canopy",
  },
  hutInterior: {
    src: `${P}/hut.svg`,
    photo: "/images/stay/bamboo-hut-interior.jpg",
    alt: "Inside a bamboo hut, with the forest just outside the window",
  },
  hutFamily: {
    src: `${P}/hut.svg`,
    photo: "/images/stay/family-hut.jpg",
    alt: "A spacious family bamboo hut among the trees",
  },
  canopyMorning: {
    src: `${P}/canopy.svg`,
    photo: "/images/stay/misty-morning.jpg",
    alt: "Misty mountain view at first light from the huts",
  },
  waterfall: {
    src: `${P}/waterfall.svg`,
    photo: "/images/experiences/waterfall-cascade.jpg",
    alt: "A hidden cascade fed by a crystal-clear mountain stream",
  },
  streamBath: {
    src: `${P}/waterfall.svg`,
    photo: "/images/experiences/stream-bath.jpg",
    alt: "Guests taking a dip in cool forest stream water",
  },
  naturalPool: {
    src: `${P}/pool.svg`,
    photo: "/images/experiences/natural-pool.jpg",
    alt: "The natural-water swimming pool surrounded by lush greenery",
  },
  spiceWalk: {
    src: `${P}/plantation.svg`,
    photo: "/images/experiences/spice-walk.jpg",
    alt: "A walk through groves of black pepper, cloves, coffee and arecanut",
  },
  organicFarm: {
    src: `${P}/farm.svg`,
    photo: "/images/experiences/organic-farm.jpg",
    alt: "Hands-on chemical-free farming on the estate",
  },
  estateDairy: {
    src: `${P}/farm.svg`,
    photo: "/images/experiences/estate-dairy.jpg",
    alt: "Farm animals grazing at the estate dairy",
  },
  campfire: {
    src: `${P}/campfire.svg`,
    photo: "/images/experiences/campfire.jpg",
    alt: "An evening campfire beneath a starlit sky",
  },
  forestTrek: {
    src: `${P}/trail.svg`,
    photo: "/images/experiences/forest-trek.jpg",
    alt: "A guided trek along a winding trail through the forest",
  },
  hornbill: {
    src: `${P}/hornbill.svg`,
    photo: "/images/wildlife/hornbill.jpg",
    alt: "An Indian hornbill perched on a branch in the canopy",
  },
  offRoadJeep: {
    src: `${P}/trail.svg`,
    photo: "/images/getting-here/4x4-trail.jpg",
    alt: "The rugged 4x4 jeep trail leading into the estate",
  },
  diningMeal: {
    src: `${P}/dining.svg`,
    photo: "/images/dining/south-indian-meal.jpg",
    alt: "A traditional South Indian meal served on a banana leaf",
  },
  diningSpices: {
    src: `${P}/dining.svg`,
    photo: "/images/dining/estate-spices.jpg",
    alt: "Aromatic spices grown on the estate",
  },
  seasonPeak: {
    src: `${P}/canopy.svg`,
    photo: "/images/seasons/october-february.jpg",
    alt: "Clear, cool mountain morning in the post-monsoon season",
  },
  seasonMonsoon: {
    src: `${P}/waterfall.svg`,
    photo: "/images/seasons/june-september.jpg",
    alt: "Mist rolling through the bamboo canopy during the monsoon",
  },
  seasonSummer: {
    src: `${P}/pool.svg`,
    photo: "/images/seasons/march-may.jpg",
    alt: "Shaded forest canopy and cool streams in the warmer months",
  },
} as const satisfies Record<string, { src: string; photo: string; alt: string }>;

export type ImageSlot = keyof typeof imageSlots;
