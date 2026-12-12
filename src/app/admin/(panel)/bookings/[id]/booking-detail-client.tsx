"use client";

import Link from "next/link";
import { DemoAction } from "@/components/demo/demo-action";
import { mockBookings } from "@/mock";
import { formatINR } from "@/lib/utils";

export default function BookingDetailClient({ id }: { id: string }) {
  const booking = mockBookings.find((b) => b.id === id) ?? mockBookings[0]!;
  const phone = booking.guest.phone.replace(/\D/g, "").slice(-10);

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-3xl text-forest-900">{booking.reference}</h1>
      <p className="mt-2 text-forest-900/65">
        {booking.status} · {booking.paymentStatus} · {booking.guest.name}
      </p>
      <dl className="mt-8 grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-forest-900/50">Stay</dt>
          <dd>
            {booking.checkIn} → {booking.checkOut}
          </dd>
        </div>
        <div>
          <dt className="text-forest-900/50">Hut</dt>
          <dd>{booking.roomName}</dd>
        </div>
        <div>
          <dt className="text-forest-900/50">Total</dt>
          <dd>{formatINR(booking.totalPaise)}</dd>
        </div>
        <div>
          <dt className="text-forest-900/50">Paid</dt>
          <dd>{formatINR(booking.amountPaidPaise)}</dd>
        </div>
      </dl>
      <div className="mt-8 flex flex-wrap gap-2">
        <DemoAction label="Approve" success="Approved (demo)" />
        <DemoAction label="Decline" success="Declined (demo)" />
        <DemoAction label="Record payment" success="Payment recorded (demo)" />
        <DemoAction label="Refund" success="Refund queued (demo)" />
        <DemoAction label="Send reminder" success="Reminder emailed (demo)" />
        <a
          className="inline-flex items-center rounded-full border px-3 text-sm"
          href={`https://wa.me/91${phone}`}
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp
        </a>
      </div>
      <div className="mt-10 rounded-2xl border border-forest-900/10 p-5">
        <h2 className="font-display text-xl">Invoice (sample PDF preview)</h2>
        <p className="mt-2 text-sm text-forest-900/65">UI placeholder — no PDF generated in this preview.</p>
        <DemoAction label="Preview invoice" success="Invoice preview opened (demo)" />
      </div>
      <Link href="/demo/emails/" className="mt-6 inline-block text-sm underline">
        Email templates
      </Link>
    </div>
  );
}
