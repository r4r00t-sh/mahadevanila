import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/section";
import { mockBookings, mockSettings } from "@/mock";
import { formatINR } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Email previews",
  robots: { index: false, follow: false },
};

const TEMPLATES = [
  { id: "request", title: "Request received", body: "We've received your booking request and are confirming the hut." },
  { id: "approved", title: "Approved + payment instructions", body: "Your stay is approved. Please transfer the advance using the sample UPI / bank details." },
  { id: "confirmation", title: "Confirmation", body: "You're booked. Keep your reference handy for arrival." },
  { id: "reminder", title: "Reminder", body: "Your stay is coming up soon — packing list and wildlife notes attached in spirit." },
  { id: "prearrival", title: "Pre-arrival", body: "See you at the 4x4 pickup point. Check-in from " + mockSettings.checkInTime + "." },
];

export default function EmailPreviewsPage() {
  const sample = mockBookings[0]!;
  return (
    <>
      <PageHero size="compact" title="Email previews" intro="Designed templates with sample data — nothing is sent from this preview." />
      <Section className="pt-10 md:pt-14">
        <div className="grid gap-6 lg:grid-cols-2">
          {TEMPLATES.map((t) => (
            <article key={t.id} className="rounded-[1.75rem] border border-forest-900/10 bg-white p-6">
              <p className="text-xs tracking-wide text-moss-500 uppercase">{t.id}</p>
              <h2 className="mt-2 font-display text-2xl text-forest-900">{t.title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-forest-900/75">{t.body}</p>
              <div className="mt-4 rounded-xl bg-sage-100 px-4 py-3 text-sm">
                <p>Ref {sample.reference}</p>
                <p>{sample.guest.name} · {sample.checkIn} → {sample.checkOut}</p>
                <p>Total {formatINR(sample.totalPaise)} (sample)</p>
              </div>
            </article>
          ))}
        </div>
        <Link href="/admin/" className="mt-10 inline-block text-sm underline">
          Back to admin
        </Link>
      </Section>
    </>
  );
}
