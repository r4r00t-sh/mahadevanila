import { mockRooms } from "@/mock";
import { formatINR } from "@/lib/utils";

export default function RoomEditClient({ id }: { id: string }) {
  const room = mockRooms.find((r) => r.id === id);
  if (!room) return <p>Hut not found.</p>;
  return (
    <div className="max-w-xl">
      <h1 className="font-display text-3xl text-forest-900">{room.name}</h1>
      <p className="mt-3 text-forest-900/70">{room.description}</p>
      <p className="mt-6 text-sm">
        {room.totalUnits} units · from {formatINR(room.basePricePaise)} / night
      </p>
    </div>
  );
}
