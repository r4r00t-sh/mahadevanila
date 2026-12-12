"use client";
import { DemoAction } from "@/components/demo/demo-action";
export default function NewRoomPage() {
  return (
    <div className="max-w-xl">
      <h1 className="font-display text-3xl text-forest-900">New room type</h1>
      <div className="mt-8 grid gap-4">
        {['Name','Tagline','Base price (₹)'].map((l) => (
          <label key={l} className="grid gap-1 text-sm">
            <span>{l}</span>
            <input className="rounded-xl border border-forest-900/15 px-3 py-2" />
          </label>
        ))}
        <DemoAction label="Create" success="Room created (demo)" />
      </div>
    </div>
  );
}
