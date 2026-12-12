import { formatStayDate } from "@/lib/booking/dates";
import { guestsLabel, MEAL_PLAN_LABELS, nightsLabel } from "@/lib/booking/labels";
import { formatINR } from "@/lib/utils";
import type { ExtrasSelection, FlowAddOn, FlowRoom, FlowSearch, FlowSettings } from "./types";

type FlowSummaryProps = {
  search: FlowSearch;
  room: FlowRoom | null;
  extras: ExtrasSelection;
  addOns: FlowAddOn[];
  settings: FlowSettings;
};

/** Running summary shown beside the hut / extras / details steps (the review step has its own price panel). */
export function FlowSummary({ search, room, extras, addOns, settings }: FlowSummaryProps) {
  const nights = room?.nights;
  const chosenAddOns = Object.entries(extras.addOns)
    .map(([id, quantity]) => ({ addOn: addOns.find((a) => a.id === id), quantity }))
    .filter((entry): entry is { addOn: FlowAddOn; quantity: number } => Boolean(entry.addOn) && entry.quantity > 0);

  return (
    <div className="rounded-[2rem] bg-sage-100 p-6 md:p-8">
      <h3 className="font-display text-2xl text-forest-900">Your stay</h3>

      <dl className="mt-5 grid gap-4 text-forest-900/80">
        <div>
          <dt className="text-sm text-forest-900/55">Dates</dt>
          <dd>
            {formatStayDate(search.checkIn, "d MMM")} – {formatStayDate(search.checkOut, "d MMM yyyy")}
            {nights ? ` · ${nightsLabel(nights)}` : ""}
          </dd>
        </div>
        <div>
          <dt className="text-sm text-forest-900/55">Guests</dt>
          <dd>{guestsLabel(search.adults, search.children)}</dd>
        </div>
        <div>
          <dt className="text-sm text-forest-900/55">Hut</dt>
          <dd>{room ? room.name : "Choose a hut to continue"}</dd>
        </div>
        {room && (
          <div>
            <dt className="text-sm text-forest-900/55">Meals</dt>
            <dd>{MEAL_PLAN_LABELS[extras.mealPlan]}</dd>
          </div>
        )}
        {chosenAddOns.length > 0 && (
          <div>
            <dt className="text-sm text-forest-900/55">Experiences</dt>
            <dd>
              <ul className="grid gap-1">
                {chosenAddOns.map(({ addOn, quantity }) => (
                  <li key={addOn.id}>
                    {addOn.name}
                    {quantity > 1 ? ` × ${quantity}` : ""}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        )}
      </dl>

      {room && (
        <div className="mt-6 border-t border-forest-900/10 pt-5">
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-forest-900/75">
              {room.name} · {nightsLabel(room.nights)}
            </span>
            <span className="font-display text-xl text-forest-900">{formatINR(room.subtotalPaise)}</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-forest-900/60">
            Hut only, before meals, extras and {settings.gstRatePercent}% GST. The full price is shown on the review
            step.
          </p>
          {room.isPlaceholder && <p className="mt-2 text-xs text-clay-600">Indicative rate sample</p>}
        </div>
      )}
    </div>
  );
}
