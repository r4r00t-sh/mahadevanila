"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { PrintButton } from "@/components/booking/print-button";
import { buttonVariants } from "@/components/ui/button";
import { formatINR, cn } from "@/lib/utils";
import { mockSettings } from "@/mock";

type Confirmation = {
  reference: string;
  status: string;
  checkIn: string;
  checkOut: string;
  roomName: string;
  adults: number;
  children: number;
  totalPaise: number;
  guestFirstName: string;
};

function downloadIcs(booking: Confirmation) {
  const dt = (iso: string, time: string) => {
    const [h, m] = time.split(":").map(Number);
    const d = new Date(`${iso}T00:00:00`);
    d.setHours(h ?? 14, m ?? 0, 0, 0);
    return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  };
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-MahaDevanila-EN",
    "BEGIN:VEVENT",
    `UID:${booking.reference}@mahadevanila`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")}`,
    `DTSTART:${dt(booking.checkIn, mockSettings.checkInTime)}`,
    `DTEND:${dt(booking.checkOut, mockSettings.checkOutTime)}`,
    `SUMMARY:Stay at Maha Devanila (${booking.reference})`,
    `DESCRIPTION:Hut: ${booking.roomName}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const blob = new Blob([ics], { type: "text/calendar" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${booking.reference}.ics`;
  a.click();
  URL.revokeObjectURL(url);
}

export function ConfirmationClient() {
  const params = useSearchParams();
  const ref = params.get("ref") || "";
  const [booking, setBooking] = useState<Confirmation | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    if (!ref) {
      setMissing(true);
      return;
    }
    void fetch(`/api/booking/confirmation/?ref=${encodeURIComponent(ref)}`)
      .then(async (res) => {
        if (!res.ok) {
          setMissing(true);
          return;
        }
        setBooking((await res.json()) as Confirmation);
      })
      .catch(() => setMissing(true));
  }, [ref]);

  if (missing) {
    return <p>No request found for that reference.</p>;
  }
  if (!booking) {
    return <p>Loading confirmation…</p>;
  }

  return (
    <div className="site-grid gap-y-10">
      <div className="col-span-12 lg:col-span-7">
        <p className="text-sm tracking-wide text-moss-500 uppercase">Reference {booking.reference}</p>
        <h2 className="mt-3 font-display text-3xl text-forest-900 md:text-4xl">
          Thank you, {booking.guestFirstName}. We have your request.
        </h2>
        <p className="mt-4 leading-relaxed text-forest-900/75">
          Our team will contact you on the phone or email you provided to confirm the hut and arrange payment.
        </p>
        <dl className="mt-8 grid gap-4 rounded-[2rem] bg-sage-100 p-6 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-forest-900/55">Stay</dt>
            <dd>
              {booking.checkIn} → {booking.checkOut}
            </dd>
          </div>
          <div>
            <dt className="text-forest-900/55">Hut</dt>
            <dd>{booking.roomName}</dd>
          </div>
          <div>
            <dt className="text-forest-900/55">Guests</dt>
            <dd>
              {booking.adults} adults{booking.children ? `, ${booking.children} children` : ""}
            </dd>
          </div>
          <div>
            <dt className="text-forest-900/55">Total</dt>
            <dd>{formatINR(booking.totalPaise)}</dd>
          </div>
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          <PrintButton />
          <button type="button" className={cn(buttonVariants({ variant: "outline" }))} onClick={() => downloadIcs(booking)}>
            Save dates
          </button>
          <Link href="/booking/" className={cn(buttonVariants({ variant: "outline" }))}>
            Manage booking
          </Link>
        </div>
      </div>
      <aside className="col-span-12 lg:col-span-4 lg:col-start-9">
        <div className="rounded-[2rem] border border-forest-900/10 p-6 text-sm leading-relaxed text-forest-900/75">
          <p className="font-display text-xl text-forest-900">Next steps</p>
          <ul className="mt-4 space-y-3">
            <li>
              <Link href="/wildlife-safety/" className="underline">
                Wildlife safety
              </Link>
            </li>
            <li>
              <Link href="/plan-your-visit/" className="underline">
                Packing checklist
              </Link>
            </li>
            <li>
              <Link href="/getting-here/" className="underline">
                Getting here
              </Link>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
