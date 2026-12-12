import Link from "next/link";
import { mockBookings, mockDashboard } from "@/mock";
import { adminPath } from "@/config/admin-path";
import { formatINR } from "@/lib/utils";
import { DemoAction } from "@/components/demo/demo-action";

export default function AdminDashboardPage() {
  const d = mockDashboard;
  const pending = mockBookings.filter((b) => b.status === "REQUESTED");
  const cards = [
    { label: "Arrivals today", value: String(d.arrivalsToday) },
    { label: "Departures today", value: String(d.departuresToday) },
    { label: "Occupancy", value: d.occupancyPercent + "%" },
    { label: "Revenue (month)", value: formatINR(d.revenueMonthPaise) },
    { label: "Pending requests", value: String(d.pendingRequests) },
    { label: "Unread messages", value: String(d.unreadMessages) },
  ];
  return (
    <div>
      <h1 className="font-display text-3xl text-forest-900">Dashboard</h1>
      <p className="mt-2 text-sm text-forest-900/60">{d.sampleNote}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
        <ul className="mt-4 space-y-3">
          {pending.map((b) => (
            <li key={b.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-forest-900/10 bg-sage-100/60 px-4 py-3">
              <div>
                <p className="font-medium">{b.reference}</p>
                <p className="text-sm text-forest-900/65">
                  {b.guest.name} · {b.checkIn} → {b.checkOut}
                </p>
              </div>
              <div className="flex gap-2">
                <DemoAction label="Approve" success="Request approved (demo)" />
                <DemoAction label="Decline" success="Request declined (demo)" />
                <Link href={adminPath(`/bookings/${b.id}`)} className="text-sm underline self-center">
                  Open
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
