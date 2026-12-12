"use client";
import { DemoAction } from "@/components/demo/demo-action";

export function InvoiceCard({ bookingId }: { bookingId: string }) {
  return (
    <div className="rounded-2xl border border-forest-900/10 p-4">
      <p className="text-sm text-forest-900/65">Invoice for {bookingId} (sample preview)</p>
      <DemoAction label="Open PDF preview" success="Invoice preview (demo)" />
    </div>
  );
}
