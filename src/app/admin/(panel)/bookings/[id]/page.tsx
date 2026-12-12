import { mockBookings } from "@/mock";
import BookingDetailClient from "./booking-detail-client";

export function generateStaticParams() {
  return mockBookings.map((b) => ({ id: b.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <BookingDetailClient id={id} />;
}
