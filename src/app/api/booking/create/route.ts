import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { clientIpFromHeaders, hitRateLimit } from "@/lib/admin/rate-limit";
import { isSameOriginRequest } from "@/lib/admin/csrf";
import { searchAvailability } from "@/lib/booking/availability";
import { calculatePricing } from "@/lib/pricing";
import { saveBooking } from "@/lib/store/bookings";
import { guestDetailsSchema, mealPlanSchema, searchSchema } from "@/lib/validations/booking";
import { mockRooms } from "@/mock";

const createSchema = searchSchema.and(
  z.object({
    roomTypeId: z.string().min(1).max(40),
    mealPlan: mealPlanSchema.default("ROOM_ONLY"),
    addOns: z.record(z.string(), z.coerce.number().int().min(0).max(20)).default({}),
    promoCode: z.string().trim().max(32).optional(),
    guest: guestDetailsSchema.pick({
      name: true,
      email: true,
      phone: true,
      vehicleType: true,
      arrivalTime: true,
      childrenAges: true,
      specialRequests: true,
    }),
  }),
);

function reference() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = randomBytes(6);
  let out = "";
  for (const b of bytes) out += alphabet[b % alphabet.length];
  return `MDN-2026-${out}`;
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 403 });
  }
  if (hitRateLimit(`booking:${clientIpFromHeaders(request.headers)}`, 8, 15 * 60 * 1000)) {
    return NextResponse.json({ error: "Please wait a few minutes before sending another request." }, { status: 429 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid booking payload." }, { status: 400 });
  }

  const parsed = createSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Check the stay details and try again." }, { status: 400 });
  }

  const data = parsed.data;
  if (data.children > 0 && data.guest.childrenAges.length !== data.children) {
    return NextResponse.json({ error: "Add an age for each child." }, { status: 400 });
  }
  const room = mockRooms.find((r) => r.id === data.roomTypeId);
  if (!room) return NextResponse.json({ error: "Choose a hut." }, { status: 400 });
  const availability = await searchAvailability(data);
  const slot = availability.find((r) => r.roomTypeId === data.roomTypeId);
  if (!slot || slot.soldOut || slot.overCapacity || slot.belowMinStay) {
    return NextResponse.json({ error: "That hut is not available for these dates." }, { status: 409 });
  }

  const pricing = calculatePricing({
    roomTypeId: data.roomTypeId,
    checkIn: data.checkIn,
    checkOut: data.checkOut,
    adults: data.adults,
    children: data.children,
    mealPlan: data.mealPlan,
    addOnQuantities: data.addOns,
    promoCode: data.promoCode,
  });
  if (pricing.promoError && data.promoCode) {
    return NextResponse.json({ error: pricing.promoError }, { status: 400 });
  }
  if (pricing.nights < 1 || pricing.totalPaise <= 0) {
    return NextResponse.json({ error: "Those dates cannot be booked." }, { status: 400 });
  }

  const ref = reference();
  const booking = await saveBooking({
    id: `bk-${ref}`,
    reference: ref,
    status: "REQUESTED",
    paymentStatus: "UNPAID",
    checkIn: data.checkIn,
    checkOut: data.checkOut,
    adults: data.adults,
    children: data.children,
    guest: {
      name: data.guest.name,
      email: data.guest.email,
      phone: data.guest.phone,
    },
    roomName: room.name,
    roomTypeId: room.id,
    mealPlan: data.mealPlan,
    addOns: data.addOns,
    vehicleType: data.guest.vehicleType,
    arrivalTime: data.guest.arrivalTime || undefined,
    childrenAges: data.guest.childrenAges,
    specialRequests: data.guest.specialRequests || undefined,
    subtotalPaise: pricing.subtotalPaise,
    taxPaise: pricing.taxPaise,
    discountPaise: pricing.discountPaise,
    totalPaise: pricing.totalPaise,
    amountPaidPaise: 0,
    depositPaise: pricing.depositPaise,
    createdAt: new Date().toISOString(),
    notes: "Guest asked us to contact them about this stay",
  });

  return NextResponse.json({
    reference: booking.reference,
    status: booking.status,
    checkIn: booking.checkIn,
    checkOut: booking.checkOut,
    roomName: booking.roomName,
    adults: booking.adults,
    children: booking.children,
    totalPaise: booking.totalPaise,
    guestFirstName: booking.guest.name.split(" ")[0],
  });
}
