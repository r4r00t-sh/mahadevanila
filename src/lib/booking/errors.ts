export type BookingErrorCode =
  | "NOT_FOUND"
  | "SOLD_OUT"
  | "CAPACITY"
  | "MIN_STAY"
  | "MAX_STAY"
  | "BLACKOUT"
  | "INVALID_ADDON"
  | "INVALID_PROMO"
  | "BOOKING_DISABLED"
  | "HOLD_EXPIRED"
  | "PAYMENTS_UNAVAILABLE"
  | "INVALID_STATE";

const STATUS: Record<BookingErrorCode, number> = {
  NOT_FOUND: 404,
  SOLD_OUT: 409,
  CAPACITY: 422,
  MIN_STAY: 422,
  MAX_STAY: 422,
  BLACKOUT: 409,
  INVALID_ADDON: 422,
  INVALID_PROMO: 422,
  BOOKING_DISABLED: 503,
  HOLD_EXPIRED: 410,
  PAYMENTS_UNAVAILABLE: 503,
  INVALID_STATE: 409,
};

export class BookingError extends Error {
  readonly code: BookingErrorCode;
  readonly status: number;

  constructor(code: BookingErrorCode, message: string) {
    super(message);
    this.name = "BookingError";
    this.code = code;
    this.status = STATUS[code];
  }
}

export function isBookingError(error: unknown): error is BookingError {
  return error instanceof BookingError;
}
