import Link from "next/link";
import { adminPath } from "@/config/admin-path";
import { formatINR } from "@/lib/utils";
import { mockRooms } from "@/mock";

export default function Page() {
  return (
    <div>
      <h1 className="font-display text-3xl text-forest-900">Rooms & units</h1>
      <ul className="mt-8 space-y-3">
        {mockRooms.map((r) => (
          <li key={r.id} className="flex justify-between gap-3 rounded-2xl border border-forest-900/10 px-4 py-3">
            <div>
              <p className="font-medium">{r.name}</p>
              <p className="text-sm text-forest-900/65">
                {r.totalUnits} units · from {formatINR(r.basePricePaise)}
              </p>
            </div>
            <Link href={adminPath(`/rooms/${r.id}`)} className="text-sm underline">
              View
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
