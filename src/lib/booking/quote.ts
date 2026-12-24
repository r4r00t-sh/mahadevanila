import { calculatePricing, type PricingInput } from "@/lib/pricing";
import { mockRooms } from "@/mock";

export async function buildQuote(input: PricingInput) {
  const room = mockRooms.find((r) => r.id === input.roomTypeId);
  if (!room) throw new Error("Unknown hut");
  return {
    ...calculatePricing(input),
    roomType: { id: room.id, name: room.name },
    mealPlan: input.mealPlan ?? "ROOM_ONLY",
  };
}
