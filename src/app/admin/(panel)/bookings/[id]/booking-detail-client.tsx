"use client";

import { BookingStatusActions } from "@/components/admin/booking-status-actions";
import { GuestContactLinks } from "@/components/admin/guest-contact-links";
import { BookingStatusBadge, PaymentStatusBadge } from "@/components/admin/ui";
import { MEAL_PLAN_LABELS, VEHICLE_LABELS } from "@/lib/booking/labels";
import { formatINR } from "@/lib/utils";
import { mockAddOns } from "@/mock";
import type { MockBooking } from "@/mock";

export default function BookingDetailClient({ booking }: { booking: MockBooking }) {
  const addOnLines = Object.entries(booking.addOns ?? {})
    .filter(([, quantity]) => quantity > 0)
    .map(([id, quantity]) => {
      const addOn = mockAddOns.find((item) => item.id === id);
      return `${addOn?.name ?? id}${quantity > 1 ? ` × ${quantity}` : ""}`;
    });

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-3xl text-forest-900">{booking.reference}</h1>
      <p className="mt-2 flex flex-wrap items-center gap-2 text-forest-900/65">
        <BookingStatusBadge status={booking.status} />
        <PaymentStatusBadge status={booking.paymentStatus} />
        <span>{booking.guest.name}</span>
      </p>
      {booking.status === "REQUESTED" ? (
        <p className="mt-4 rounded-2xl bg-sage-100 px-4 py-3 text-sm text-forest-900/80">
          Contact this guest on the phone or email below, confirm the hut, then arrange payment. Approve the request
          once the stay is agreed.
        </p>
      ) : null}
      <dl className="mt-8 grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-forest-900/50">Stay</dt>
          <dd>
            {booking.checkIn} → {booking.checkOut}
          </dd>
        </div>
        <div>
          <dt className="text-forest-900/50">Hut</dt>
          <dd>{booking.roomName}</dd>
        </div>
        <div>
          <dt className="text-forest-900/50">Guest</dt>
          <dd>
            {booking.guest.email}
            <span className="block text-forest-900/55">{booking.guest.phone}</span>
          </dd>
        </div>
        <div>
          <dt className="text-forest-900/50">Party</dt>
          <dd>
            {booking.adults} adult{booking.adults === 1 ? "" : "s"}
            {booking.children ? `, ${booking.children} child${booking.children === 1 ? "" : "ren"}` : ""}
            {booking.childrenAges?.length ? (
              <span className="block text-forest-900/55">Ages {booking.childrenAges.join(", ")}</span>
            ) : null}
          </dd>
        </div>
        <div>
          <dt className="text-forest-900/50">Meals</dt>
          <dd>{MEAL_PLAN_LABELS[booking.mealPlan]}</dd>
        </div>
        {addOnLines.length > 0 ? (
          <div>
            <dt className="text-forest-900/50">Extras</dt>
            <dd>{addOnLines.join(", ")}</dd>
          </div>
        ) : null}
        {booking.vehicleType ? (
          <div>
            <dt className="text-forest-900/50">Arrival</dt>
            <dd>
              {VEHICLE_LABELS[booking.vehicleType]}
              {booking.arrivalTime ? <span className="block text-forest-900/55">{booking.arrivalTime}</span> : null}
            </dd>
          </div>
        ) : null}
        {booking.specialRequests ? (
          <div className="sm:col-span-2">
            <dt className="text-forest-900/50">Guest notes</dt>
            <dd>{booking.specialRequests}</dd>
          </div>
        ) : null}
        <div>
          <dt className="text-forest-900/50">Total</dt>
          <dd>{formatINR(booking.totalPaise)}</dd>
        </div>
        <div>
          <dt className="text-forest-900/50">Paid</dt>
          <dd>{formatINR(booking.amountPaidPaise)}</dd>
        </div>
      </dl>
      <div className="mt-8 flex flex-col gap-4">
        <GuestContactLinks
          name={booking.guest.name}
          email={booking.guest.email}
          phone={booking.guest.phone}
          reference={booking.reference}
        />
        <BookingStatusActions id={booking.id} />
      </div>
    </div>
  );
}
