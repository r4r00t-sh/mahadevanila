import Link from "next/link";
import { BookingStatusBadge } from "@/components/admin/ui";
import { adminPath } from "@/config/admin-path";
import { listBookings } from "@/lib/store/bookings";

export default async function Page() {
  const rows = (await listBookings()).filter((b) => !["CANCELLED", "DECLINED", "EXPIRED"].includes(b.status));
  return (
    <div>
      <h1 className="font-display text-3xl text-forest-900">Calendar</h1>
      <p className="mt-2 text-sm text-forest-900/60">Upcoming and current stays from live bookings.</p>
      {rows.length === 0 ? (
        <p className="mt-8 text-sm text-forest-900/55">No stays on the calendar yet.</p>
      ) : (
        <ul className="mt-8 space-y-3">
          {rows
            .slice()
            .sort((a, b) => a.checkIn.localeCompare(b.checkIn))
            .map((b) => (
              <li
                key={b.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-forest-900/10 px-4 py-3"
              >
                <div>
                  <p className="flex flex-wrap items-center gap-2 font-medium">
                    {b.checkIn} → {b.checkOut}
                    <BookingStatusBadge status={b.status} />
                  </p>
                  <p className="text-sm text-forest-900/65">
                    {b.roomName} · {b.guest.name} · {b.reference}
                  </p>
                </div>
                <Link href={adminPath(`/bookings/${b.id}`)} className="text-sm underline">
                  Open
                </Link>
              </li>
            ))}
        </ul>
      )}
    </div>
  );
}
