"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { siteConfig } from "@/config/site";
import { liveEmail } from "@/lib/contact";
import { formatINR } from "@/lib/utils";

type LookupBooking = {
  reference: string;
  status: string;
  checkIn: string;
  checkOut: string;
  roomName: string;
  totalPaise: number;
};

export function ManageBookingClient() {
  const [booking, setBooking] = useState<LookupBooking | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const reference = String(fd.get("reference") || "");
    const email = String(fd.get("email") || "");
    const res = await fetch("/api/booking/lookup/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reference, email }),
    });
    const data = (await res.json().catch(() => ({}))) as LookupBooking & { error?: string };
    if (!res.ok) {
      setError(data.error ?? "No booking matches that reference and email.");
      setBooking(null);
      return;
    }
    setError(null);
    setBooking(data);
  }

  return (
    <div className="mx-auto max-w-xl">
      <form onSubmit={onSubmit} className="grid gap-4 rounded-[2rem] border border-forest-900/10 bg-white p-6">
        <div>
          <Label htmlFor="reference">Booking reference</Label>
          <Input id="reference" name="reference" className="mt-1" />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" className="mt-1" />
        </div>
        {error && <p className="text-sm text-clay-600">{error}</p>}
        <Button type="submit">Look up</Button>
      </form>

      {booking && (
        <div className="mt-8 rounded-[2rem] bg-sage-100 p-6">
          <h2 className="font-display text-2xl text-forest-900">{booking.reference}</h2>
          <p className="mt-2 text-sm text-forest-900/70">{booking.status}</p>
          <p className="mt-4 text-sm">
            {booking.checkIn} → {booking.checkOut} · {booking.roomName}
          </p>
          <p className="mt-1 text-sm">Total {formatINR(booking.totalPaise)}</p>
          <p className="mt-6 text-sm text-forest-900/70">
            To change or cancel this stay,{" "}
            {liveEmail(siteConfig.contact.email) ? (
              <>
                write to{" "}
                <a className="underline" href={`mailto:${liveEmail(siteConfig.contact.email)}`}>
                  {liveEmail(siteConfig.contact.email)}
                </a>
              </>
            ) : (
              <Link className="underline" href="/contact/">
                contact us
              </Link>
            )}
            .
          </p>
        </div>
      )}
    </div>
  );
}
