import { mockSettings } from "@/mock";
import { siteConfig } from "@/config/site";

export const SETTING_DEFINITIONS = {
  gstRatePercent: { label: "GST rate (%) — sample", fallback: mockSettings.gstRatePercent },
  depositPercent: { label: "Deposit / advance (%) — sample", fallback: mockSettings.depositPercent },
  holdMinutes: { label: "Online payment hold (minutes)", fallback: mockSettings.holdMinutes },
  bookingMode: { label: "Booking mode", fallback: mockSettings.bookingMode },
  bankAccountName: { label: "Bank account name — sample", fallback: mockSettings.bankAccountName },
  bankAccountNumber: { label: "Bank account number — sample", fallback: mockSettings.bankAccountNumber },
  bankIfsc: { label: "Bank IFSC — sample", fallback: mockSettings.bankIfsc },
  bankName: { label: "Bank name — sample", fallback: mockSettings.bankName },
  upiId: { label: "UPI ID — sample", fallback: mockSettings.upiId },
  gstin: { label: "GSTIN — sample", fallback: mockSettings.gstin },
} as const;

export type Settings = typeof mockSettings;

export function settingDefaults(): Settings {
  return { ...mockSettings, contactWhatsapp: siteConfig.contact.whatsapp.replace(/\D/g, "") || mockSettings.contactWhatsapp };
}

export async function getSettings(): Promise<Settings> {
  return settingDefaults();
}

export function isSettingKey(key: string): key is keyof typeof SETTING_DEFINITIONS {
  return key in SETTING_DEFINITIONS;
}
