import type { Metadata } from "next";
import { Suspense } from "react";
import { ConfirmationClient } from "./confirmation-client";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Request received",
  robots: { index: false, follow: false },
};

export default function ConfirmationPage() {
  return (
    <>
      <PageHero size="compact" title="Request received" intro="Keep this reference. We will contact you to confirm the stay." />
      <Section className="pt-10 md:pt-14">
        <Suspense fallback={<div className="h-40 animate-pulse rounded-3xl bg-forest-900/5" />}>
          <ConfirmationClient />
        </Suspense>
      </Section>
    </>
  );
}
