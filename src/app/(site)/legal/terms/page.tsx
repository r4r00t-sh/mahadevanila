import type { Metadata } from "next";
import Link from "next/link";
import { Confirm, LegalPage } from "@/components/layout/legal-page";
import { siteConfig } from "@/config/site";
import { formatClockTime } from "@/lib/time";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for stays and bookings at Maha Devanila.",
  alternates: { canonical: "/legal/terms" },
};

export default function TermsPage() {
  const { brand, booking } = siteConfig;
  return (
    <LegalPage
      title="Terms & Conditions"
      intro={`These terms apply to bookings and stays at ${brand.name}, operated by ${brand.legalEntity}.`}
    >
      <h2>1. About us</h2>
      <p>
        {brand.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is a forest retreat operated by {brand.legalEntity}, a
        private limited company registered in India. CIN: <Confirm>company identification number</Confirm>. GSTIN:{" "}
        <Confirm>GST registration number</Confirm>.
      </p>

      <h2>2. Bookings</h2>
      <p>
        A booking is confirmed only when you receive a booking confirmation from us by email. Unpaid booking holds
        are released automatically after {booking.holdMinutes} minutes.
      </p>
      <p>
        The guest making the booking must be at least <Confirm>minimum age, e.g. 18</Confirm> years old and is
        responsible for all guests in their party. Room occupancy limits apply to each hut.
      </p>

      <h2>3. Rates, taxes and payment</h2>
      <p>
        Rates are quoted in Indian Rupees ({booking.currency}). Applicable taxes, including GST at{" "}
        <Confirm>{booking.gstRatePercent}% — rate and applicability</Confirm>, are shown before payment.
      </p>
      <p>
        Online payments are processed securely by Razorpay. We do not store your card or bank details.{" "}
        {booking.depositPercent > 0 ? (
          <>
            A deposit of <Confirm>{booking.depositPercent}%</Confirm> of the total is payable at booking, with the
            balance due <Confirm>when — e.g. on arrival or N days before check-in</Confirm>.
          </>
        ) : (
          <>Full payment is due at the time of booking.</>
        )}
      </p>

      <h2>4. Check-in and check-out</h2>
      <p>
        Check-in is from {formatClockTime(booking.checkInTime)} and check-out is by{" "}
        {formatClockTime(booking.checkOutTime)}{" "}
        <Confirm>times</Confirm>. A valid government-issued photo ID is required for every adult guest at check-in{" "}
        <Confirm>ID requirements, incl. foreign nationals</Confirm>.
      </p>

      <h2>5. Cancellations and changes</h2>
      <p>
        Cancellations, date changes and refunds are governed by our{" "}
        <Link href="/legal/cancellation">Cancellation & Refund Policy</Link>.
      </p>

      <h2>6. Access, 4x4 transfers and outdoor activities</h2>
      <p>
        The final {siteConfig.travel.offRoadKm} km to the estate is an off-road trail accessible only by 4-wheel
        drive. Guests driving their own vehicles do so at their own risk. <Confirm>liability for estate 4x4
        transfers and guest-driven vehicles</Confirm>
      </p>
      <p>
        Treks, stream baths, waterfall visits, the natural pool and farm activities take place in a natural
        environment and involve inherent risks. Guests take part at their own discretion and must follow the
        instructions of our naturalists and staff. Children must be supervised by a responsible adult at all times.{" "}
        <Confirm>assumption of risk and waiver wording</Confirm>
      </p>

      <h2>7. Wildlife and forest etiquette</h2>
      <p>
        The estate borders a wildlife corridor. By booking, you agree to follow our{" "}
        <Link href="/wildlife-safety">Wildlife Safety & Forest Etiquette</Link> guidelines, including keeping a
        respectful distance from animals, staying on marked paths, and not leaving litter or single-use plastics.
      </p>

      <h2>8. Guest conduct</h2>
      <p>
        We may ask guests whose behaviour endangers others, wildlife or property, or seriously disturbs other guests,
        to leave without refund. Guests are liable for damage they cause to estate property.{" "}
        <Confirm>policy on alcohol, smoking, music/noise, pets and visitors</Confirm>
      </p>

      <h2>9. Limitation of liability</h2>
      <p>
        <Confirm>limitation of liability clause to be supplied by counsel</Confirm>
      </p>

      <h2>10. Force majeure</h2>
      <p>
        <Confirm>force majeure clause — weather, landslides, road closures, government orders</Confirm>
      </p>

      <h2>11. Governing law</h2>
      <p>
        These terms are governed by the laws of India. Courts at <Confirm>jurisdiction, e.g. Nagercoil / Chennai</Confirm>{" "}
        have exclusive jurisdiction.
      </p>
    </LegalPage>
  );
}
