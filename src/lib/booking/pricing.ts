/** Re-export preview pricing helpers (no Prisma). */
export {
  calculatePricing as computePreviewQuote,
} from "@/lib/pricing";

export type NightPrice = { date: string; pricePaise: number; source: "base" | "seasonal" };

export function applyTaxAndTotals({
  subtotalPaise,
  discountPaise = 0,
  gstRatePercent = 12,
}: {
  subtotalPaise: number;
  discountPaise?: number;
  gstRatePercent?: number;
}) {
  const taxable = Math.max(0, subtotalPaise - discountPaise);
  const taxPaise = Math.round((taxable * gstRatePercent) / 100);
  return { taxablePaise: taxable, taxPaise, totalPaise: taxable + taxPaise, gstRatePercent };
}

export function depositAmount(totalPaise: number, depositPercent = 50) {
  return Math.round((totalPaise * depositPercent) / 100);
}

export function promoDiscount(promo: { percentOff?: number | null; amountOffPaise?: number | null }, subtotalPaise: number) {
  if (promo.percentOff) return Math.min(subtotalPaise, Math.round((subtotalPaise * promo.percentOff) / 100));
  if (promo.amountOffPaise) return Math.min(subtotalPaise, promo.amountOffPaise);
  return 0;
}

export function promoProblem() {
  return null;
}
