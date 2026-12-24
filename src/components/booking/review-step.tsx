"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { formatStayDate } from "@/lib/booking/dates";
import { guestsLabel, MEAL_PLAN_LABELS, nightsLabel, VEHICLE_LABELS } from "@/lib/booking/labels";
import { calculatePricing } from "@/lib/pricing";
import { formatINR } from "@/lib/utils";
import type { GuestDetails } from "@/lib/validations/booking";
import { mockRooms } from "@/mock";
import type { ExtrasSelection, FlowSearch } from "./types";

type ReviewStepProps = {
  search: FlowSearch;
  roomTypeId: string;
  extras: ExtrasSelection;
  guest: GuestDetails;
  onBack: () => void;
  onEdit: (step: "hut" | "extras" | "guest") => void;
};

export function ReviewStep({ search, roomTypeId, extras, guest, onBack, onEdit }: ReviewStepProps) {
  const router = useRouter();
  const [working, setWorking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const room = mockRooms.find((r) => r.id === roomTypeId);
  const pricing = useMemo(
    () =>
      calculatePricing({
        roomTypeId,
        checkIn: search.checkIn,
        checkOut: search.checkOut,
        adults: search.adults,
        children: search.children,
        mealPlan: extras.mealPlan,
        addOnQuantities: extras.addOns,
      }),
    [roomTypeId, search, extras],
  );

  async function confirm() {
    setWorking(true);
    setError(null);
    try {
      const res = await fetch("/api/booking/create/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          checkIn: search.checkIn,
          checkOut: search.checkOut,
          adults: search.adults,
          children: search.children,
          roomTypeId,
          mealPlan: extras.mealPlan,
          addOns: extras.addOns,
          guest: {
            name: guest.name,
            email: guest.email,
            phone: guest.phone,
            vehicleType: guest.vehicleType,
            arrivalTime: guest.arrivalTime,
            childrenAges: guest.childrenAges,
            specialRequests: guest.specialRequests,
          },
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { reference?: string; error?: string };
      if (!res.ok || !data.reference) {
        setError(data.error ?? "Could not send the booking request.");
        setWorking(false);
        return;
      }
      router.push(`/booking/confirmation/?ref=${encodeURIComponent(data.reference)}`);
    } catch {
      setError("Could not send the booking request.");
      setWorking(false);
    }
  }

  return (
    <div className="site-grid gap-y-10">
      <div className="col-span-12 lg:col-span-7">
        <div className="rounded-[2rem] border border-forest-900/10 bg-white p-6 md:p-8">
          <h3 className="font-display text-2xl text-forest-900">Review your stay</h3>
          <p className="mt-3 leading-relaxed text-forest-900/75">
            Send this request and we will contact you on the phone or email below to confirm the hut and arrange the
            rest of the stay, including payment.
          </p>
          <dl className="mt-6 grid gap-4 text-sm text-forest-900/80">
            <div className="flex justify-between gap-4">
              <dt>Dates</dt>
              <dd className="text-right">
                {formatStayDate(search.checkIn, "d MMM")} – {formatStayDate(search.checkOut, "d MMM yyyy")}
                <span className="block text-forest-900/55">{nightsLabel(pricing.nights)}</span>
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Guests</dt>
              <dd>{guestsLabel(search.adults, search.children)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>
                Hut{" "}
                <button type="button" className="text-xs underline" onClick={() => onEdit("hut")}>
                  edit
                </button>
              </dt>
              <dd>{room?.name}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>
                Meals{" "}
                <button type="button" className="text-xs underline" onClick={() => onEdit("extras")}>
                  edit
                </button>
              </dt>
              <dd>{MEAL_PLAN_LABELS[extras.mealPlan]}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>
                Guest{" "}
                <button type="button" className="text-xs underline" onClick={() => onEdit("guest")}>
                  edit
                </button>
              </dt>
              <dd className="text-right">
                {guest.name}
                <span className="block text-forest-900/55">{guest.email}</span>
                <span className="block text-forest-900/55">{guest.phone}</span>
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Arrival</dt>
              <dd className="text-right">
                {VEHICLE_LABELS[guest.vehicleType]}
                {guest.arrivalTime ? <span className="block text-forest-900/55">{guest.arrivalTime}</span> : null}
              </dd>
            </div>
            {guest.specialRequests ? (
              <div className="flex justify-between gap-4">
                <dt>Notes</dt>
                <dd className="max-w-[28ch] text-right">{guest.specialRequests}</dd>
              </div>
            ) : null}
          </dl>

          {error && (
            <p role="alert" className="mt-4 text-sm text-clay-600">
              {error}
            </p>
          )}

          <div className="mt-10 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
            <Button variant="outline" onClick={onBack} disabled={working}>
              Back
            </Button>
            <Button size="lg" onClick={confirm} disabled={working}>
              {working ? "Sending…" : "Send booking request"}
            </Button>
          </div>
        </div>
      </div>

      <aside className="col-span-12 lg:col-span-5">
        <div className="rounded-[2rem] bg-sage-100 p-6 md:p-8">
          <h3 className="font-display text-2xl text-forest-900">Indicative price</h3>
          <p className="mt-1 text-xs text-forest-900/55">Hut, meals, extras and GST. We confirm the final amount when we contact you.</p>
          <ul className="mt-5 space-y-3 text-sm">
            {pricing.lines.map((line) => (
              <li key={`${line.kind}-${line.label}`} className="flex justify-between gap-3">
                <span>
                  {line.label}
                  {line.detail && <span className="block text-xs text-forest-900/55">{line.detail}</span>}
                </span>
                <span className="tabular-nums">{formatINR(line.totalPaise)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex justify-between border-t border-forest-900/10 pt-4 font-display text-xl">
            <span>Total</span>
            <span>{formatINR(pricing.totalPaise)}</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
