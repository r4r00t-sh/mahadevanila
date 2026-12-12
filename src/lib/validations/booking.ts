import { z } from "zod";
import { siteConfig } from "@/config/site";
import { isDateOnly, nightsBetweenDates, parseDateOnly, todayAtEstate } from "@/lib/booking/dates";

/** Shared by the booking UI and the /api/booking/* route handlers. */

const { maxGuestsPerSearch, maxStayNights } = siteConfig.booking;

export const dateOnlySchema = z
  .string()
  .trim()
  .refine(isDateOnly, "Use a valid date (YYYY-MM-DD).");

const guestCounts = {
  adults: z.coerce.number().int().min(1, "At least one adult is required.").max(maxGuestsPerSearch),
  children: z.coerce.number().int().min(0).max(maxGuestsPerSearch).default(0),
};

type StayShape = { checkIn: string; checkOut: string; adults: number; children: number };

function refineStay(value: StayShape, ctx: z.RefinementCtx) {
  const nights = nightsBetweenDates(parseDateOnly(value.checkIn), parseDateOnly(value.checkOut));
  if (value.checkIn < todayAtEstate()) {
    ctx.addIssue({ code: "custom", path: ["checkIn"], message: "Check-in can't be in the past." });
  }
  if (nights < 1) {
    ctx.addIssue({ code: "custom", path: ["checkOut"], message: "Check-out must be after check-in." });
  } else if (nights > maxStayNights) {
    ctx.addIssue({
      code: "custom",
      path: ["checkOut"],
      message: `Online bookings can be up to ${maxStayNights} nights. Contact us for longer stays.`,
    });
  }
  if (value.adults + value.children > maxGuestsPerSearch) {
    ctx.addIssue({
      code: "custom",
      path: ["adults"],
      message: `Online booking covers up to ${maxGuestsPerSearch} guests. Contact us for larger groups.`,
    });
  }
}

const stayShape = { checkIn: dateOnlySchema, checkOut: dateOnlySchema, ...guestCounts };

export const searchSchema = z.object(stayShape).superRefine(refineStay);
export type SearchInput = z.input<typeof searchSchema>;
export type SearchData = z.output<typeof searchSchema>;

export const mealPlanSchema = z.enum(["ROOM_ONLY", "BREAKFAST", "FULL_BOARD"]);
export const vehicleTypeSchema = z.enum(["OWN_4WD", "REGULAR_NEED_PICKUP"], {
  error: "Tell us how you're arriving.",
});

export const addOnSelectionSchema = z
  .array(
    z.object({
      addOnId: z.string().min(1).max(40),
      quantity: z.coerce.number().int().min(1).max(20).default(1),
    }),
  )
  .max(20)
  .default([]);
export type AddOnSelection = z.output<typeof addOnSelectionSchema>[number];

export const promoCodeSchema = z
  .string()
  .trim()
  .toUpperCase()
  .max(32)
  .regex(/^[A-Z0-9_-]*$/, "Promo codes use letters and numbers only.")
  .optional()
  .or(z.literal(""));

const quoteShape = {
  ...stayShape,
  roomTypeId: z.string().min(1, "Choose a hut.").max(40),
  mealPlan: mealPlanSchema.default("ROOM_ONLY"),
  vehicleType: vehicleTypeSchema.optional(),
  addOns: addOnSelectionSchema,
  promoCode: promoCodeSchema,
};

export const quoteSchema = z.object(quoteShape).superRefine(refineStay);
export type QuoteInput = z.input<typeof quoteSchema>;
export type QuoteData = z.output<typeof quoteSchema>;

const mustAccept = (message: string) => z.boolean().refine((v) => v, message);

export const guestDetailsSchema = z.object({
  name: z.string().trim().min(2, "Enter the lead guest's full name.").max(120),
  email: z.string().trim().toLowerCase().max(200).pipe(z.email("Enter a valid email address.")),
  phone: z
    .string()
    .trim()
    .min(8, "Enter a phone number we can reach you on.")
    .max(20)
    .regex(/^[+\d\s()-]+$/, "Use digits, spaces and + only."),
  vehicleType: vehicleTypeSchema,
  arrivalTime: z
    .string()
    .trim()
    .regex(/^(\d{2}:\d{2})?$/, "Use HH:mm.")
    .optional()
    .or(z.literal("")),
  childrenAges: z
    .array(z.coerce.number({ error: "Select each child's age." }).int().min(0).max(17))
    .max(maxGuestsPerSearch)
    .default([]),
  specialRequests: z.string().trim().max(1000).optional().or(z.literal("")),
  wildlifeAck: mustAccept("Please read and acknowledge the wildlife safety guidelines."),
  termsAccepted: mustAccept("Please accept the terms of stay."),
  cancellationAccepted: mustAccept("Please accept the cancellation policy."),
});
export type GuestDetailsInput = z.input<typeof guestDetailsSchema>;
export type GuestDetails = z.output<typeof guestDetailsSchema>;

