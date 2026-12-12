"use client";

import { DemoAction } from "@/components/demo/demo-action";
import { mockRooms } from "@/mock";
import { formatINR } from "@/lib/utils";

export default function RoomEditClient({ id }: { id: string }) {
  const room = mockRooms.find((r) => r.id === id) ?? mockRooms[0]!;
  return (
    <div className="max-w-xl">
      <h1 className="font-display text-3xl text-forest-900">Edit {room.name}</h1>
      <div className="mt-8 grid gap-4">
        {(["name", "tagline", "description"] as const).map((k) => (
          <label key={k} className="grid gap-1 text-sm">
            <span className="capitalize text-forest-900/60">{k}</span>
            <input className="rounded-xl border border-forest-900/15 px-3 py-2" defaultValue={room[k]} />
          </label>
        ))}
        <p className="text-sm">Base rate {formatINR(room.basePricePaise)} / night (sample)</p>
        <DemoAction label="Save room" success="Room saved (demo)" />
      </div>
    </div>
  );
}
