import { findDemoBooking } from "@/lib/demo-store";
import { mockBookings } from "@/mock";

export type PublicBooking = (typeof mockBookings)[number] & {
  paymentRoute: "offline" | "razorpay";
  advanceDuePaise: number;
  balancePaise: number;
  payChoice?: "PAY_AT_PROPERTY" | "BANK_TRANSFER";
  holdExpiresAt?: string | null;
  advanceDueAt?: string | null;
  declineReason?: string | null;
};

export async function findPublicBooking(reference: string): Promise<PublicBooking | null> {
  const b = findDemoBooking(reference) ?? mockBookings[0];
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
