/** Brochure page 14 — What to Pack for Your Forest Escape */
export const packingList = [
  {
    id: "footwear",
    title: "Footwear",
    items: [
      { id: "trek-shoes", label: "Sturdy, broken-in trekking or walking shoes with good grip" },
      { id: "sandals", label: "Waterproof sandals or floaters for stream baths and waterfalls" },
    ],
  },
  {
    id: "clothing",
    title: "Clothing",
    items: [
      { id: "cottons", label: "Lightweight, breathable cottons in earthy tones" },
      { id: "long-sleeves", label: "Long-sleeved shirts and trousers for the trails" },
      { id: "sweater", label: "A light sweater or shawl for misty mornings and campfire nights" },
    ],
  },
  {
    id: "stream-rain",
    title: "Stream & rain gear",
    items: [
      { id: "swimwear", label: "Swimwear" },
      { id: "towels", label: "Quick-dry towels for waterfall dips" },
      { id: "raincoat", label: "A compact raincoat or poncho" },
    ],
  },
  {
    id: "trail",
    title: "Trail essentials",
    items: [
      { id: "daypack", label: "A small daypack" },
      { id: "bottle", label: "Reusable water bottle" },
      { id: "sunscreen", label: "Sunscreen and sunglasses" },
      { id: "repellent", label: "Natural insect repellent" },
    ],
  },
  {
    id: "evening",
    title: "Evening & exploration",
    items: [
      { id: "flashlight", label: "A small flashlight or headlamp for walking between huts after dusk" },
      { id: "binoculars", label: "Binoculars for spotting Indian hornbills and emerald doves" },
      { id: "camera", label: "Your camera (leave the work laptop behind!)" },
    ],
  },
  {
    id: "kids",
    title: "For families with kids",
    items: [
      { id: "socks", label: "Extra pairs of socks" },
      { id: "play-clothes", label: "Quick-dry play clothes" },
      { id: "medications", label: "Basic personal medications" },
      { id: "wet-pouch", label: "A waterproof pouch for wet swimwear" },
    ],
  },
] as const;
