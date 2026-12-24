"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { BookingBar, type BookingSearch } from "@/components/booking/booking-bar";
import { BookingFlow } from "@/components/booking/booking-flow";
import type { FlowAddOn, FlowSettings } from "@/components/booking/types";
import { WaitlistForm } from "@/components/booking/waitlist-form";
import { siteConfig } from "@/config/site";
import type { AvailableRoom } from "@/lib/booking/availability-types";
import { formatStayDate, isDateOnly } from "@/lib/booking/dates";
import { guestsLabel, nightsLabel } from "@/lib/booking/labels";
import { mockAddOns, mockSettings } from "@/mock";
import { searchSchema } from "@/lib/validations/booking";
import { differenceInCalendarDays, parseISO } from "date-fns";

function parseSearch(params: URLSearchParams): Partial<BookingSearch> {
  const checkIn = params.get("checkIn") ?? undefined;
  const checkOut = params.get("checkOut") ?? undefined;
  const adults = Number(params.get("adults"));
  const children = Number(params.get("children"));
  const { maxGuestsPerSearch } = siteConfig.booking;
  return {
    checkIn: checkIn && isDateOnly(checkIn) ? checkIn : undefined,
    checkOut: checkOut && isDateOnly(checkOut) ? checkOut : undefined,
    adults: Number.isInteger(adults) && adults >= 1 && adults <= maxGuestsPerSearch ? adults : undefined,
    children: Number.isInteger(children) && children >= 0 && children <= maxGuestsPerSearch ? children : undefined,
  };
}

function BeforeYouBook() {
  return (
    <div className="rounded-[2rem] bg-sage-100 p-7">
      <h3 className="font-display text-xl text-forest-900">Before you book</h3>
      <ul className="mt-4 space-y-3 text-sm leading-relaxed text-forest-900/75">
        <li>
          The last {siteConfig.travel.offRoadKm} km is a 4x4-only trail.{" "}
          <Link href="/getting-here/" className="underline underline-offset-2">
            Getting here
          </Link>
        </li>
        <li>
          <Link href="/wildlife-safety/" className="underline underline-offset-2">
            Wildlife safety
          </Link>
        </li>
        <li>
          <Link href="/legal/cancellation/" className="underline underline-offset-2">
            Cancellation policy
          </Link>
        </li>
        <li>
          Already booked?{" "}
          <Link href="/booking/" className="underline underline-offset-2">
            Manage your booking
          </Link>
        </li>
      </ul>
    </div>
  );
}

export function BookClient() {
  const params = useSearchParams();
  const partial = parseSearch(params);
  const candidate = { adults: 2, children: 0, ...partial };
  const parsed = partial.checkIn && partial.checkOut ? searchSchema.safeParse(candidate) : null;
  const [rooms, setRooms] = useState<AvailableRoom[] | null>(null);
  const searchKey = parsed?.success
    ? `${parsed.data.checkIn}:${parsed.data.checkOut}:${parsed.data.adults}:${parsed.data.children}`
    : "";

  useEffect(() => {
    if (!parsed?.success) {
      setRooms(null);
      return;
    }
    const q = new URLSearchParams({
      checkIn: parsed.data.checkIn,
      checkOut: parsed.data.checkOut,
      adults: String(parsed.data.adults),
      children: String(parsed.data.children),
    });
    void fetch(`/api/booking/search/?${q.toString()}`)
      .then(async (res) => {
        const data = (await res.json()) as { rooms?: AvailableRoom[] };
        setRooms(data.rooms ?? []);
      })
      .catch(() => setRooms([]));
  }, [searchKey]);

  const addOns: FlowAddOn[] = useMemo(
    () =>
      mockAddOns.map((a) => ({
        id: a.id,
        slug: a.slug,
        name: a.name,
        description: a.description,
        pricePaise: a.pricePaise,
        pricingType: a.pricingType,
        category: a.category,
        isIncluded: a.isIncluded,
        isPlaceholder: a.isPlaceholder,
      })),
    [],
  );

  if (!parsed?.success) {
    return (
      <>
        <BookingBar defaultValues={partial} />
        <div className="site-grid mt-12 gap-y-10">
          <div className="col-span-12 lg:col-span-7">
            <h2 className="font-display text-3xl leading-tight text-forest-900 md:text-4xl">
              {parsed ? "Let's adjust those dates" : "Choose your dates to begin"}
            </h2>
            {parsed && !parsed.success && (
              <p role="alert" className="mt-4 text-clay-600">
                {parsed.error.issues[0]?.message}
              </p>
            )}
          </div>
          <aside className="col-span-12 lg:col-span-4 lg:col-start-9">
            <BeforeYouBook />
          </aside>
        </div>
      </>
    );
  }

  const search = parsed.data;
  const nights = differenceInCalendarDays(parseISO(search.checkOut), parseISO(search.checkIn));
  if (!rooms) {
    return (
      <>
        <BookingBar defaultValues={search} />
        <p className="mt-12 text-forest-900/70">Checking availability…</p>
      </>
    );
  }
  const settings: FlowSettings = {
    depositPercent: mockSettings.depositPercent,
    holdMinutes: mockSettings.holdMinutes,
    gstRatePercent: mockSettings.gstRatePercent,
    checkInTime: mockSettings.checkInTime,
    checkOutTime: mockSettings.checkOutTime,
    contactWhatsapp: mockSettings.contactWhatsapp,
  };
  const bookable = rooms.some((r) => !r.soldOut && !r.overCapacity && !r.belowMinStay);
  const fitting = rooms.filter((r) => !r.overCapacity);
  const soldOut = fitting.length > 0 && fitting.every((r) => r.soldOut);

  return (
    <>
      <BookingBar defaultValues={search} />
      <div className="mt-12">
        <h2 className="font-display text-3xl leading-tight text-forest-900 md:text-4xl">
          {formatStayDate(search.checkIn, "d MMM")} – {formatStayDate(search.checkOut, "d MMM yyyy")}
        </h2>
        <p className="mt-3 text-lg text-forest-900/75">
          {nightsLabel(nights)} for {guestsLabel(search.adults, search.children)}
        </p>
        {!bookable && (
          <div className="site-prose mt-6 rounded-[2rem] bg-sage-100 p-6">
            <p className="leading-relaxed text-forest-900/80">
              No hut is available for these dates and party size. Try other dates, or join the waitlist.
            </p>
            {soldOut && <WaitlistForm {...search} />}
          </div>
        )}
        <div className="mt-10">
          <BookingFlow
            key={`${search.checkIn}:${search.checkOut}:${search.adults}:${search.children}`}
            search={search}
            rooms={rooms}
            addOns={addOns}
            settings={settings}
          />
        </div>
      </div>
    </>
  );
}
