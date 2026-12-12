import type { ImageSlot } from "@/config/images";

/** Brochure page 15 — Best Time to Visit */
export const seasons = [
  {
    id: "peak",
    months: "October to February",
    name: "Peak Bliss",
    image: "seasonPeak",
    summary:
      "Crisp, cool mountain mornings, pleasant breezy days (20°C–30°C), clear starry nights for campfires, and lush post-monsoon waterfalls at their fullest.",
    short: "Cool mornings, starry campfire nights, waterfalls at their fullest.",
  },
  {
    id: "monsoon",
    months: "June to September",
    name: "Monsoon Magic",
    image: "seasonMonsoon",
    summary:
      "Dramatic mist rolling through the bamboo canopy, emerald-green plantations, and rushing forest streams — ideal for rain-lovers seeking quiet solitude.",
    short: "Mist through the bamboo, rushing streams, quiet solitude.",
  },
  {
    id: "summer",
    months: "March to May",
    name: "Warm & Breezy Escape",
    image: "seasonSummer",
    summary:
      "While coastal plains warm up, the shaded forest canopy and cool mountain streams offer a refreshing retreat with fewer crowds.",
    short: "Shaded canopy and cool streams, with fewer crowds.",
  },
] as const satisfies ReadonlyArray<{
  id: string;
  months: string;
  name: string;
  image: ImageSlot;
  summary: string;
  short: string;
}>;
