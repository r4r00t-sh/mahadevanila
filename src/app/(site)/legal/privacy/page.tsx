import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Maha Devanila collects, uses and protects your personal data.",
  alternates: { canonical: "/legal/privacy" },
};

export default function PrivacyPage() {
  const { brand } = siteConfig;
  return (
    <LegalPage
      title="Privacy Policy"
      intro={`How ${brand.legalEntity} collects, uses and protects your personal data when you use this website or stay with us.`}
    >
      <h2>1. Who we are</h2>
      <p>
        This website is operated by {brand.legalEntity} (&ldquo;we&rdquo;, &ldquo;us&rdquo;). We are responsible for
        the personal data you share with us when you enquire, request a stay, or visit the retreat.
      </p>

      <h2>2. What we collect</h2>
      <ul>
        <li>Contact details: name, email address and phone number.</li>
        <li>
          Booking details: dates, number of guests, children&apos;s ages, arrival time, vehicle and pickup
          preferences, and any special requests you share.
        </li>
        <li>Messages you send us through the contact form, email or WhatsApp.</li>
        <li>Payment records such as amounts and transaction references that we record after you pay.</li>
        <li>
          Basic technical data such as device and browser type. If you agree, we may also use analytics cookies to
          understand how the website is used.
        </li>
      </ul>

      <h2>3. How we use it</h2>
      <ul>
        <li>To take, confirm and manage your booking, including 4x4 transfers.</li>
        <li>To send booking confirmations, receipts and pre-arrival information.</li>
        <li>To reply to your enquiries.</li>
        <li>To meet legal, tax and accounting obligations, including guest registration requirements.</li>
      </ul>
      <p>We do not sell your personal data. We do not send marketing messages without your consent.</p>

      <h2>4. Who we share it with</h2>
      <p>
        We share data only with service providers who help us run the website and the retreat — such as hosting and
        email delivery — and with authorities where the law requires it.
      </p>

      <h2>5. How long we keep it</h2>
      <p>
        We keep booking, payment and enquiry records for as long as needed to manage your stay, meet accounting and
        guest-registration duties, and resolve any later questions about the booking.
      </p>

      <h2>6. Your rights</h2>
      <p>
        You may ask to access, correct or erase your personal data, or withdraw consent where processing is based on
        consent. Contact us using the details below.
      </p>

      <h2>7. Grievances</h2>
      <p>
        If you have a concern about how we handle your data, write to us using the contact details on this page. We
        will review the request and reply.
      </p>

      <h2>8. Changes to this policy</h2>
      <p>We will post any changes on this page and update the date above.</p>
    </LegalPage>
  );
}
