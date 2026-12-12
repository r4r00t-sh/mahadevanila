"use client";
import { DemoAction } from "@/components/demo/demo-action";
export default function Page() {
  const reviews = ["Beautiful quiet stay", "Loved the 4x4 arrival", "Food was wonderful"];
  return (
    <div>
      <h1 className="font-display text-3xl text-forest-900">Reviews</h1>
      <ul className="mt-8 space-y-3">
        {reviews.map((r, i) => (
          <li key={r} className="flex items-center justify-between gap-3 rounded-2xl border border-forest-900/10 px-4 py-3">
            <span>{r}</span>
            <DemoAction label={i ? "Approve" : "Hide"} />
          </li>
        ))}
      </ul>
    </div>
  );
}
