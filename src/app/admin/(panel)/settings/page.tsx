import { siteConfig } from "@/config/site";
import { mockSettings } from "@/mock";

export default function Page() {
  const rows = [
    ["GST rate", `${mockSettings.gstRatePercent}%`],
    ["Deposit", `${mockSettings.depositPercent}%`],
    ["Check-in", mockSettings.checkInTime],
    ["Check-out", mockSettings.checkOutTime],
    ["Booking mode", mockSettings.bookingMode],
    ["Contact email", siteConfig.contact.email || "Set NEXT_PUBLIC_EMAIL"],
    ["Contact phone", siteConfig.contact.phone || "Set NEXT_PUBLIC_PHONE"],
  ];
  return (
    <div>
      <h1 className="font-display text-3xl text-forest-900">Site settings</h1>
      <p className="mt-2 text-sm text-forest-900/60">
        These values currently come from the site configuration. Update environment variables for public contact details.
      </p>
      <dl className="mt-8 grid max-w-xl gap-3">
        {rows.map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-forest-900/10 px-4 py-3">
            <dt className="text-sm text-forest-900/55">{label}</dt>
            <dd className="mt-1 font-medium">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
