"use client";

import { ChevronUp } from "lucide-react";
import { useState } from "react";
import { formatStayDate } from "@/lib/booking/dates";
import { guestsLabel, nightsLabel } from "@/lib/booking/labels";
import { formatINR } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { FlowSummary } from "./flow-summary";
import type { ExtrasSelection, FlowAddOn, FlowRoom, FlowSearch, FlowSettings } from "./types";

type MobileFlowBarProps = {
  search: FlowSearch;
  room: FlowRoom | null;
  extras: ExtrasSelection;
  addOns: FlowAddOn[];
  settings: FlowSettings;
  continueLabel?: string;
  onContinue?: () => void;
  continueDisabled?: boolean;
};

export function MobileFlowBar({
  search,
  room,
  extras,
  addOns,
  settings,
  continueLabel = "Continue",
  onContinue,
  continueDisabled,
}: MobileFlowBarProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-forest-900/10 bg-mist-50/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgba(15,42,30,0.12)] backdrop-blur-md lg:hidden">
      {open && (
        <div className="max-h-[55svh] overflow-y-auto border-b border-forest-900/10 px-4 py-4">
          <FlowSummary search={search} room={room} extras={extras} addOns={addOns} settings={settings} />
        </div>
      )}
      <div className="flex items-center gap-3 px-4 py-3">
        <button
          type="button"
          className="min-w-0 flex-1 text-left"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="flex items-center gap-1 text-xs text-forest-900/55">
            {formatStayDate(search.checkIn, "d MMM")} – {formatStayDate(search.checkOut, "d MMM")}
            <span aria-hidden>·</span>
            {guestsLabel(search.adults, search.children)}
            <ChevronUp aria-hidden className={`ml-1 size-3.5 transition-transform ${open ? "" : "rotate-180"}`} />
          </span>
          <span className="mt-0.5 block truncate text-sm font-medium text-forest-900">
            {room ? (
              <>
                {room.name}
                {room.nights ? ` · ${nightsLabel(room.nights)}` : ""} · {formatINR(room.subtotalPaise)}
              </>
            ) : (
              "Choose a hut"
            )}
          </span>
        </button>
        {onContinue && (
          <Button size="sm" className="shrink-0" disabled={continueDisabled} onClick={onContinue}>
            {continueLabel}
          </Button>
        )}
      </div>
    </div>
  );
}
