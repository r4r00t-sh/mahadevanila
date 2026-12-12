import type { Metadata } from "next";
import { Confirm, LegalPage } from "@/components/layout/legal-page";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy",
  description: "Cancellation, date change and refund terms for bookings at Maha Devanila.",
  alternates: { canonical: "/legal/cancellation" },
};

export default function CancellationPage() {
  return (
    <LegalPage
      title="Cancellation & Refund Policy"
      intro="What happens if your plans change. Please read this before you book."
    >
      <h2>1. Cancelling your booking</h2>
      <p>To cancel, email us with your booking reference. The cancellation date is the date we receive your email.</p>
      <ul>
        <li>
          Cancelled <Confirm>N</Confirm> days or more before check-in: <Confirm>refund amount</Confirm>
        </li>
        <li>
          Cancelled between <Confirm>N</Confirm> and <Confirm>M</Confirm> days before check-in:{" "}
          <Confirm>refund amount</Confirm>
        </li>
        <li>
          Cancelled less than <Confirm>M</Confirm> days before check-in, or no-show: <Confirm>refund amount</Confirm>
        </li>
      </ul>
      <p>
        <Confirm>whether deposits are refundable, and any processing fee retained</Confirm>
      </p>

      <h2>2. Changing your dates</h2>
      <p>
        <Confirm>date change policy — notice period, number of changes allowed, rate differences</Confirm>
      </p>

      <h2>3. Early departure</h2>
      <p>
        <Confirm>refund position for unused nights</Confirm>
      </p>

      <h2>4. Cancellations by us</h2>
      <p>
        If we must cancel your booking — for example because heavy rain, landslides or official orders make the 4x4
        trail unsafe — we will offer new dates or a full refund of amounts paid.{" "}
        <Confirm>confirm this commitment and scope</Confirm>
      </p>

      <h2>5. How refunds are paid</h2>
      <p>
        Approved refunds are returned to the original payment method through Razorpay within{" "}
        <Confirm>N</Confirm> business days of approval. Your bank may take additional time to credit the amount.
      </p>
    </LegalPage>
  );
}
