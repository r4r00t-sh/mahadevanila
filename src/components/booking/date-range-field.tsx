"use client";

import { format, isBefore, startOfDay } from "date-fns";
import { CalendarDays, X } from "lucide-react";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { DayPicker, type DateRange } from "react-day-picker";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import "react-day-picker/style.css";

function subscribeMd(onStoreChange: () => void) {
  const mq = window.matchMedia("(min-width: 768px)");
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}
const getMd = () => window.matchMedia("(min-width: 768px)").matches;
const getServerMd = () => false;

const subscribeNever = () => () => {};
const getTodayIso = () => format(startOfDay(new Date()), "yyyy-MM-dd");
const getServerToday = () => "1970-01-01";

type DateRangeFieldProps = {
  checkIn: string;
  checkOut: string;
  onChange: (checkIn: string, checkOut: string) => void;
  className?: string;
};

const toIso = (d: Date) => format(d, "yyyy-MM-dd");
const fromIso = (iso: string) => (iso ? new Date(`${iso}T12:00:00`) : undefined);

export function DateRangeField({ checkIn, checkOut, onChange, className }: DateRangeFieldProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const isMd = useSyncExternalStore(subscribeMd, getMd, getServerMd);
  const todayIso = useSyncExternalStore(subscribeNever, getTodayIso, getServerToday);
  const today = startOfDay(new Date(`${todayIso}T12:00:00`));
  const selected: DateRange | undefined =
    checkIn || checkOut
      ? { from: fromIso(checkIn), to: fromIso(checkOut) }
      : undefined;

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

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    if (window.matchMedia("(max-width: 767px)").matches) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const label =
    checkIn && checkOut
      ? `${format(fromIso(checkIn)!, "dd MMM")} – ${format(fromIso(checkOut)!, "dd MMM")}`
      : checkIn
        ? `${format(fromIso(checkIn)!, "dd MMM")} – Check-out`
        : "Add dates";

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
        <CalendarDays aria-hidden className="size-5 shrink-0 text-moss-500" />
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-medium tracking-wide text-forest-900/55">Stay dates</span>
          <span className={cn("block truncate", !checkIn && "text-forest-900/45")}>{label}</span>
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Choose check-in and check-out"
          className={cn(
            "z-50 border border-forest-900/10 bg-mist-50 shadow-lift",
            "fixed inset-x-0 bottom-0 max-h-[88dvh] overflow-y-auto rounded-t-3xl p-4 pb-[max(1rem,env(safe-area-inset-bottom))]",
            "md:absolute md:inset-auto md:top-[calc(100%+0.5rem)] md:left-0 md:max-h-none md:w-auto md:overflow-visible md:rounded-3xl md:p-5",
          )}
        >
          <div className="mb-3 flex items-center justify-between md:hidden">
            <p className="font-display text-lg text-forest-900">Choose dates</p>
            <button
              type="button"
              aria-label="Close"
              className="rounded-full p-2 text-forest-900/70 hover:bg-forest-900/5"
              onClick={() => setOpen(false)}
            >
              <X className="size-5" />
            </button>
          </div>

          <DayPicker
            mode="range"
            selected={selected}
            numberOfMonths={isMd ? 2 : 1}
            disabled={{ before: today }}
            defaultMonth={fromIso(checkIn) ?? today}
            onSelect={(range) => {
              const from = range?.from;
              const to = range?.to;
              if (!from) {
                onChange("", "");
                return;
              }
              const nextIn = toIso(from);
              if (!to || isBefore(to, from)) {
                onChange(nextIn, "");
                return;
              }
              onChange(nextIn, toIso(to));
              if (to) setOpen(false);
            }}
            className="maha-daypicker mx-auto"
          />
          <p className="mt-2 text-center text-xs text-forest-900/50">
            Minimum stay {siteConfig.booking.minStayNights} night
            {siteConfig.booking.minStayNights === 1 ? "" : "s"}
          </p>
        </div>
      )}
    </div>
  );
}
