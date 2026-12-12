import type { ImageSlot } from "@/config/images";

/** Brochure pages 6–9 and 11 */
export const experiences = [
  {
    id: "waterfalls",
    title: "Natural waterfalls & stream baths",
    image: "waterfall",
    short: "Follow mountain streams to hidden cascades for a cool forest dip.",
    body: "Follow crystal-clear mountain streams to hidden cascades, where you can take a refreshing dip in cool, pure forest waters.",
  },
  {
    id: "pool",
    title: "Natural swimming pool",
    image: "naturalPool",
    short: "A pool fed by pure, flowing water from the surrounding forest.",
    body: "Immerse yourself in the refreshing embrace of nature at our natural-water swimming pool. Fed by pure, flowing water from the surrounding forest, the pool offers a uniquely refreshing swim amidst lush greenery. Surrounded by birdsong and flowing streams, every dip becomes a moment of pure tranquillity — the perfect place to unwind, cool off and reconnect with nature.",
  },
  {
    id: "spice-walks",
    title: "Spice & plantation walks",
    image: "spiceWalk",
    short: "Fragrant groves of pepper, cloves, coffee, coconut and arecanut.",
    body: "Stroll through fragrant groves flourishing with black pepper, cloves, coffee beans, coconuts, and arecanuts, and learn how each crop is sustainably cultivated and harvested.",
  },
  {
    id: "farm-dairy",
    title: "Organic farming & dairy",
    image: "organicFarm",
    short: "Hands-on, chemical-free farming and a visit to the estate dairy.",
    body: "Get hands-on with chemical-free farming practices and visit our estate dairy — a joyful, educational experience for kids to connect with farm animals and see where fresh, wholesome food comes from.",
  },
  {
    id: "trekking",
    title: "Guided forest trekking",
    image: "forestTrek",
    short: "Winding trails, rare flora, exotic birds and valley viewpoints.",
    body: "Explore winding trails through the untouched southern Western Ghats, discovering rare flora, exotic birds, and panoramic valley viewpoints. Every trek is led by experienced local naturalists who know the terrain intimately.",
  },
  {
    id: "campfire",
    title: "Evening campfire",
    image: "campfire",
    short: "Starlit skies, crackling flames and unhurried conversations.",
    body: "Starlit skies, crackling flames, and unhurried conversations to close out the day — with games and stories around the fire for the little ones.",
  },
] as const satisfies ReadonlyArray<{
  id: string;
  title: string;
  image: ImageSlot;
  short: string;
  body: string;
}>;
