"use client";
import { formatINR } from "@/lib/utils";
import { mockPromos } from "@/mock";
import { DemoAction } from "@/components/demo/demo-action";

export default function Page() {
  return (
    <div>
      <h1 className="font-display text-3xl text-forest-900">Promo codes</h1>
      <ul className="mt-8 space-y-3">
        {mockPromos.map((p) => (
          <li key={p.id} className="flex justify-between gap-3 rounded-2xl border border-forest-900/10 px-4 py-3">
            <span className="font-mono font-medium">{p.code}</span>
            <span>{p.percentOff ? `${p.percentOff}% off` : formatINR(p.amountOffPaise || 0)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6"><DemoAction label="Create promo" success="Promo saved (demo)" /></div>
    </div>
  );
}
