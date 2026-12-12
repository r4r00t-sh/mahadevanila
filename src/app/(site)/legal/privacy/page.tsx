import type { Metadata } from "next";
import { Confirm, LegalPage } from "@/components/layout/legal-page";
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
        This website is operated by {brand.legalEntity} (&ldquo;we&rdquo;, &ldquo;us&rdquo;), which is responsible for
        your personal data as a Data Fiduciary under the Digital Personal Data Protection Act, 2023.{" "}
        <Confirm>confirm applicable law and status</Confirm>
      </p>

      <h2>2. What we collect</h2>
      <ul>
        <li>Contact details: name, email address and phone number.</li>
        <li>
          Booking details: dates, number of guests, children&apos;s ages, arrival time, vehicle and pickup
          preferences, and any special requests you share.
        </li>
        <li>Messages you send us through the contact form, email or WhatsApp.</li>
        <li>
          Payment records such as amounts and transaction references. Card and bank details are handled by Razorpay
          and are not stored by us.
        </li>
        <li>
          Basic technical data such as device and browser type. <Confirm>analytics tools and cookies used, if any</Confirm>
        </li>
      </ul>

      <h2>3. How we use it</h2>
      <ul>
        <li>To take, confirm and manage your booking, including 4x4 transfers.</li>
        <li>To send booking confirmations, receipts and pre-arrival information.</li>
        <li>To reply to your enquiries.</li>
        <li>To meet legal, tax and accounting obligations, including guest registration requirements.</li>
      </ul>
      <p>
        We do not sell your personal data. We do not send marketing messages without your consent.{" "}
        <Confirm>marketing practices</Confirm>
      </p>

      <h2>4. Who we share it with</h2>
      <p>
        We share data only with service providers who help us run the retreat — such as our payment processor
        (Razorpay), email delivery and hosting providers — and with authorities where the law requires it.{" "}
        <Confirm>full list of processors and any cross-border transfers</Confirm>
      </p>

      <h2>5. How long we keep it</h2>
      <p>
        <Confirm>retention periods for booking, payment and enquiry records</Confirm>
      </p>

      <h2>6. Your rights</h2>
      <p>
        You may ask to access, correct or erase your personal data, withdraw consent, or nominate another person to
        exercise your rights. Contact us using the details below.
      </p>

      <h2>7. Grievance officer</h2>
      <p>
        <Confirm>name, designation and contact details of the grievance officer</Confirm>
      </p>

      <h2>8. Changes to this policy</h2>
      <p>We will post any changes on this page and update the date above.</p>
    </LegalPage>
  );
}
