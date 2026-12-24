import { siteConfig } from "@/config/site";
import { liveEmail, livePhone } from "@/lib/contact";

type JsonLdData = Record<string, unknown>;

/** Renders a JSON-LD script. `<` is escaped so content can never close the script tag. */
export function JsonLd({ data }: { data: JsonLdData | JsonLdData[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const absoluteUrl = (path: string) => new URL(path, siteConfig.url).toString();

/** schema.org LodgingBusiness for the home page. */
export function lodgingBusinessJsonLd(): JsonLdData {
  const { brand, address, contact, geo, booking } = siteConfig;
  const sameAs = Object.values(contact.social).filter(Boolean);
  const phone = livePhone(contact.phone);
  const email = liveEmail(contact.email);

  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "@id": absoluteUrl("/#lodging"),
    name: brand.name,
    alternateName: [...brand.alternateNames],
    description: siteConfig.description,
    url: absoluteUrl("/"),
    image: absoluteUrl("/opengraph-image"),
    ...(phone ? { telephone: phone } : {}),
    ...(email ? { email } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${address.line1}, ${address.line2}`,
      addressRegion: address.state,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: geo.estate.lat,
      longitude: geo.estate.lng,
    },
    checkinTime: booking.checkInTime,
    checkoutTime: booking.checkOutTime,
    currenciesAccepted: booking.currency,
    paymentAccepted: "UPI, Bank Transfer, Cash",
    petsAllowed: false,
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Handcrafted bamboo huts", value: true },
      { "@type": "LocationFeatureSpecification", name: "Guided forest treks", value: true },
      { "@type": "LocationFeatureSpecification", name: "Spice plantation", value: true },
      { "@type": "LocationFeatureSpecification", name: "Natural waterfalls", value: true },
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export type FaqEntry = { question: string; answer: string };

/** schema.org FAQPage. Answers must be plain text (no JSX) and match the visible page copy. */
export function faqPageJsonLd(entries: FaqEntry[]): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entries.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export type BreadcrumbEntry = { name: string; path: string };

/** schema.org BreadcrumbList. Pass crumbs in order, starting from Home. */
export function breadcrumbJsonLd(crumbs: BreadcrumbEntry[]): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}
