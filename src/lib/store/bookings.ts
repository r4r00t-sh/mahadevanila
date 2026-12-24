import { Prisma, type Booking as BookingRow } from "@prisma/client";
import { unstable_noStore as noStore } from "next/cache";
import { prisma } from "@/lib/db";
import { fromDateOnly, toDateOnly } from "@/lib/store/dates";
import type { BookingStatus, MealPlan, MockBooking, PaymentStatus } from "@/mock";

function asAddOns(value: Prisma.JsonValue): Record<string, number> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const out: Record<string, number> = {};
  for (const [key, quantity] of Object.entries(value)) {
    if (typeof quantity === "number" && Number.isFinite(quantity)) out[key] = quantity;
  }
  return out;
}

export function toMockBooking(row: BookingRow): MockBooking {
  return {
    id: row.id,
    reference: row.reference,
    status: row.status as BookingStatus,
    paymentStatus: row.paymentStatus as PaymentStatus,
    checkIn: toDateOnly(row.checkIn),
    checkOut: toDateOnly(row.checkOut),
    adults: row.adults,
    children: row.children,
    guest: { name: row.guestName, email: row.guestEmail, phone: row.guestPhone },
    roomName: row.roomName,
    roomTypeId: row.roomTypeId,
    mealPlan: row.mealPlan as MealPlan,
    addOns: asAddOns(row.addOns),
    vehicleType: row.vehicleType ?? undefined,
    arrivalTime: row.arrivalTime ?? undefined,
    childrenAges: row.childrenAges,
    specialRequests: row.specialRequests ?? undefined,
    subtotalPaise: row.subtotalPaise,
    taxPaise: row.taxPaise,
    discountPaise: row.discountPaise,
    totalPaise: row.totalPaise,
    amountPaidPaise: row.amountPaidPaise,
    depositPaise: row.depositPaise,
    createdAt: row.createdAt.toISOString(),
    notes: row.notes ?? undefined,
  };
}

export async function listBookings(): Promise<MockBooking[]> {
  noStore();
  const rows = await prisma.booking.findMany({ orderBy: { createdAt: "desc" } });
  return rows.map(toMockBooking);
}

export async function listOccupyingBookings(checkIn: string, checkOut: string): Promise<MockBooking[]> {
  noStore();
  const rows = await prisma.booking.findMany({
    where: {
      status: { in: ["REQUESTED", "HOLD", "PENDING", "CONFIRMED", "CHECKED_IN"] },
      checkIn: { lt: fromDateOnly(checkOut) },
      checkOut: { gt: fromDateOnly(checkIn) },
    },
  });
  return rows.map(toMockBooking);
}

export async function findBookingById(id: string): Promise<MockBooking | null> {
  noStore();
  const row = await prisma.booking.findUnique({ where: { id } });
  return row ? toMockBooking(row) : null;
}

export async function findBookingByReference(reference: string): Promise<MockBooking | null> {
  noStore();
  const row = await prisma.booking.findUnique({ where: { reference: reference.trim().toUpperCase() } });
  return row ? toMockBooking(row) : null;
}

export async function findBookingForGuest(reference: string, email: string): Promise<MockBooking | null> {
  const hit = await findBookingByReference(reference);
  if (!hit) return null;
  if (hit.guest.email.toLowerCase() !== email.trim().toLowerCase()) return null;
  return hit;
}

export async function saveBooking(booking: MockBooking): Promise<MockBooking> {
  const row = await prisma.booking.create({
    data: {
      id: booking.id,
      reference: booking.reference,
      status: booking.status,
      paymentStatus: booking.paymentStatus,
      checkIn: fromDateOnly(booking.checkIn),
      checkOut: fromDateOnly(booking.checkOut),
      adults: booking.adults,
      children: booking.children,
      guestName: booking.guest.name,
      guestEmail: booking.guest.email,
      guestPhone: booking.guest.phone,
      roomName: booking.roomName,
      roomTypeId: booking.roomTypeId,
      mealPlan: booking.mealPlan,
      addOns: booking.addOns ?? {},
      vehicleType: booking.vehicleType,
      arrivalTime: booking.arrivalTime,
      childrenAges: booking.childrenAges ?? [],
      specialRequests: booking.specialRequests,
      subtotalPaise: booking.subtotalPaise,
      taxPaise: booking.taxPaise,
      discountPaise: booking.discountPaise,
      totalPaise: booking.totalPaise,
      amountPaidPaise: booking.amountPaidPaise,
      depositPaise: booking.depositPaise,
      notes: booking.notes,
    },
  });
  return toMockBooking(row);
}

export async function updateBooking(
  id: string,
  patch: Partial<Pick<MockBooking, "status" | "paymentStatus" | "amountPaidPaise" | "notes">>,
): Promise<MockBooking | null> {
  try {
    const row = await prisma.booking.update({
      where: { id },
      data: patch,
    });
    return toMockBooking(row);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") return null;
    throw error;
  }
}

export async function recordBookingPayment(id: string): Promise<MockBooking | null> {
  return prisma.$transaction(async (tx) => {
    const booking = await tx.booking.findUnique({ where: { id } });
    if (!booking) return null;
    const remaining = Math.max(0, booking.totalPaise - booking.amountPaidPaise);
    if (remaining > 0) {
      await tx.payment.create({
        data: {
          bookingId: booking.id,
          amountPaise: remaining,
          status: "CAPTURED",
          provider: "MANUAL",
          method: "OTHER",
          notes: "Recorded by the team after contacting the guest",
        },
      });
    }
    const updated = await tx.booking.update({
      where: { id },
      data: {
        paymentStatus: "PAID",
        amountPaidPaise: booking.totalPaise,
      },
    });
    return toMockBooking(updated);
  });
}
