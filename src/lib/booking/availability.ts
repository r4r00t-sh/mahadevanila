import { mockRooms } from "@/mock";
import { calculatePricing } from "@/lib/pricing";
import { listOccupyingBookings } from "@/lib/store/bookings";
import { differenceInCalendarDays, parseISO } from "date-fns";
import type { AvailableRoom } from "./availability-types";

export type { AvailableRoom } from "./availability-types";

export type AvailabilityQuery = {
  checkIn: string;
  checkOut: string;
  adults: number;
  children?: number;
};

const OCCUPYING = new Set(["REQUESTED", "HOLD", "PENDING", "CONFIRMED", "CHECKED_IN"]);

function overlaps(checkIn: string, checkOut: string, otherIn: string, otherOut: string) {
  return checkIn < otherOut && otherIn < checkOut;
}

export async function searchAvailability(query: AvailabilityQuery): Promise<AvailableRoom[]> {
  const nights = differenceInCalendarDays(parseISO(query.checkOut), parseISO(query.checkIn));
  if (nights < 1) return [];
  const children = query.children ?? 0;
  const bookings = await listOccupyingBookings(query.checkIn, query.checkOut);

  return mockRooms.map((room) => {
    const overCapacity = query.adults > room.maxAdults || children > room.maxChildren;
    const belowMinStay = nights < room.minStayNights;
    const taken = bookings.filter(
      (b) =>
        b.roomTypeId === room.id &&
        OCCUPYING.has(b.status) &&
        overlaps(query.checkIn, query.checkOut, b.checkIn, b.checkOut),
    ).length;
    const availableUnits = Math.max(0, room.totalUnits - taken);
    const soldOut = availableUnits < 1;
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
      availableUnits,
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
