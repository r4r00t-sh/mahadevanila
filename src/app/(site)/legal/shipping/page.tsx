import type { Metadata } from "next";
import { Confirm, LegalPage } from "@/components/layout/legal-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Shipping & Delivery Policy",
  description: "Maha Devanila provides accommodation services only; no physical goods are shipped.",
  alternates: { canonical: "/legal/shipping" },
};

export default function ShippingPage() {
  const { brand } = siteConfig;
  return (
    <LegalPage
      title="Shipping & Delivery Policy"
      intro="We provide accommodation and on-site experiences. Nothing is shipped."
    >
      <h2>1. No physical goods</h2>
      <p>
        {brand.name}, operated by {brand.legalEntity}, sells accommodation and related on-site services at the
        retreat only. We do not sell or ship physical products, so shipping and delivery charges and timelines do not
        apply.
      </p>

      <h2>2. How your booking is delivered</h2>
      <p>
        After successful payment, your booking confirmation is sent to the email address you provide, usually within
        a few minutes <Confirm>delivery timeline</Confirm>. If you do not receive it, check your spam folder or
        contact us.
      </p>

      <h2>3. Where services are provided</h2>
      <p>All services are delivered in person at the retreat: {siteConfig.address.full}.</p>
    </LegalPage>
  );
}
