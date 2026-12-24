import Link from "next/link";
import { BookingStatusActions } from "@/components/admin/booking-status-actions";
import { PaymentStatusBadge } from "@/components/admin/ui";
import { adminPath } from "@/config/admin-path";
import { listBookings } from "@/lib/store/bookings";
import { formatINR } from "@/lib/utils";

export default async function Page() {
  const rows = await listBookings();
  return (
    <div>
      <h1 className="font-display text-3xl text-forest-900">Payments</h1>
      <p className="mt-2 text-sm text-forest-900/60">
        Record payment after you have arranged it with the guest.
      </p>
      {rows.length === 0 ? (
        <p className="mt-8 text-sm text-forest-900/55">No payments to show yet.</p>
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
                  <PaymentStatusBadge status={b.paymentStatus} />
                </p>
                <p className="text-sm text-forest-900/65">
                  {b.guest.name} · {formatINR(b.amountPaidPaise)} of {formatINR(b.totalPaise)}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <BookingStatusActions id={b.id} compact />
                <Link href={adminPath(`/bookings/${b.id}`)} className="text-sm underline">
                  Detail
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
