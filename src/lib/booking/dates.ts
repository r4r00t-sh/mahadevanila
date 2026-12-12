import { formatInTimeZone } from "date-fns-tz";
import { siteConfig } from "@/config/site";

/**
 * Stay dates are calendar dates (no time). They are represented as UTC-midnight `Date`s so they
 * round-trip cleanly through Postgres `@db.Date` columns regardless of the server's timezone.
 */

export const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const DAY_MS = 24 * 60 * 60 * 1000;

export function isDateOnly(value: string): boolean {
  if (!ISO_DATE.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function parseDateOnly(value: string): Date {
  if (!isDateOnly(value)) throw new Error(`Invalid date-only value: ${value}`);
  return new Date(`${value}T00:00:00.000Z`);
}

export function formatDateOnly(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function addDaysUTC(date: Date, days: number): Date {
  return new Date(date.getTime() + days * DAY_MS);
}

export function nightsBetweenDates(checkIn: Date, checkOut: Date): number {
  return Math.round((checkOut.getTime() - checkIn.getTime()) / DAY_MS);
}

/** Today's calendar date at the estate (Asia/Kolkata), as `yyyy-MM-dd`. */
export function todayAtEstate(now: Date = new Date()): string {
  return formatInTimeZone(now, siteConfig.booking.timezone, "yyyy-MM-dd");
}

/** Human date for a date-only value, e.g. "Sat, 12 Dec 2026". */
export function formatStayDate(date: Date | string, pattern = "EEE, d MMM yyyy"): string {
  const d = typeof date === "string" ? parseDateOnly(date) : date;
  return formatInTimeZone(d, "UTC", pattern);
}

/** Timestamp shown in estate time, e.g. holds and payment times. */
export function formatEstateDateTime(date: Date, pattern = "d MMM yyyy, h:mm a"): string {
  return formatInTimeZone(date, siteConfig.booking.timezone, pattern);
}
