"use client";
import { formatINR } from "@/lib/utils";
import { mockSeasonalRates } from "@/mock";
import { DemoAction } from "@/components/demo/demo-action";

export default function Page() {
  return (
    <div>
      <h1 className="font-display text-3xl text-forest-900">Seasonal rates</h1>
      <ul className="mt-8 space-y-3">
        {mockSeasonalRates.map((r) => (
          <li key={r.id} className="rounded-2xl border border-forest-900/10 px-4 py-3">
            <p className="font-medium">{r.name}</p>
            <p className="text-sm text-forest-900/65">{r.startDate} → {r.endDate} · {formatINR(r.pricePaise)}</p>
          </li>
        ))}
      </ul>
      <div className="mt-6"><DemoAction label="Add rate" success="Rate saved (demo)" /></div>
    </div>
  );
}
