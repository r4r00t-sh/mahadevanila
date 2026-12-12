"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatStayDate } from "@/lib/booking/dates";
import { guestsLabel, MEAL_PLAN_LABELS, nightsLabel } from "@/lib/booking/labels";
import {
  PAY_CHOICE_LABELS,
  type CheckoutConfig,
  type OfflinePayChoice,
} from "@/lib/booking/offline-payment";
import { saveDemoBooking } from "@/lib/demo-store";
import { calculatePricing } from "@/lib/pricing";
import { cn, formatINR } from "@/lib/utils";
import type { GuestDetails } from "@/lib/validations/booking";
import { mockRooms } from "@/mock";
import { OfflinePaymentDetails } from "./offline-payment-details";
import type { ExtrasSelection, FlowSearch, FlowSettings } from "./types";

type ReviewStepProps = {
  search: FlowSearch;
  roomTypeId: string;
  extras: ExtrasSelection;
  guest: GuestDetails;
  settings: FlowSettings;
  checkout: CheckoutConfig;
  onBack: () => void;
  onEdit: (step: "hut" | "extras" | "guest") => void;
};

export function ReviewStep({ search, roomTypeId, extras, guest, settings, checkout, onBack, onEdit }: ReviewStepProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const forceOnline = searchParams.get("pay") === "online" || checkout.provider === "razorpay";
  const offline = !forceOnline;
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState("");
  const [payChoice, setPayChoice] = useState<OfflinePayChoice>("BANK_TRANSFER");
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
        promoCode: appliedPromo || undefined,
      }),
    [roomTypeId, search, extras, appliedPromo],
  );

  function applyPromo() {
    const next = promoInput.trim().toUpperCase();
    setAppliedPromo(next);
    const check = calculatePricing({
      roomTypeId,
      checkIn: search.checkIn,
      checkOut: search.checkOut,
      adults: search.adults,
      children: search.children,
      mealPlan: extras.mealPlan,
      addOnQuantities: extras.addOns,
      promoCode: next,
    });
    setError(check.promoError);
  }

  function confirm() {
    setWorking(true);
    setError(null);
    const reference = `MDN-2026-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    saveDemoBooking({
      id: `demo-${reference}`,
      reference,
      status: offline ? "REQUESTED" : "CONFIRMED",
      paymentStatus: offline ? "UNPAID" : "PARTIAL",
      checkIn: search.checkIn,
      checkOut: search.checkOut,
      adults: search.adults,
      children: search.children,
      guest: { name: guest.name, email: guest.email, phone: guest.phone },
      roomName: room?.name ?? "Hut",
      roomTypeId,
      mealPlan: extras.mealPlan,
      subtotalPaise: pricing.subtotalPaise,
      taxPaise: pricing.taxPaise,
      discountPaise: pricing.discountPaise,
      totalPaise: pricing.totalPaise,
      amountPaidPaise: offline ? 0 : pricing.depositPaise,
      depositPaise: pricing.depositPaise,
      createdAt: new Date().toISOString(),
      notes: offline ? `Demo offline · ${payChoice}` : "Demo online (fake Razorpay success)",
    });
    setTimeout(() => {
      router.push(`/booking/confirmation/?ref=${encodeURIComponent(reference)}`);
    }, 400);
  }

  return (
    <div className="site-grid gap-y-10">
      <div className="col-span-12 lg:col-span-7">
        <div className="rounded-[2rem] border border-forest-900/10 bg-white p-6 md:p-8">
          <h3 className="font-display text-2xl text-forest-900">Review your stay</h3>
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
              </dd>
            </div>
          </dl>

          <div className="mt-8 border-t border-forest-900/10 pt-6">
            <Label htmlFor="promo">Promo code</Label>
            <div className="mt-2 flex gap-2">
              <Input
                id="promo"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="DEMO10"
                className="uppercase"
              />
              <Button type="button" variant="outline" onClick={applyPromo}>
                Apply
              </Button>
            </div>
            <p className="mt-2 text-xs text-forest-900/55">Try sample code DEMO10 for 10% off.</p>
          </div>

          {offline ? (
            <div className="mt-8 space-y-3">
              <p className="text-sm font-medium text-forest-900">How would you like to pay? (sample)</p>
              {(checkout.provider === "offline" ? checkout.payChoices : (["BANK_TRANSFER", "PAY_AT_PROPERTY"] as const)).map(
                (choice) => (
                  <label
                    key={choice}
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3",
                      payChoice === choice ? "border-forest-800 bg-sage-100" : "border-forest-900/10",
                    )}
                  >
                    <input
                      type="radio"
                      name="payChoice"
                      checked={payChoice === choice}
                      onChange={() => setPayChoice(choice)}
                    />
                    <span>{PAY_CHOICE_LABELS[choice]}</span>
                  </label>
                ),
              )}
              {payChoice === "BANK_TRANSFER" && checkout.provider === "offline" && (
                <div className="mt-4">
                  <OfflinePaymentDetails
                    bookingMode={checkout.bookingMode}
                    payChoice={payChoice}
                    amountPaise={pricing.depositPaise}
                    isDeposit
                    bank={checkout.bank}
                    holdHoursOffline={checkout.holdHoursOffline}
                    advanceDueHours={checkout.advanceDueHours}
                  />
                </div>
              )}
              <p className="text-xs text-forest-900/55">
                Offline / request mode sample. Add <code className="rounded bg-sage-100 px-1">?pay=online</code> to
                preview the Razorpay-style screen.
              </p>
            </div>
          ) : (
            <div className="mt-8 rounded-[1.5rem] border border-dashed border-clay-500/40 bg-clay-500/5 p-5">
              <h4 className="font-display text-xl text-forest-900">Pay online with Razorpay</h4>
              <p className="mt-2 text-sm text-forest-900/70">
                Visual sample only — no payment is taken. Deposit due: {formatINR(pricing.depositPaise)}.
              </p>
              <div className="mt-4 rounded-xl bg-white p-4 text-sm text-forest-900/70">
                <p className="font-medium text-forest-900">Razorpay Checkout (mock)</p>
                <p className="mt-1">Order · sample_preview · INR</p>
              </div>
            </div>
          )}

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
              {working ? "Saving…" : offline ? "Submit request" : "Fake pay & confirm"}
            </Button>
          </div>
        </div>
      </div>

      <aside className="col-span-12 lg:col-span-5">
        <div className="rounded-[2rem] bg-sage-100 p-6 md:p-8">
          <h3 className="font-display text-2xl text-forest-900">Price breakdown</h3>
          <p className="mt-1 text-xs text-forest-900/55">Sample rates for design preview</p>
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
          <p className="mt-2 text-sm text-forest-900/65">
            Advance ({settings.depositPercent}%): {formatINR(pricing.depositPaise)}
          </p>
        </div>
      </aside>
    </div>
  );
}
