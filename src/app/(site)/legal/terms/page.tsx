import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/layout/legal-page";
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
        {brand.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is a forest retreat operated by {brand.legalEntity}. You can
        reach us through the contact form on this website.
      </p>

      <h2>2. Bookings</h2>
      <p>
        Send your stay and contact details on this website. We contact you to confirm availability. A stay is
        confirmed only when you receive a booking confirmation from us.
      </p>
      <p>
        The guest making the booking must be an adult and is responsible for everyone in the party. Occupancy limits
        apply to each hut.
      </p>

      <h2>3. Rates, taxes and payment</h2>
      <p>
        Rates are quoted in Indian Rupees ({booking.currency}). Applicable taxes, including GST at{" "}
        {booking.gstRatePercent}%, are shown before you submit a request.
      </p>
      <p>
        After you send a booking request, our team contacts you to confirm the stay and arrange payment. A stay is
        confirmed only after that conversation.
      </p>

      <h2>4. Check-in and check-out</h2>
      <p>
        Check-in is from {formatClockTime(booking.checkInTime)} and check-out is by{" "}
        {formatClockTime(booking.checkOutTime)}. Every adult guest must present a valid government-issued photo ID at
        check-in. Foreign nationals must also meet applicable registration requirements.
      </p>

      <h2>5. Cancellations and changes</h2>
      <p>
        Cancellations, date changes and refunds are governed by our{" "}
        <Link href="/legal/cancellation/">Cancellation & Refund Policy</Link>.
      </p>

      <h2>6. Access, 4x4 transfers and outdoor activities</h2>
      <p>
        The final {siteConfig.travel.offRoadKm} km to the estate is an off-road trail accessible only by 4-wheel
        drive. Guests driving their own vehicles do so at their own risk. Estate transfers are arranged with our
        team and must follow the driver&apos;s instructions.
      </p>
      <p>
        Treks, stream baths, waterfall visits, the natural pool and farm activities take place in a natural
        environment and involve inherent risks. Guests take part at their own discretion and must follow the
        instructions of our naturalists and staff. Children must be supervised by a responsible adult at all times.
      </p>

      <h2>7. Wildlife and forest etiquette</h2>
      <p>
        The estate borders a wildlife corridor. By booking, you agree to follow our{" "}
        <Link href="/wildlife-safety/">Wildlife Safety & Forest Etiquette</Link> guidelines, including keeping a
        respectful distance from animals, staying on marked paths, and not leaving litter or single-use plastics.
      </p>

      <h2>8. Guest conduct</h2>
      <p>
        We may ask guests whose behaviour endangers others, wildlife or property, or seriously disturbs other guests,
        to leave. Guests are liable for damage they cause to estate property. Please keep noise low after dusk, and
        ask us before bringing pets or extra visitors.
      </p>

      <h2>9. Limitation of liability</h2>
      <p>
        We take reasonable care of guests on the estate. We are not responsible for loss or injury caused by weather,
        wildlife, road conditions, or a guest&apos;s failure to follow staff instructions, except where the law
        requires otherwise.
      </p>

      <h2>10. Force majeure</h2>
      <p>
        If weather, landslides, road closures, government orders or other events beyond our control make a stay
        unsafe or impossible, we will offer new dates or refund amounts already paid for the cancelled stay.
      </p>

      <h2>11. Governing law</h2>
      <p>These terms are governed by the laws of India. Courts in Tamil Nadu have exclusive jurisdiction.</p>
    </LegalPage>
  );
}
