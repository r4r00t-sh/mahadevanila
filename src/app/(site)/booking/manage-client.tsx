"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DemoAction } from "@/components/demo/demo-action";
import { DemoToastHost, toast } from "@/components/demo/toast";
import { findDemoBooking } from "@/lib/demo-store";
import { formatINR } from "@/lib/utils";
import type { MockBooking } from "@/mock";

export function ManageBookingClient() {
  const [booking, setBooking] = useState<MockBooking | null>(null);
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const reference = String(fd.get("reference") || "");
    const email = String(fd.get("email") || "");
    const hit = findDemoBooking(reference, email);
    if (!hit) {
      setError("Enter a reference (try MDN-2026-DEMO01) and any email.");
      setBooking(null);
      return;
    }
    setError(null);
    setBooking(hit);
    toast("Booking found (sample)");
  }

  return (
    <div className="mx-auto max-w-xl">
      <form onSubmit={onSubmit} className="grid gap-4 rounded-[2rem] border border-forest-900/10 bg-white p-6">
        <div>
          <Label htmlFor="reference">Booking reference</Label>
          <Input id="reference" name="reference" defaultValue="MDN-2026-DEMO01" className="mt-1" />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" defaultValue="asha@example.com" className="mt-1" />
        </div>
        {error && <p className="text-sm text-clay-600">{error}</p>}
        <Button type="submit">Look up</Button>
      </form>

      {booking && (
        <div className="mt-8 rounded-[2rem] bg-sage-100 p-6">
          <h2 className="font-display text-2xl text-forest-900">{booking.reference}</h2>
          <p className="mt-2 text-sm text-forest-900/70">
            {booking.status} · payment {booking.paymentStatus}
          </p>
          <p className="mt-4 text-sm">
            {booking.checkIn} → {booking.checkOut} · {booking.roomName}
          </p>
          <p className="mt-1 text-sm">Total {formatINR(booking.totalPaise)} (sample)</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <DemoAction label="Request cancellation" success="Cancellation request sent (demo)" />
            <DemoAction label="Request date change" success="Date-change request sent (demo)" />
          </div>
        </div>
      )}
      <DemoToastHost />
    </div>
  );
}
