import type { ComponentProps, ReactNode } from "react";
import { BOOKING_STATUS_LABELS, PAYMENT_STATUS_LABELS } from "@/lib/booking/labels";
import { cn } from "@/lib/utils";

/** Quieter building blocks for the admin area, still on the forest palette. */

export function AdminPageHeader({ title, description, actions }: { title: string; description?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="font-display text-2xl text-forest-900 md:text-3xl">{title}</h1>
        {description && <p className="mt-1 text-sm text-forest-900/60">{description}</p>}
      </div>
      {actions && <div className="flex gap-2">{actions}</div>}
    </header>
  );
}

export function Card({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("rounded-2xl border border-forest-900/10 bg-white p-5", className)} {...props} />;
}

export function CardTitle({ children, className }: { children: ReactNode; className?: string }) {
  return <h2 className={cn("text-sm font-semibold tracking-wide text-forest-900/70 uppercase", className)}>{children}</h2>;
}

export function Stat({ label, value, hint }: { label: string; value: ReactNode; hint?: ReactNode }) {
  return (
    <Card>
      <p className="text-sm text-forest-900/60">{label}</p>
      <p className="mt-1 font-display text-3xl text-forest-900">{value}</p>
      {hint && <p className="mt-1 text-xs text-forest-900/50">{hint}</p>}
    </Card>
  );
}

const tones = {
  neutral: "bg-forest-900/5 text-forest-900/70",
  good: "bg-moss-500/15 text-forest-700",
  warn: "bg-spice-400/20 text-bark-700",
  bad: "bg-clay-500/15 text-clay-600",
} as const;

export function Badge({ tone = "neutral", children }: { tone?: keyof typeof tones; children: ReactNode }) {
  return <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap", tones[tone])}>{children}</span>;
}

const bookingTone: Record<string, keyof typeof tones> = {
  PENDING: "warn",
  REQUESTED: "warn",
  HOLD: "warn",
  CONFIRMED: "good",
  CHECKED_IN: "good",
  COMPLETED: "neutral",
  CANCELLED: "bad",
  DECLINED: "bad",
  EXPIRED: "neutral",
  NO_SHOW: "bad",
};

const paymentTone: Record<string, keyof typeof tones> = {
  PENDING: "warn",
  UNPAID: "warn",
  PAY_AT_PROPERTY: "neutral",
  ADVANCE_PENDING: "warn",
  PARTIALLY_PAID: "warn",
  PAID: "good",
  FAILED: "bad",
  REFUNDED: "neutral",
  PARTIALLY_REFUNDED: "neutral",
};

export function BookingStatusBadge({ status }: { status: string }) {
  return <Badge tone={bookingTone[status] ?? "neutral"}>{BOOKING_STATUS_LABELS[status as keyof typeof BOOKING_STATUS_LABELS] ?? status}</Badge>;
}

export function PaymentStatusBadge({ status }: { status: string }) {
  return <Badge tone={paymentTone[status] ?? "neutral"}>{PAYMENT_STATUS_LABELS[status] ?? status}</Badge>;
}

export const tableClass = "w-full text-left text-sm";
export const thClass = "border-b border-forest-900/10 px-3 py-2 font-medium text-forest-900/60";
export const tdClass = "border-b border-forest-900/5 px-3 py-2.5 align-top text-forest-900";

export const adminInput =
  "h-9 w-full rounded-lg border border-forest-900/15 bg-white px-3 text-sm text-forest-900 focus-visible:border-clay-500 focus-visible:ring-2 focus-visible:ring-clay-500/25 focus-visible:outline-none";

export function AdminField({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="font-medium text-forest-800">{label}</span>
      {children}
      {hint && <span className="text-xs text-forest-900/50">{hint}</span>}
    </label>
  );
}

export function EmptyRow({ colSpan, children }: { colSpan: number; children: ReactNode }) {
  return (
    <tr>
      <td colSpan={colSpan} className="px-3 py-6 text-center text-sm text-forest-900/50">
        {children}
      </td>
    </tr>
  );
}
