"use client";

import { Minus, Plus, Users, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type GuestsFieldProps = {
  adults: number;
  childrenCount: number;
  onChange: (adults: number, children: number) => void;
  className?: string;
};

function Stepper({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <span className="text-sm font-medium text-forest-900">{label}</span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label={`Fewer ${label.toLowerCase()}`}
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
          className="flex size-11 items-center justify-center rounded-full border border-forest-900/15 text-forest-900 disabled:opacity-40"
        >
          <Minus className="size-4" />
        </button>
        <span className="w-6 text-center tabular-nums">{value}</span>
        <button
          type="button"
          aria-label={`More ${label.toLowerCase()}`}
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
          className="flex size-11 items-center justify-center rounded-full border border-forest-900/15 text-forest-900 disabled:opacity-40"
        >
          <Plus className="size-4" />
        </button>
      </div>
    </div>
  );
}

export function GuestsField({ adults, childrenCount, onChange, className }: GuestsFieldProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const max = siteConfig.booking.maxGuestsPerSearch;

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const summary =
    childrenCount > 0
      ? `${adults} adult${adults === 1 ? "" : "s"}, ${childrenCount} child${childrenCount === 1 ? "" : "ren"}`
      : `${adults} adult${adults === 1 ? "" : "s"}`;

  return (
    <div ref={root} className={cn("relative", className)}>
      <button
        type="button"
        id={id}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-13 w-full items-center gap-3 rounded-2xl border border-forest-900/12 bg-white px-4 text-left text-base text-forest-900 transition-colors hover:border-forest-900/25"
      >
        <Users aria-hidden className="size-5 shrink-0 text-moss-500" />
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-medium tracking-wide text-forest-900/55">Guests</span>
          <span className="block truncate">{summary}</span>
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Guests"
          className={cn(
            "z-50 border border-forest-900/10 bg-mist-50 p-4 shadow-lift",
            "absolute top-[calc(100%+0.5rem)] right-0 left-0 rounded-3xl md:left-auto md:w-80",
          )}
        >
          <div className="mb-1 flex items-center justify-between md:hidden">
            <p className="font-medium text-forest-900">Guests</p>
            <button type="button" aria-label="Close" className="rounded-full p-2" onClick={() => setOpen(false)}>
              <X className="size-4" />
            </button>
          </div>
          <Stepper
            label="Adults"
            value={adults}
            min={1}
            max={Math.max(1, max - childrenCount)}
            onChange={(n) => onChange(n, childrenCount)}
          />
          <Stepper
            label="Children"
            value={childrenCount}
            min={0}
            max={Math.max(0, max - adults)}
            onChange={(n) => onChange(adults, n)}
          />
          <p className="pt-1 text-xs text-forest-900/50">Up to {max} guests online. Larger groups — contact us.</p>
        </div>
      )}
    </div>
  );
}
