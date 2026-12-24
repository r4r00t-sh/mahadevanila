import { NextResponse } from "next/server";
import { clientIpFromHeaders, hitRateLimit } from "@/lib/admin/rate-limit";
import { isSameOriginRequest } from "@/lib/admin/csrf";
import { GUEST_BOOKING_STATUS_LABELS } from "@/lib/booking/labels";
import { findBookingForGuest } from "@/lib/store/bookings";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 403 });
  }
  if (hitRateLimit(`lookup:${clientIpFromHeaders(request.headers)}`, 12, 15 * 60 * 1000)) {
    return NextResponse.json({ error: "Please wait before trying again." }, { status: 429 });
  }
  let json: { reference?: string; email?: string };
  try {
    json = (await request.json()) as { reference?: string; email?: string };
  } catch {
    return NextResponse.json({ error: "Enter the reference and email from the booking." }, { status: 400 });
  }
  const booking = await findBookingForGuest(String(json.reference ?? ""), String(json.email ?? ""));
  if (!booking) {
    return NextResponse.json({ error: "No booking matches that reference and email." }, { status: 404 });
  }
  return NextResponse.json({
    reference: booking.reference,
    status: GUEST_BOOKING_STATUS_LABELS[booking.status] ?? "Request received",
    checkIn: booking.checkIn,
    checkOut: booking.checkOut,
    roomName: booking.roomName,
    totalPaise: booking.totalPaise,
  });
}
