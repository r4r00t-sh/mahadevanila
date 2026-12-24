import type { Metadata } from "next";
import { ManageBookingClient } from "./manage-client";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Manage booking",
  robots: { index: false, follow: false },
};

export default function ManageBookingPage() {
  return (
    <>
      <PageHero size="compact" title="Manage your booking" intro="Enter the reference and email from your booking request." />
      <Section className="pt-10 md:pt-14">
        <ManageBookingClient />
      </Section>
    </>
  );
}
