"use client";
import Link from "next/link";
import { DemoAction } from "@/components/demo/demo-action";
import { adminPath } from "@/config/admin-path";
import { formatINR } from "@/lib/utils";
import { mockBookings } from "@/mock";

export default function Page() {
  const rows = mockBookings.filter((b) => b.status === "REQUESTED" || b.status === "HOLD");
  return (
    <div>
      <h1 className="font-display text-3xl text-forest-900">Requests</h1>
      <p className="mt-2 text-sm text-forest-900/60">Sample data for the design preview. Buttons are UI-only.</p>
      <ul className="mt-8 space-y-3">
        {rows.map((b) => (
          <li key={b.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-forest-900/10 px-4 py-3">
            <div>
              <p className="font-medium">{b.reference} · {b.status}</p>
              <p className="text-sm text-forest-900/65">{b.guest.name} · {b.roomName} · {formatINR(b.totalPaise)}</p>
            </div>
            <div className="flex gap-2">
              <DemoAction label="Record payment" />
              <Link href={adminPath(`/bookings/${b.id}`)} className="text-sm underline self-center">Detail</Link>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-6"><DemoAction label="Export CSV" success="Export prepared (demo)" /></div>
    </div>
  );
}
