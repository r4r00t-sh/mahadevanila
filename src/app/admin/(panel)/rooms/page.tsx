"use client";
import Link from "next/link";
import { adminPath } from "@/config/admin-path";
import { formatINR } from "@/lib/utils";
import { mockRooms } from "@/mock";

export default function Page() {
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-display text-3xl text-forest-900">Rooms & units</h1>
        <Link href={adminPath("/rooms/new")} className="text-sm underline">New room</Link>
      </div>
      <ul className="mt-8 space-y-3">
        {mockRooms.map((r) => (
          <li key={r.id} className="flex justify-between gap-3 rounded-2xl border border-forest-900/10 px-4 py-3">
            <div>
              <p className="font-medium">{r.name}</p>
              <p className="text-sm text-forest-900/65">{r.totalUnits} units · from {formatINR(r.basePricePaise)}</p>
            </div>
            <Link href={adminPath(`/rooms/${r.id}`)} className="text-sm underline">Edit</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
