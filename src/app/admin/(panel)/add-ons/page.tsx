"use client";
import { formatINR } from "@/lib/utils";
import { mockAddOns } from "@/mock";
import { DemoAction } from "@/components/demo/demo-action";

export default function Page() {
  return (
    <div>
      <h1 className="font-display text-3xl text-forest-900">Add-ons</h1>
      <ul className="mt-8 space-y-3">
        {mockAddOns.map((a) => (
          <li key={a.id} className="flex justify-between gap-3 rounded-2xl border border-forest-900/10 px-4 py-3">
            <div>
              <p className="font-medium">{a.name}</p>
              <p className="text-sm text-forest-900/65">{a.category} · {a.pricingType}</p>
            </div>
            <span>{formatINR(a.pricePaise)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6"><DemoAction label="Add add-on" success="Add-on saved (demo)" /></div>
    </div>
  );
}
