"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { trackAddOn, trackBeginCheckout, trackSearch, trackSelectHut } from "@/lib/analytics";
import type { GuestDetails } from "@/lib/validations/booking";
import { cn } from "@/lib/utils";
import { ExtrasStep } from "./extras-step";
import { FlowSummary } from "./flow-summary";
import { GuestStep } from "./guest-step";
import { HutStep } from "./hut-step";
import { MobileFlowBar } from "./mobile-flow-bar";
import { ReviewStep } from "./review-step";
import type { CheckoutConfig } from "@/lib/booking/offline-payment";
import type { ExtrasSelection, FlowAddOn, FlowRoom, FlowSearch, FlowSettings } from "./types";

type Step = "hut" | "extras" | "guest" | "review";

function reviewLabel(checkout: CheckoutConfig) {
  if (checkout.provider === "razorpay") return "Review & pay";
  return checkout.bookingMode === "REQUEST" ? "Review & request" : "Review & confirm";
}

type BookingFlowProps = {
  search: FlowSearch;
  rooms: FlowRoom[];
  addOns: FlowAddOn[];
  settings: FlowSettings;
  checkout: CheckoutConfig;
};

export function BookingFlow({ search, rooms, addOns, settings, checkout }: BookingFlowProps) {
  const STEPS: { id: Step; label: string }[] = [
    { id: "hut", label: "Hut" },
    { id: "extras", label: "Meals & extras" },
    { id: "guest", label: "Your details" },
    { id: "review", label: reviewLabel(checkout) },
  ];
  const [step, setStep] = useState<Step>("hut");
  const [roomTypeId, setRoomTypeId] = useState<string | null>(null);
  const [extras, setExtras] = useState<ExtrasSelection>({ mealPlan: "ROOM_ONLY", addOns: {} });
  const [guest, setGuest] = useState<GuestDetails | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // The flow only mounts for a valid search (keyed on the search params), so this fires once per search.
  useEffect(() => {
    trackSearch(search);
  }, [search]);

  function handleExtrasChange(next: ExtrasSelection) {
    for (const [addOnId, quantity] of Object.entries(next.addOns)) {
      if (quantity <= (extras.addOns[addOnId] ?? 0)) continue;
      const addOn = addOns.find((a) => a.id === addOnId);
      if (addOn) trackAddOn({ addOnId, name: addOn.name, quantity, pricePaise: addOn.pricePaise });
    }
    setExtras(next);
  }

  const selectedRoom = rooms.find((r) => r.roomTypeId === roomTypeId) ?? null;
  const stepIndex = STEPS.findIndex((s) => s.id === step);
  const reachable = (target: Step) => {
    if (target === "hut") return true;
    if (target === "extras") return Boolean(roomTypeId);
    if (target === "guest") return Boolean(roomTypeId);
    return Boolean(roomTypeId && guest);
  };

  function go(next: Step) {
    setStep(next);
    requestAnimationFrame(() => {
      headingRef.current?.focus();
      headingRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  const mobileContinue =
    step === "hut"
      ? { label: "Continue", action: () => go("extras"), disabled: !roomTypeId }
      : step === "extras"
        ? { label: "Continue", action: () => go("guest"), disabled: false }
        : null;

  return (
    <div className={step !== "review" ? "pb-24 lg:pb-0" : undefined}>
      <ol
        className="flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] md:flex-wrap md:gap-2 [&::-webkit-scrollbar]:hidden"
        aria-label="Booking steps"
      >
        {STEPS.map((s, i) => {
          const current = s.id === step;
          const done = i < stepIndex;
          return (
            <li key={s.id} className="shrink-0">
              <button
                type="button"
                onClick={() => reachable(s.id) && go(s.id)}
                disabled={!reachable(s.id)}
                aria-current={current ? "step" : undefined}
                className={cn(
                  "min-h-11 rounded-full px-3.5 py-2 text-sm transition-colors disabled:cursor-not-allowed md:px-4",
                  current && "bg-forest-800 text-mist-50",
                  !current && done && "bg-sage-100 text-forest-900 hover:bg-sage-200",
                  !current && !done && "border border-forest-900/10 text-forest-900/55",
                )}
              >
                <span className="mr-1.5 opacity-60">{i + 1}</span>
                <span className="md:hidden">{s.label.split(" ")[0]}</span>
                <span className="hidden md:inline">{s.label}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <h2
        ref={headingRef}
        tabIndex={-1}
        className="mt-6 mb-6 scroll-mt-28 font-display text-2xl text-forest-900 outline-none md:mt-10 md:mb-8 md:text-4xl"
      >
        {step === "hut" && "Choose your hut"}
        {step === "extras" && "Meals & experiences"}
        {step === "guest" && "Guest & arrival details"}
        {step === "review" && reviewLabel(checkout).replace("&", "and")}
      </h2>

      {step !== "review" && (
        <div className="site-grid gap-y-10">
          <div className="col-span-12 lg:col-span-7">
            {step === "hut" && (
              <>
                <HutStep
                  rooms={rooms}
                  selectedId={roomTypeId}
                  onSelect={(id) => {
                    const room = rooms.find((r) => r.roomTypeId === id);
                    if (room)
                      trackSelectHut({ roomTypeId: id, name: room.name, pricePerNightPaise: room.pricePerNightPaise });
                    setRoomTypeId(id);
                    go("extras");
                  }}
                />
                {roomTypeId && (
                  <div className="mt-8 hidden justify-end lg:flex">
                    <Button size="lg" onClick={() => go("extras")}>
                      Continue
                    </Button>
                  </div>
                )}
              </>
            )}

            {step === "extras" && (
              <>
                <ExtrasStep
                  addOns={addOns}
                  guests={search.adults + search.children}
                  value={extras}
                  onChange={handleExtrasChange}
                />
                <div className="mt-10 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                  <Button variant="outline" onClick={() => go("hut")}>
                    Back
                  </Button>
                  <Button size="lg" className="hidden lg:inline-flex" onClick={() => go("guest")}>
                    Continue
                  </Button>
                </div>
              </>
            )}

            {step === "guest" && (
              <GuestStep
                childrenCount={search.children}
                defaultValues={guest ?? undefined}
                onBack={() => go("extras")}
                onComplete={(details) => {
                  setGuest(details);
                  const room = rooms.find((r) => r.roomTypeId === roomTypeId);
                  if (roomTypeId)
                    trackBeginCheckout({ roomTypeId, roomName: room?.name, valuePaise: room?.subtotalPaise });
                  go("review");
                }}
              />
            )}
          </div>
          <aside
            className="col-span-12 hidden self-start lg:sticky lg:top-28 lg:col-span-5 lg:block"
            aria-label="Booking summary"
          >
            <FlowSummary search={search} room={selectedRoom} extras={extras} addOns={addOns} settings={settings} />
          </aside>
        </div>
      )}

      {step === "review" && roomTypeId && guest && (
        <ReviewStep
          search={search}
          roomTypeId={roomTypeId}
          extras={extras}
          guest={guest}
          settings={settings}
          checkout={checkout}
          onBack={() => go("guest")}
          onEdit={go}
        />
      )}

      {step !== "review" && (
        <MobileFlowBar
          search={search}
          room={selectedRoom}
          extras={extras}
          addOns={addOns}
          settings={settings}
          continueLabel={mobileContinue?.label}
          onContinue={mobileContinue?.action}
          continueDisabled={mobileContinue?.disabled}
        />
      )}
    </div>
  );
}
