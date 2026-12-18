/**
 * Central brand & site configuration.
 *
 * CLIENT CONFIRMATION NEEDED:
 * - Brochure uses "Chengamal" / "Chengamal Estate" in places; display brand is Maha Devanila.
 * - Contact phone, WhatsApp, email, and social links are placeholders.
 * - Map coordinates for estate and 4x4 base point are placeholders.
 * - GST rate, deposit %, check-in/out times are configurable defaults.
 */

export const siteConfig = {
  brand: {
    name: "Maha Devanila",
    tagline: "Forest retreat",
    alternateNames: ["Maha Deva Nila"] as const,
    /** Brochure also refers to "Chengamal" / "Chengamal Estate" — confirm preferred estate name before launch */
    estateName: "Maha Devanila",
    brochureEstateAliases: ["Chengamal", "Chengamal Estate"] as const,
    legalEntity: "Mahimaha Deva Nila Gurukulam Pvt. Ltd.",
    logo: "/images/brand/maha-devanila-logo.png",
    logoTransparent: "/images/brand/maha-devanila-logo-transparent.png",
  },

  description:
    "A quiet, screen-free forest sanctuary at the southern tip of the Western Ghats. Handcrafted bamboo huts, natural waterfalls, spice plantations, and guided treks.",

  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  address: {
    line1: "Mahendragiri Thidal",
    line2: "Thovalai Taluk, Kanyakumari District",
    state: "Tamil Nadu",
    country: "India",
    accessVia: "Panagudi - Rosemiarpuram",
    full: "Mahendragiri Thidal, Thovalai Taluk, Kanyakumari District, Tamil Nadu",
  },

  /** sample contact details before launch */
  contact: {
    phone: process.env.NEXT_PUBLIC_PHONE ?? "+91 98765 43210",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "919876543210",
    email: process.env.NEXT_PUBLIC_EMAIL ?? "stay@mahadevanila.example",
    social: {
      instagram: process.env.NEXT_PUBLIC_INSTAGRAM ?? "",
      facebook: process.env.NEXT_PUBLIC_FACEBOOK ?? "",
    },
  },

  /** sample coordinates for map embed */
  geo: {
    estate: {
      lat: Number(process.env.NEXT_PUBLIC_ESTATE_LAT ?? 8.35),
      lng: Number(process.env.NEXT_PUBLIC_ESTATE_LNG ?? 77.55),
      label: "Maha Devanila Forest Retreat",
    },
    basePoint: {
      lat: Number(process.env.NEXT_PUBLIC_BASE_POINT_LAT ?? 8.34),
      lng: Number(process.env.NEXT_PUBLIC_BASE_POINT_LNG ?? 77.53),
      label: "4x4 Pickup Base Point (sample location)",
    },
  },

  travel: {
    airports: [
      {
        code: "TRV",
        name: "Thiruvananthapuram International Airport",
        distance: "approx. 80–90 km / 2–2.5 hours",
      },
      {
        code: "TCR",
        name: "Tuticorin Airport",
        distance: "approx. 105 km",
        note: "Alternative domestic option",
      },
    ],
    rail: [
      { code: "NCJ", name: "Nagercoil Junction", note: "Primary railhead" },
      { code: "CAPE", name: "Kanyakumari Railway Station" },
    ],
    offRoadKm: 4,
  },

  /** Configurable booking defaults — override via SiteSetting / env */
  booking: {
    timezone: "Asia/Kolkata",
    currency: "INR",
    /** sample GST rate */
    gstRatePercent: Number(process.env.NEXT_PUBLIC_GST_RATE ?? 12),
    /** sample deposit percentage (0 = pay in full) */
    depositPercent: Number(process.env.NEXT_PUBLIC_DEPOSIT_PERCENT ?? 50),
    holdMinutes: Number(process.env.BOOKING_HOLD_MINUTES ?? 15),
    /** sample check-in / check-out */
    checkInTime: process.env.NEXT_PUBLIC_CHECK_IN ?? "14:00",
    checkOutTime: process.env.NEXT_PUBLIC_CHECK_OUT ?? "11:00",
    minStayNights: 1,
    maxStayNights: 14,
    maxGuestsPerSearch: 12,
  },

  nav: [
    { href: "/", label: "Home" },
    { href: "/stay", label: "Stay" },
    {
      label: "Discover",
      items: [
        { href: "/experiences", label: "Experiences" },
        { href: "/dining", label: "Dining" },
        { href: "/gallery", label: "Gallery" },
        { href: "/wildlife-safety", label: "Wildlife Safety" },
      ],
    },
    {
      label: "Visit",
      items: [
        { href: "/getting-here", label: "Getting Here" },
        { href: "/plan-your-visit", label: "Plan Your Visit" },
      ],
    },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
  ] as const,

  footerLinks: [
    { href: "/wildlife-safety", label: "Wildlife Safety" },
    { href: "/legal/terms", label: "Terms" },
    { href: "/legal/privacy", label: "Privacy" },
    { href: "/legal/cancellation", label: "Cancellation" },
    { href: "/legal/shipping", label: "Shipping" },
  ] as const,

  keywords: [
    "forest stay Kanyakumari",
    "bamboo hut Western Ghats",
    "eco resort near Thiruvananthapuram",
    "Mahendragiri stay",
    "spice plantation stay Tamil Nadu",
    "waterfall stay Kanyakumari",
    "Maha Devanila",
    "off-road forest retreat",
  ],

  sustainabilityLine: "Leave only footprints.",
} as const;

export type SiteConfig = typeof siteConfig;

export type NavLink = {
  href: string;
  label: string;
};

export type NavMenu = {
  label: string;
  items: readonly NavLink[];
};

export type NavEntry = NavLink | NavMenu;

export function isNavMenu(item: NavEntry): item is NavMenu {
  return "items" in item;
}

/** Every destination currently reached from the main nav, including dropdown pages. */
export function flattenNav(entries: readonly NavEntry[] = siteConfig.nav): NavLink[] {
  return entries.flatMap((entry) => (isNavMenu(entry) ? [...entry.items] : [entry]));
}
