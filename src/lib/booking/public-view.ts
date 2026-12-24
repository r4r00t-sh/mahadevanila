import { findBookingByReference } from "@/lib/store/bookings";
import type { MockBooking } from "@/mock";

export type PublicBooking = MockBooking & {
  paymentRoute: "offline" | "razorpay";
  advanceDuePaise: number;
  balancePaise: number;
  payChoice?: "PAY_AT_PROPERTY" | "BANK_TRANSFER";
  holdExpiresAt?: string | null;
  advanceDueAt?: string | null;
  declineReason?: string | null;
};

export async function findPublicBooking(reference: string): Promise<PublicBooking | null> {
  const b = await findBookingByReference(reference);
  if (!b) return null;
  return {
    ...b,
    paymentRoute: "offline",
    advanceDuePaise: b.depositPaise,
    balancePaise: Math.max(0, b.totalPaise - b.amountPaidPaise),
    payChoice: "BANK_TRANSFER",
    holdExpiresAt: null,
    advanceDueAt: null,
    declineReason: null,
  };
}
