import Link from "next/link";
import { BookingStatusActions } from "@/components/admin/booking-status-actions";
import { GuestContactLinks } from "@/components/admin/guest-contact-links";
import { adminPath } from "@/config/admin-path";
import { listBookings } from "@/lib/store/bookings";
import { formatINR } from "@/lib/utils";

export default async function AdminDashboardPage() {
  const bookings = await listBookings();
  const pending = bookings.filter((b) => b.status === "REQUESTED" || b.status === "HOLD");
  const confirmed = bookings.filter((b) => b.status === "CONFIRMED" || b.status === "CHECKED_IN");
  const revenue = bookings
    .filter((b) => b.paymentStatus === "PAID" || b.paymentStatus === "PARTIAL")
    .reduce((sum, b) => sum + b.amountPaidPaise, 0);
  const cards = [
    { label: "Incoming requests", value: String(pending.length) },
    { label: "Confirmed stays", value: String(confirmed.length) },
    { label: "All bookings", value: String(bookings.length) },
    { label: "Recorded payments", value: formatINR(revenue) },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl text-forest-900">Dashboard</h1>
      <p className="mt-2 text-sm text-forest-900/60">
        New stay requests land here. Contact the guest, then confirm the booking and record payment later.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-2xl border border-forest-900/10 bg-white p-5">
            <p className="text-xs tracking-wide text-forest-900/50 uppercase">{c.label}</p>
            <p className="mt-2 font-display text-2xl text-forest-900">{c.value}</p>
          </div>
        ))}
      </div>
      <section className="mt-10">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-xl">Pending requests</h2>
          <Link href={adminPath("/requests")} className="text-sm underline">
            View all
          </Link>
        </div>
        {pending.length === 0 ? (
          <p className="mt-4 text-sm text-forest-900/55">No pending requests yet.</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {pending.map((b) => (
              <li
                key={b.id}
                className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-forest-900/10 bg-sage-100/60 px-4 py-3"
              >
                <div>
                  <p className="font-medium">{b.reference}</p>
                  <p className="text-sm text-forest-900/65">
                    {b.guest.name} · {b.guest.phone}
                  </p>
                  <p className="text-sm text-forest-900/65">
                    {b.checkIn} → {b.checkOut} · {b.roomName}
                  </p>
                </div>
                <div className="flex flex-col items-start gap-2 sm:items-end">
                  <GuestContactLinks
                    name={b.guest.name}
                    email={b.guest.email}
                    phone={b.guest.phone}
                    reference={b.reference}
                    compact
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <BookingStatusActions id={b.id} compact />
                    <Link href={adminPath(`/bookings/${b.id}`)} className="text-sm underline">
                      Open
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
