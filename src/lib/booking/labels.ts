import type { BookingStatus, MealPlan, PaymentStatus } from "@/mock";

export type VehicleType = "OWN_4WD" | "REGULAR_NEED_PICKUP";
export type ManualPayMethod = "CASH" | "UPI" | "BANK_TRANSFER" | "CARD" | "OTHER";

export const MEAL_PLAN_LABELS: Record<MealPlan, string> = {
  ROOM_ONLY: "Room only",
  BREAKFAST: "Breakfast",
  FULL_BOARD: "All meals",
};

export const VEHICLE_LABELS: Record<VehicleType, string> = {
  OWN_4WD: "Arriving in my own 4x4",
  REGULAR_NEED_PICKUP: "Regular car or cab — need the 4x4 pickup",
};

export const BOOKING_STATUS_LABELS: Record<BookingStatus | "NO_SHOW", string> = {
  PENDING: "Awaiting payment",
  REQUESTED: "Please contact guest",
  HOLD: "On hold",
  CONFIRMED: "Confirmed",
  CHECKED_IN: "Checked in",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
  DECLINED: "Declined",
  EXPIRED: "Expired",
  NO_SHOW: "No-show",
};

export const GUEST_BOOKING_STATUS_LABELS: Record<BookingStatus | "NO_SHOW", string> = {
  PENDING: "Request received",
  REQUESTED: "Request received",
  HOLD: "Request received",
  CONFIRMED: "Confirmed",
  CHECKED_IN: "Checked in",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
  DECLINED: "Declined",
  EXPIRED: "Expired",
  NO_SHOW: "No-show",
};

export const PAYMENT_STATUS_LABELS: Record<string, string> = {
  PENDING: "Pending",
  UNPAID: "Unpaid",
  PAY_AT_PROPERTY: "Pay at property",
  ADVANCE_PENDING: "Advance pending",
  PARTIALLY_PAID: "Advance paid",
  PARTIAL: "Advance paid",
  PAID: "Paid in full",
  FAILED: "Failed",
  REFUNDED: "Refunded",
  PARTIALLY_REFUNDED: "Partially refunded",
};

export const PAY_METHOD_LABELS: Record<ManualPayMethod, string> = {
  CASH: "Cash",
  UPI: "UPI",
  BANK_TRANSFER: "Bank transfer",
  CARD: "Card",
  OTHER: "Other",
};

export function guestsLabel(adults: number, children: number) {
  const a = `${adults} adult${adults === 1 ? "" : "s"}`;
  if (!children) return a;
  return `${a}, ${children} child${children === 1 ? "" : "ren"}`;
}

export function nightsLabel(nights: number) {
  return `${nights} night${nights === 1 ? "" : "s"}`;
}
