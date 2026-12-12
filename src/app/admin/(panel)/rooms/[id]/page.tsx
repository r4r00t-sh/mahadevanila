import { mockRooms } from "@/mock";
import RoomEditClient from "./room-edit-client";

export function generateStaticParams() {
  return mockRooms.map((r) => ({ id: r.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <RoomEditClient id={id} />;
}