export const idempotencyKeySchema = z
  .string()
  .min(16)
  .max(64)
  .regex(/^[A-Za-z0-9_-]+$/);

export const createBookingSchema = z
  .object({
    ...quoteShape,
    guest: guestDetailsSchema,
    idempotencyKey: idempotencyKeySchema,
    payInFull: z.boolean().default(false),
    /** Offline mode only; ignored when the estate allows a single option */
    offlinePayChoice: z.enum(["PAY_AT_PROPERTY", "BANK_TRANSFER"]).optional(),
    turnstileToken: z.string().max(4096).optional(),
  })
  .superRefine(refineStay)
  .superRefine((value, ctx) => {
    if (value.guest.childrenAges.length > 0 && value.guest.childrenAges.length !== value.children) {
      ctx.addIssue({
        code: "custom",
        path: ["guest", "childrenAges"],
        message: "Add an age for each child.",
      });
    }
  });
export type CreateBookingInput = z.input<typeof createBookingSchema>;
export type CreateBookingData = z.output<typeof createBookingSchema>;

export const bookingReferenceSchema = z
  .string()
  .trim()
  .toUpperCase()
  // MD-XXXXXXXX is the pre-2026 format; keep accepting it for existing bookings.
  .regex(/^(?:MDN-\d{4}-[A-Z0-9]{6}|MD-[A-Z0-9]{6,12})$/, "Booking references look like MDN-2026-XXXXXX.");

export const verifyPaymentSchema = z.object({
  reference: bookingReferenceSchema,
  razorpayOrderId: z.string().min(1).max(64),
  razorpayPaymentId: z.string().min(1).max(64),
  razorpaySignature: z.string().min(1).max(256),
});
export type VerifyPaymentInput = z.input<typeof verifyPaymentSchema>;

export const bookingLookupSchema = z.object({
  reference: bookingReferenceSchema,
  email: z.string().trim().toLowerCase().max(200).pipe(z.email("Enter the email used for the booking.")),
});
export type BookingLookupInput = z.input<typeof bookingLookupSchema>;

export const adminCancelSchema = z.object({
  reason: z.string().trim().max(500).optional(),
  notifyGuest: z.boolean().default(true),
});

export const adminRefundSchema = z.object({
  amountPaise: z.coerce.number().int().min(100, "Minimum refund is ₹1."),
  reason: z.string().trim().max(500).optional(),
});

export const manualPayMethodSchema = z.enum(["CASH", "UPI", "BANK", "OTHER"], { error: "Choose how it was paid." });

export const adminApproveSchema = z.object({
  /** Shown to the guest in the approval email */
  message: z.string().trim().max(1000).optional(),
});

export const adminDeclineSchema = z.object({
  /** Included in the guest email when `notifyGuest` is on */
  reason: z.string().trim().max(1000).optional(),
  notifyGuest: z.boolean().default(true),
});

export const adminRecordPaymentSchema = z
  .object({
    /** `advance` / `balance` compute the amount server-side; `custom` uses `amountPaise` */
    kind: z.enum(["custom", "advance", "balance"]).default("custom"),
    amountPaise: z.coerce.number().int().min(100, "Minimum payment is ₹1.").max(1_000_000_000).optional(),
    method: manualPayMethodSchema,
    reference: z.string().trim().max(120).optional(),
    note: z.string().trim().max(500).optional(),
    notifyGuest: z.boolean().default(true),
  })
  .refine((v) => v.kind !== "custom" || v.amountPaise !== undefined, {
    path: ["amountPaise"],
    message: "Enter the amount received.",
  });
export type AdminRecordPaymentInput = z.input<typeof adminRecordPaymentSchema>;

export const adminManualRefundSchema = z.object({
  amountPaise: z.coerce.number().int().min(100, "Minimum refund is ₹1."),
  method: manualPayMethodSchema,
  reference: z.string().trim().max(120).optional(),
  reason: z.string().trim().max(500).optional(),
});

export const adminNotifySchema = z.object({
  template: z.enum(["instructions", "reminder"]).default("instructions"),
});
