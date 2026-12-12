"use client";

import { differenceInCalendarDays, parseISO } from "date-fns";
import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import { DateRangeField } from "@/components/booking/date-range-field";
import { GuestsField } from "@/components/booking/guests-field";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export type BookingSearch = {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
};

type BookingBarProps = {
  defaultValues?: Partial<BookingSearch>;
  /** `overlay` floats over the hero; `inline` sits on a page surface */
  variant?: "overlay" | "inline";
  className?: string;
};

const { maxGuestsPerSearch, minStayNights, maxStayNights } = siteConfig.booking;

export function BookingBar({ defaultValues, variant = "inline", className }: BookingBarProps) {
  const router = useRouter();
  const id = useId();
  const [checkIn, setCheckIn] = useState(defaultValues?.checkIn ?? "");
  const [checkOut, setCheckOut] = useState(defaultValues?.checkOut ?? "");
  const [adults, setAdults] = useState(defaultValues?.adults ?? 2);
  const [children, setChildren] = useState(defaultValues?.children ?? 0);
  const [error, setError] = useState<string | null>(null);

  function validate(): string | null {
    if (!checkIn || !checkOut) return "Choose your check-in and check-out dates.";
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (parseISO(checkIn) < today) return "Check-in can't be in the past.";
    const nights = differenceInCalendarDays(parseISO(checkOut), parseISO(checkIn));
    if (nights < minStayNights) {
      return minStayNights === 1
        ? "Check-out must be after check-in."
        : `Minimum stay is ${minStayNights} nights.`;
    }
    if (nights > maxStayNights) return `Stays can be up to ${maxStayNights} nights. Contact us for longer visits.`;
    if (adults + children > maxGuestsPerSearch) {
      return `Online search covers up to ${maxGuestsPerSearch} guests. Contact us for larger groups.`;
    }
    return null;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const problem = validate();
    setError(problem);
    if (problem) return;
    const params = new URLSearchParams({
      checkIn,
      checkOut,
      adults: String(adults),
      children: String(children),
    });
    router.push(`/book?${params.toString()}`);
  }

  const overlay = variant === "overlay";
  const errorId = `${id}-error`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Check availability"
      aria-describedby={error ? errorId : undefined}
      className={cn(
        "text-forest-900",
        overlay
          ? "w-full rounded-[1.75rem] border border-forest-900/10 bg-mist-50 p-4 shadow-lift md:rounded-[2rem] md:p-6 lg:p-7"
          : "rounded-[1.75rem] border border-forest-900/10 bg-white/80 p-4 shadow-soft md:p-5",
        className,
      )}
    >
      <div
        className={cn(
          "grid gap-3",
          overlay
            ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_auto] lg:items-end lg:gap-4"
            : "grid-cols-1 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_auto] md:items-end",
        )}
      >
        <DateRangeField
          checkIn={checkIn}
          checkOut={checkOut}
          onChange={(nextIn, nextOut) => {
            setCheckIn(nextIn);
            setCheckOut(nextOut);
            setError(null);
          }}
          className="sm:col-span-2 lg:col-span-1"
        />
        <GuestsField
          adults={adults}
          childrenCount={children}
          onChange={(a, c) => {
            setAdults(a);
            setChildren(c);
            setError(null);
          }}
        />
        <Button type="submit" size="lg" className="h-13 w-full px-8 sm:col-span-2 lg:col-span-1 lg:w-auto">
          Check availability
        </Button>
      </div>
      {error && (
        <p id={errorId} role="alert" className="mt-3 px-1 text-sm text-clay-600">
          {error}
        </p>
      )}
    </form>
  );
}
