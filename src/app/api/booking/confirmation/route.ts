import { NextResponse } from "next/server";
import { findBookingByReference } from "@/lib/store/bookings";

export async function GET(request: Request) {
  const ref = new URL(request.url).searchParams.get("ref")?.trim() ?? "";
  if (!/^MDN-\d{4}-[A-Z0-9]{6}$/.test(ref.toUpperCase())) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const booking = await findBookingByReference(ref);
  if (!booking) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({
    reference: booking.reference,
    status: booking.status,
    checkIn: booking.checkIn,
    checkOut: booking.checkOut,
    roomName: booking.roomName,
    adults: booking.adults,
    children: booking.children,
    totalPaise: booking.totalPaise,
    guestFirstName: booking.guest.name.split(" ")[0] ?? "Guest",
  });
}
