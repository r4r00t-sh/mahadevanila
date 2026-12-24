import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { ConsentBanner } from "@/components/analytics/consent-banner";
import { GoogleAnalytics } from "@/components/analytics/ga";
import { ImageSlotsProvider } from "@/components/images/image-provider";
import { siteConfig } from "@/config/site";
import { resolveImageSlots } from "@/lib/store/images";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "opsz"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const defaultTitle = `${siteConfig.brand.name} — ${siteConfig.brand.tagline} in the Western Ghats`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: defaultTitle,
    template: `%s — ${siteConfig.brand.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.brand.name,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.brand.legalEntity }],
  creator: siteConfig.brand.legalEntity,
  publisher: siteConfig.brand.legalEntity,
  category: "travel",
  formatDetection: { telephone: false, email: false, address: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.brand.name,
    title: defaultTitle,
    description: siteConfig.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0f2a1e",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const slots = await resolveImageSlots();
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${manrope.variable} antialiased`}>
      <body className="min-h-dvh">
        <ImageSlotsProvider value={slots}>{children}</ImageSlotsProvider>
        <GoogleAnalytics />
        <ConsentBanner />
      </body>
    </html>
  );
}
