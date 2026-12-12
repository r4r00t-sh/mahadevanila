import { mockRooms, mockSoldOutCheckIns } from "@/mock";
import { calculatePricing } from "@/lib/pricing";
import { differenceInCalendarDays, parseISO } from "date-fns";
import type { AvailableRoom } from "./availability-types";

export type { AvailableRoom } from "./availability-types";

export type AvailabilityQuery = {
  checkIn: string;
  checkOut: string;
  adults: number;
  children?: number;
};

export function searchMockAvailability(query: AvailabilityQuery): AvailableRoom[] {
  const nights = differenceInCalendarDays(parseISO(query.checkOut), parseISO(query.checkIn));
  if (nights < 1) return [];
  const children = query.children ?? 0;
  const soldOut = mockSoldOutCheckIns.has(query.checkIn);

  return mockRooms.map((room) => {
    const overCapacity = query.adults > room.maxAdults || children > room.maxChildren;
    const belowMinStay = nights < room.minStayNights;
    const pricing = calculatePricing({
      roomTypeId: room.id,
      checkIn: query.checkIn,
      checkOut: query.checkOut,
      adults: query.adults,
      children,
    });
    return {
      roomTypeId: room.id,
      slug: room.slug,
      name: room.name,
      tagline: room.tagline,
      description: room.description,
      maxAdults: room.maxAdults,
      maxChildren: room.maxChildren,
      amenities: room.amenities,
      photos: room.photos,
      isPlaceholder: false,
      minStayNights: room.minStayNights,
      availableUnits: soldOut ? 0 : room.totalUnits,
      totalUnits: room.totalUnits,
      nights,
      pricePerNightPaise: nights ? Math.round(pricing.roomSubtotalPaise / nights) : room.basePricePaise,
      subtotalPaise: pricing.roomSubtotalPaise,
      soldOut,
      overCapacity,
      belowMinStay,
    };
  });
}
