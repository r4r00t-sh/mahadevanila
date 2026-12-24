import Link from "next/link";
import { BookingStatusActions } from "@/components/admin/booking-status-actions";
import { GuestContactLinks } from "@/components/admin/guest-contact-links";
import { adminPath } from "@/config/admin-path";
import { listBookings } from "@/lib/store/bookings";
import { formatINR } from "@/lib/utils";

export default async function Page() {
  const rows = (await listBookings()).filter((b) => b.status === "REQUESTED" || b.status === "HOLD");
  return (
    <div>
      <h1 className="font-display text-3xl text-forest-900">Requests</h1>
      <p className="mt-2 text-sm text-forest-900/60">
        Guests send their stay and contact details here. Call, WhatsApp or email them, then confirm the stay and
        arrange payment.
      </p>
      {rows.length === 0 ? (
        <p className="mt-8 text-sm text-forest-900/55">No open requests.</p>
      ) : (
        <ul className="mt-8 space-y-3">
          {rows.map((b) => (
            <li
              key={b.id}
              className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-forest-900/10 px-4 py-3"
            >
              <div>
                <p className="font-medium">
                  {b.reference} · Please contact guest
                </p>
                <p className="text-sm text-forest-900/65">
                  {b.guest.name} · {b.guest.phone} · {b.guest.email}
                </p>
                <p className="mt-1 text-sm text-forest-900/65">
                  {b.roomName} · {b.checkIn} → {b.checkOut} · {formatINR(b.totalPaise)}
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
                    Detail
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
