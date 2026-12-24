import Link from "next/link";
import { BookingStatusBadge, PaymentStatusBadge } from "@/components/admin/ui";
import { adminPath } from "@/config/admin-path";
import { listBookings } from "@/lib/store/bookings";
import { formatINR } from "@/lib/utils";

export default async function Page() {
  const rows = await listBookings();
  return (
    <div>
      <h1 className="font-display text-3xl text-forest-900">Bookings</h1>
      <p className="mt-2 text-sm text-forest-900/60">
        Stay requests from the website, with the guest phone number so you can follow up.
      </p>
      {rows.length === 0 ? (
        <p className="mt-8 text-sm text-forest-900/55">No bookings yet.</p>
      ) : (
        <ul className="mt-8 space-y-3">
          {rows.map((b) => (
            <li
              key={b.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-forest-900/10 px-4 py-3"
            >
              <div>
                <p className="flex flex-wrap items-center gap-2 font-medium">
                  {b.reference}
                  <BookingStatusBadge status={b.status} />
                  <PaymentStatusBadge status={b.paymentStatus} />
                </p>
                <p className="text-sm text-forest-900/65">
                  {b.guest.name} · {b.guest.phone} · {b.roomName} · {formatINR(b.totalPaise)}
                </p>
              </div>
              <Link href={adminPath(`/bookings/${b.id}`)} className="text-sm underline">
                Detail
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
