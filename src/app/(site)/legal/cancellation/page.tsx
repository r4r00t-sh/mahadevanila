import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";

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
      <p>
        To cancel, write to us with your booking reference. The cancellation date is the date we receive your
        message. Refunds depend on how close the cancellation is to check-in and on amounts already paid. We will
        confirm the refund, if any, in writing after we receive the request.
      </p>
      <p>
        A stay that has not yet been confirmed by us can be withdrawn without charge. After confirmation, any
        deposit already paid is reviewed against the notice you give and the costs already incurred for the stay.
      </p>

      <h2>2. Changing your dates</h2>
      <p>
        Date changes are subject to availability. Tell us as early as you can. If the new dates cost more or less
        than the original stay, we will confirm the revised amount before we update the booking.
      </p>

      <h2>3. Early departure</h2>
      <p>Unused nights after an early departure are not refunded unless we agree otherwise in writing.</p>

      <h2>4. Cancellations by us</h2>
      <p>
        If we must cancel your booking — for example because heavy rain, landslides or official orders make the 4x4
        trail unsafe — we will offer new dates or a full refund of amounts paid for the cancelled stay.
      </p>

      <h2>5. How refunds are paid</h2>
      <p>
        Approved refunds are returned by bank transfer or UPI to the account you used, or by another method we agree
        with you. Your bank may take additional time to credit the amount.
      </p>
    </LegalPage>
  );
}
