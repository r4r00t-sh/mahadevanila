import { notFound } from "next/navigation";
import BookingDetailClient from "./booking-detail-client";
import { findBookingById } from "@/lib/store/bookings";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const booking = await findBookingById(id);
  if (!booking) notFound();
  return <BookingDetailClient booking={booking} />;
}
