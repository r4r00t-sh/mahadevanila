"use client";
import { DemoAction } from "@/components/demo/demo-action";
import { mockSettings } from "@/mock";
import Link from "next/link";

export default function Page() {
  return (
    <div>
      <h1 className="font-display text-3xl text-forest-900">Site settings</h1>
      <div className="mt-8 grid max-w-xl gap-4">
        {Object.entries(mockSettings).map(([k, v]) => (
          <label key={k} className="grid gap-1 text-sm">
            <span className="text-forest-900/60">{k}</span>
            <input className="rounded-xl border border-forest-900/15 px-3 py-2" defaultValue={String(v)} />
          </label>
        ))}
        <DemoAction label="Save settings" success="Settings saved (demo)" />
        <div className="rounded-2xl border border-forest-900/10 bg-sage-100 p-4 text-sm">
          <p className="font-medium">Payment mode · offline (sample)</p>
          <p className="mt-1 text-forest-900/65">
            Go-live readiness is visual-only here. Preview Razorpay UI via /book/?pay=online
          </p>
        </div>
        <Link href="/demo/emails/" className="text-sm underline">Email template previews</Link>
      </div>
    </div>
  );
}
