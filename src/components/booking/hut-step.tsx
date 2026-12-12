"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { nightsLabel } from "@/lib/booking/labels";
import { cn, formatINR } from "@/lib/utils";
import type { FlowRoom } from "./types";

function unavailableReason(room: FlowRoom): string | null {
  if (room.overCapacity) {
    return `Sleeps up to ${room.maxAdults} adults${room.maxChildren ? ` and ${room.maxChildren} children` : ""}`;
  }
  if (room.belowMinStay) return `Minimum stay is ${nightsLabel(room.minStayNights)}`;
  if (room.soldOut) return "Fully booked for these dates";
  return null;
}

type HutStepProps = {
  rooms: FlowRoom[];
  selectedId: string | null;
  onSelect: (roomTypeId: string) => void;
};

export function HutStep({ rooms, selectedId, onSelect }: HutStepProps) {
  return (
    <div className="grid gap-6">
      {rooms.map((room) => {
        const reason = unavailableReason(room);
        const selected = room.roomTypeId === selectedId;
        return (
          <article
            key={room.roomTypeId}
            className={cn(
              "rounded-[2rem] border bg-white/60 p-6 transition-colors md:p-8",
              selected ? "border-clay-500 ring-2 ring-clay-500/20" : "border-forest-900/10",
              reason && "opacity-70",
            )}
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              <div className="site-prose">
                <h3 className="font-display text-2xl text-forest-900">{room.name}</h3>
                {room.tagline && <p className="mt-1 text-forest-900/70 italic">{room.tagline}</p>}
                <p className="mt-3 leading-relaxed text-forest-900/75">{room.description}</p>
                <p className="mt-3 text-sm text-forest-900/60">
                  Sleeps {room.maxAdults} adults{room.maxChildren ? ` + ${room.maxChildren} children` : ""}
                </p>
                {room.amenities.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {room.amenities.slice(0, 6).map((a) => (
                      <li key={a} className="rounded-full bg-sage-100 px-3 py-1 text-xs text-forest-800">
                        {a}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="shrink-0 md:text-right">
                <p className="font-display text-3xl text-forest-900">{formatINR(room.pricePerNightPaise)}</p>
                <p className="text-sm text-forest-900/60">per night, before tax</p>
                <p className="mt-2 text-sm text-forest-900/75">
                  {formatINR(room.subtotalPaise)} for {nightsLabel(room.nights)}
                </p>
                {room.isPlaceholder && (
                  <p className="mt-2 text-xs text-clay-600">Indicative rate sample</p>
                )}
                {!reason && room.availableUnits === 1 && (
                  <p className="mt-2 text-sm font-medium text-clay-600">Last hut left for these dates</p>
                )}
                <div className="mt-4">
                  {reason ? (
                    <p className="text-sm text-forest-900/60">{reason}</p>
                  ) : (
                    <Button
                      variant={selected ? "secondary" : "primary"}
                      onClick={() => onSelect(room.roomTypeId)}
                      aria-pressed={selected}
                    >
                      {selected ? (
                        <>
                          <Check aria-hidden /> Selected
                        </>
                      ) : (
                        "Choose this hut"
                      )}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
