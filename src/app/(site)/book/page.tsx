import type { Metadata } from "next";
import { Suspense } from "react";
import { BookClient } from "./book-client";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Check availability",
  description: "Choose your dates and guests to check availability at Maha Devanila.",
  robots: { index: false, follow: false },
};

export default function BookPage() {
  return (
    <>
      <PageHero
        size="compact"
        title="Check availability"
        intro="Choose your dates, pick a hut, and send your details. We will contact you to confirm the stay."
      />
      <Section className="pt-10 md:pt-14">
        <Suspense fallback={<div className="h-40 animate-pulse rounded-[1.75rem] bg-forest-900/5" />}>
          <BookClient />
        </Suspense>
      </Section>
    </>
  );
}
