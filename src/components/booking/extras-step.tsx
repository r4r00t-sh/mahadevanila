"use client";

import type { AddOnPricingType, MealPlan } from "@/mock";
import { useId } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Select } from "@/components/ui/select";
import { MEAL_PLAN_LABELS } from "@/lib/booking/labels";
import { cn, formatINR } from "@/lib/utils";
import type { ExtrasSelection, FlowAddOn } from "./types";

const MEAL_SLUGS: Record<Exclude<MealPlan, "ROOM_ONLY">, string> = {
  BREAKFAST: "meal-breakfast",
  FULL_BOARD: "meal-full-board",
};
/** Added automatically from the arrival details step when the guest isn't driving a 4x4. */
const AUTO_SLUGS = new Set(["4x4-pickup"]);

const PRICING_LABEL: Record<AddOnPricingType, string> = {
  PER_BOOKING: "per booking",
  PER_PERSON: "per person",
  PER_NIGHT: "per night",
  PER_PERSON_PER_NIGHT: "per person / night",
};

type ExtrasStepProps = {
  addOns: FlowAddOn[];
  guests: number;
  value: ExtrasSelection;
  onChange: (value: ExtrasSelection) => void;
};

export function ExtrasStep({ addOns, guests, value, onChange }: ExtrasStepProps) {
  const id = useId();
  const meals = (Object.keys(MEAL_SLUGS) as (keyof typeof MEAL_SLUGS)[])
    .map((plan) => ({ plan, addOn: addOns.find((a) => a.slug === MEAL_SLUGS[plan]) }))
    .filter((m): m is { plan: keyof typeof MEAL_SLUGS; addOn: FlowAddOn } => Boolean(m.addOn));
  const experiences = addOns.filter((a) => a.category !== "meal" && !AUTO_SLUGS.has(a.slug));

  const setQuantity = (addOnId: string, quantity: number | null) => {
    const next = { ...value.addOns };
    if (quantity === null) delete next[addOnId];
    else next[addOnId] = quantity;
    onChange({ ...value, addOns: next });
  };

  const mealOptions: { plan: MealPlan; label: string; price: string; addOn?: FlowAddOn }[] = [
    { plan: "ROOM_ONLY", label: MEAL_PLAN_LABELS.ROOM_ONLY, price: "No meals included" },
    ...meals.map(({ plan, addOn }) => ({
      plan,
      label: MEAL_PLAN_LABELS[plan],
      price: `${formatINR(addOn.pricePaise)} per guest per night`,
      addOn,
    })),
  ];

  return (
    <div className="grid gap-10">
      {meals.length > 0 && (
        <fieldset>
          <legend className="font-display text-2xl text-forest-900">Meals</legend>
          <p className="mt-2 text-forest-900/70">Home-style meals prepared at the estate.</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {mealOptions.map((option) => {
              const checked = value.mealPlan === option.plan;
              return (
                <label
                  key={option.plan}
                  className={cn(
                    "flex cursor-pointer flex-col gap-1 rounded-2xl border bg-white/60 p-5 transition-colors",
                    checked ? "border-clay-500 ring-2 ring-clay-500/20" : "border-forest-900/10 hover:border-forest-900/25",
                  )}
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="radio"
                      name={`${id}-meal`}
                      value={option.plan}
                      checked={checked}
                      onChange={() => onChange({ ...value, mealPlan: option.plan })}
                      className="size-4 accent-clay-500"
                    />
                    <span className="font-medium text-forest-900">{option.label}</span>
                  </span>
                  <span className="pl-7 text-sm text-forest-900/65">{option.price}</span>
                  {option.addOn?.isPlaceholder && <span className="pl-7 text-xs text-clay-600">sample price</span>}
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      <fieldset>
        <legend className="font-display text-2xl text-forest-900">Experiences & transfers</legend>
        <p className="mt-2 text-forest-900/70">Optional — you can also arrange these with us after booking.</p>
        <ul className="mt-5 grid gap-3">
          {experiences.map((addOn) => {
            const selectedQty = value.addOns[addOn.id];
            const checked = selectedQty !== undefined;
            const inputId = `${id}-${addOn.id}`;
            return (
              <li
                key={addOn.id}
                className={cn(
                  "flex flex-col gap-4 rounded-2xl border bg-white/60 p-5 sm:flex-row sm:items-center sm:justify-between",
                  checked ? "border-clay-500/60" : "border-forest-900/10",
                )}
              >
                <div className="flex gap-4">
                  {addOn.isIncluded ? (
                    <span className="mt-0.5 size-5 shrink-0" aria-hidden />
                  ) : (
                    <Checkbox
                      id={inputId}
                      checked={checked}
                      onChange={(e) =>
                        setQuantity(addOn.id, e.target.checked ? (addOn.pricingType === "PER_PERSON" ? guests : 1) : null)
                      }
                      className="mt-0.5"
                    />
                  )}
                  <div>
                    <label htmlFor={addOn.isIncluded ? undefined : inputId} className="font-medium text-forest-900">
                      {addOn.name}
                    </label>
                    <p className="mt-1 text-sm leading-relaxed text-forest-900/70">{addOn.description}</p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-3 pl-9 sm:pl-0 sm:text-right">
                  {checked && addOn.pricingType === "PER_PERSON" && guests > 1 && (
                    <Select
                      aria-label={`Number of guests for ${addOn.name}`}
                      value={selectedQty}
                      onChange={(e) => setQuantity(addOn.id, Number(e.target.value))}
                      className="h-10 w-24"
                    >
                      {Array.from({ length: guests }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </Select>
                  )}
                  <div>
                    {addOn.isIncluded ? (
                      <p className="text-sm font-medium text-moss-500">Included with your stay</p>
                    ) : (
                      <>
                        <p className="font-medium text-forest-900">{formatINR(addOn.pricePaise)}</p>
                        <p className="text-xs text-forest-900/60">{PRICING_LABEL[addOn.pricingType]}</p>
                      </>
                    )}
                    {addOn.isPlaceholder && !addOn.isIncluded && <p className="text-xs text-clay-600">sample price</p>}
                  </div>
                </div>
              </li>
            );
          })}
          {experiences.length === 0 && <li className="text-forest-900/60">No extras are available online right now.</li>}
        </ul>
        <p className="mt-4 text-sm text-forest-900/60">
          The last stretch to the estate is a 4x4-only trail. You&apos;ll tell us how you&apos;re arriving in the next
          step, and we&apos;ll add the 4x4 pickup if you need it.
        </p>
      </fieldset>
    </div>
  );
}
