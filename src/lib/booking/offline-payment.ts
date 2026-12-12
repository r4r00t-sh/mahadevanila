import type { PaymentStatus } from "@/mock";
import type { Settings } from "@/lib/settings";
import { mockSettings } from "@/mock";

export type OfflinePayChoice = "PAY_AT_PROPERTY" | "BANK_TRANSFER";
export type OfflinePayOption = Settings["offlinePayOption"];
export type BookingMode = Settings["bookingMode"];

export const PAY_CHOICE_LABELS: Record<OfflinePayChoice, string> = {
  PAY_AT_PROPERTY: "Pay at the property",
  BANK_TRANSFER: "Advance by bank transfer / UPI",
};

export function allowedPayChoices(option: OfflinePayOption): OfflinePayChoice[] {
  if (option === "PAY_AT_PROPERTY") return ["PAY_AT_PROPERTY"];
  if (option === "BANK_TRANSFER") return ["BANK_TRANSFER"];
  return ["BANK_TRANSFER", "PAY_AT_PROPERTY"];
}

export function resolvePayChoice(option: OfflinePayOption, requested?: OfflinePayChoice | null): OfflinePayChoice {
  const allowed = allowedPayChoices(option);
  return requested && allowed.includes(requested) ? requested : allowed[0]!;
}

export function payChoiceFromStatus(status: PaymentStatus): OfflinePayChoice {
  return status === "UNPAID" ? "PAY_AT_PROPERTY" : "BANK_TRANSFER";
}

export function advanceOutstandingPaise(
  booking: { totalPaise: number; amountPaidPaise: number; depositPercent: number },
  pendingPayment: { amountPaise: number; isDeposit: boolean } | null,
) {
  const target = pendingPayment?.isDeposit
    ? pendingPayment.amountPaise
    : Math.ceil((booking.totalPaise * booking.depositPercent) / 100);
  const balance = booking.totalPaise - booking.amountPaidPaise;
  return Math.max(0, Math.min(balance, target - booking.amountPaidPaise));
}

export type BankDetails = {
  accountName: string;
  accountNumber: string;
  ifsc: string;
  bankName: string;
  upiId: string;
};

export function bankDetailsFrom(settings: Settings): BankDetails {
  return {
    accountName: settings.bankAccountName,
    accountNumber: settings.bankAccountNumber,
    ifsc: settings.bankIfsc,
    bankName: settings.bankName,
    upiId: settings.upiId,
  };
}

export type CheckoutConfig =
  | { provider: "razorpay"; keyId: string }
  | {
      provider: "offline";
      bookingMode: BookingMode;
      payChoices: OfflinePayChoice[];
      holdHoursOffline: number;
      advanceDueHours: number;
      bank: BankDetails;
      degraded: boolean;
    };

export function offlineCheckoutConfig(settings: Settings = mockSettings, degraded = false): CheckoutConfig {
  return {
    provider: "offline",
    bookingMode: settings.bookingMode,
    payChoices: allowedPayChoices(settings.offlinePayOption),
    holdHoursOffline: settings.holdHoursOffline,
    advanceDueHours: settings.advanceDueHours,
    bank: bankDetailsFrom(settings),
    degraded,
  };
}

export function onlineCheckoutConfig(): CheckoutConfig {
  return { provider: "razorpay", keyId: "rzp_test_sample_preview" };
}
