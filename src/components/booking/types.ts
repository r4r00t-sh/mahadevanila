import type { AddOnPricingType, MealPlan } from "@/mock";
import type { AvailableRoom } from "@/lib/booking/availability-types";

export type FlowSearch = { checkIn: string; checkOut: string; adults: number; children: number };

export type FlowRoom = AvailableRoom;

export type FlowAddOn = {
  id: string;
  slug: string;
  name: string;
  description: string;
  pricePaise: number;
  pricingType: AddOnPricingType;
  category: string;
  isIncluded: boolean;
  isPlaceholder: boolean;
};

export type FlowSettings = {
  depositPercent: number;
  holdMinutes: number;
  gstRatePercent: number;
  checkInTime: string;
  checkOutTime: string;
  contactWhatsapp: string;
};

export type ExtrasSelection = {
  mealPlan: MealPlan;
  /** addOnId → quantity */
  addOns: Record<string, number>;
};
