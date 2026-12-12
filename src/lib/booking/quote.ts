import { calculatePricing } from "@/lib/pricing";
import type { MealPlan } from "@/mock";

export type QuoteLine = {
  kind: "room" | "meal" | "addon";
  label: string;
  detail: string;
  totalPaise: number;
};

export type Quote = ReturnType<typeof calculatePricing> & {
  roomType: { id: string; name: string };
  mealPlan: MealPlan;
};

export async function buildQuote() {
  throw new Error("Server quote disabled in UI preview — use calculatePricing()");
}
