import { mockAddOns, mockPromos, mockRooms, mockSeasonalRates, mockSettings } from "@/mock";
import type { MealPlan, MockAddOn } from "@/mock";
import { differenceInCalendarDays, parseISO } from "date-fns";

export type PricingLine = {
  kind: "room" | "meal" | "addon" | "discount" | "tax";
  label: string;
  detail?: string;
  totalPaise: number;
};

export type PricingInput = {
  roomTypeId: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  mealPlan?: MealPlan;
  addOnQuantities?: Record<string, number>;
  promoCode?: string;
};

export type PricingResult = {
  nights: number;
  lines: PricingLine[];
  roomSubtotalPaise: number;
  extrasSubtotalPaise: number;
  subtotalPaise: number;
  discountPaise: number;
  taxPaise: number;
  totalPaise: number;
  depositPaise: number;
  gstRatePercent: number;
  depositPercent: number;
  promoError: string | null;
  promoApplied: string | null;
};

function nightsBetween(checkIn: string, checkOut: string) {
  return Math.max(0, differenceInCalendarDays(parseISO(checkOut), parseISO(checkIn)));
}

function roomNightPrice(roomTypeId: string, dateIso: string): number {
  const room = mockRooms.find((r) => r.id === roomTypeId);
  if (!room) return 0;
  const rate = mockSeasonalRates.find(
    (s) => s.roomTypeId === roomTypeId && dateIso >= s.startDate && dateIso <= s.endDate,
  );
  if (!rate) return room.basePricePaise;
  const day = parseISO(dateIso).getUTCDay();
  const weekend = day === 0 || day === 6;
  return rate.pricePaise + (weekend ? rate.weekendPremium : 0);
}

function mealAddOn(plan: MealPlan): MockAddOn | null {
  if (plan === "BREAKFAST") return mockAddOns.find((a) => a.slug === "meal-breakfast") ?? null;
  if (plan === "FULL_BOARD") return mockAddOns.find((a) => a.slug === "meal-full-board") ?? null;
  return null;
}

function addOnTotal(addOn: MockAddOn, qty: number, guests: number, nights: number) {
  if (addOn.isIncluded || qty <= 0) return 0;
  switch (addOn.pricingType) {
    case "PER_PERSON_PER_NIGHT":
      return addOn.pricePaise * guests * nights * qty;
    case "PER_PERSON":
      return addOn.pricePaise * guests * qty;
    case "PER_NIGHT":
      return addOn.pricePaise * nights * qty;
    default:
      return addOn.pricePaise * qty;
  }
}

/** Quote a stay from the current hut, meal and add-on rates. */
export function calculatePricing(input: PricingInput): PricingResult {
  const nights = nightsBetween(input.checkIn, input.checkOut);
  const room = mockRooms.find((r) => r.id === input.roomTypeId);
  const guests = input.adults + input.children;
  const lines: PricingLine[] = [];
  let roomSubtotal = 0;

  if (room && nights > 0) {
    let d = parseISO(input.checkIn);
    for (let i = 0; i < nights; i++) {
      const iso = d.toISOString().slice(0, 10);
      roomSubtotal += roomNightPrice(input.roomTypeId, iso);
      d = new Date(d.getTime() + 86_400_000);
    }
    lines.push({
      kind: "room",
      label: room.name,
      detail: `${nights} night${nights === 1 ? "" : "s"}`,
      totalPaise: roomSubtotal,
    });
  }

  let extras = 0;
  const meal = mealAddOn(input.mealPlan ?? "ROOM_ONLY");
  if (meal && nights > 0) {
    const total = addOnTotal(meal, 1, guests, nights);
    extras += total;
    lines.push({
      kind: "meal",
      label: meal.name,
      detail: `${guests} guest${guests === 1 ? "" : "s"} × ${nights} night${nights === 1 ? "" : "s"}`,
      totalPaise: total,
    });
  }

  for (const [id, qty] of Object.entries(input.addOnQuantities ?? {})) {
    const addOn = mockAddOns.find((a) => a.id === id || a.slug === id);
    if (!addOn || addOn.category === "meal" || qty <= 0) continue;
    const total = addOnTotal(addOn, qty, guests, nights);
    extras += total;
    lines.push({
      kind: "addon",
      label: addOn.name,
      detail: qty > 1 ? `× ${qty}` : undefined,
      totalPaise: total,
    });
  }

  const subtotal = roomSubtotal + extras;
  let discount = 0;
  let promoError: string | null = null;
  let promoApplied: string | null = null;
  const code = input.promoCode?.trim().toUpperCase();
  if (code) {
    const promo = mockPromos.find((p) => p.code === code && p.isActive);
    if (!promo) promoError = "That promo code isn't valid.";
    else if (promo.minNights && nights < promo.minNights) {
      promoError = `Needs at least ${promo.minNights} nights.`;
    } else {
      discount = promo.percentOff
        ? Math.round((subtotal * promo.percentOff) / 100)
        : Math.min(subtotal, promo.amountOffPaise ?? 0);
      promoApplied = promo.code;
      lines.push({ kind: "discount", label: `Promo ${promo.code}`, totalPaise: -discount });
    }
  }

  const gst = mockSettings.gstRatePercent;
  const taxable = Math.max(0, subtotal - discount);
  const tax = Math.round((taxable * gst) / 100);
  const total = taxable + tax;
  const depositPercent = mockSettings.depositPercent;
  const deposit = Math.round((total * depositPercent) / 100);
  lines.push({ kind: "tax", label: `GST ${gst}%`, totalPaise: tax });

  return {
    nights,
    lines,
    roomSubtotalPaise: roomSubtotal,
    extrasSubtotalPaise: extras,
    subtotalPaise: subtotal,
    discountPaise: discount,
    taxPaise: tax,
    totalPaise: total,
    depositPaise: deposit,
    gstRatePercent: gst,
    depositPercent,
    promoError,
    promoApplied,
  };
}
