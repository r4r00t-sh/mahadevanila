/** Shared catalogue types. Prices are in paise. */

export type MealPlan = "ROOM_ONLY" | "BREAKFAST" | "FULL_BOARD";
export type AddOnPricingType = "PER_PERSON" | "PER_BOOKING" | "PER_NIGHT" | "PER_PERSON_PER_NIGHT";
export type BookingStatus =
  | "REQUESTED"
  | "HOLD"
  | "PENDING"
  | "CONFIRMED"
  | "CHECKED_IN"
  | "COMPLETED"
  | "CANCELLED"
  | "DECLINED"
  | "EXPIRED";
export type PaymentStatus = "UNPAID" | "PARTIAL" | "PAID" | "REFUNDED";

export type MockRoom = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  maxAdults: number;
  maxChildren: number;
  basePricePaise: number;
  amenities: string[];
  photos: string[];
  minStayNights: number;
  totalUnits: number;
  sortOrder: number;
};

export type MockAddOn = {
  id: string;
  slug: string;
  name: string;
  description: string;
  pricePaise: number;
  pricingType: AddOnPricingType;
  category: string;
  isIncluded: boolean;
  isPlaceholder: boolean;
  sortOrder: number;
};

export type MockPromo = {
  id: string;
  code: string;
  percentOff: number | null;
  amountOffPaise: number | null;
  isActive: boolean;
  minNights: number | null;
};

export type MockSeasonalRate = {
  id: string;
  roomTypeId: string;
  name: string;
  startDate: string;
  endDate: string;
  pricePaise: number;
  weekendPremium: number;
  minStayNights: number | null;
};

export type MockBooking = {
  id: string;
  reference: string;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  guest: { name: string; email: string; phone: string };
  roomName: string;
  roomTypeId: string;
  mealPlan: MealPlan;
  addOns?: Record<string, number>;
  vehicleType?: "OWN_4WD" | "REGULAR_NEED_PICKUP";
  arrivalTime?: string;
  childrenAges?: number[];
  specialRequests?: string;
  subtotalPaise: number;
  taxPaise: number;
  discountPaise: number;
  totalPaise: number;
  amountPaidPaise: number;
  depositPaise: number;
  createdAt: string;
  notes?: string;
};

export type MockMessage = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  body: string;
  createdAt: string;
  isRead: boolean;
};

export type MockSettings = {
  gstRatePercent: number;
  depositPercent: number;
  holdMinutes: number;
  holdHoursOffline: number;
  advanceDueHours: number;
  checkInTime: string;
  checkOutTime: string;
  contactWhatsapp: string;
  contactPhone: string;
  contactEmail: string;
  onlineBookingEnabled: boolean;
  bookingMode: "REQUEST" | "INSTANT";
  offlinePayOption: "PAY_AT_PROPERTY" | "BANK_TRANSFER" | "BOTH";
  bankAccountName: string;
  bankAccountNumber: string;
  bankIfsc: string;
  bankName: string;
  upiId: string;
  gstin: string;
};
