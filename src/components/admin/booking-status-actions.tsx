"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { adminApiPath } from "@/config/admin-path";

export function BookingStatusActions({ id, compact = false }: { id: string; compact?: boolean }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [working, setWorking] = useState<string | null>(null);

  async function run(action: "approve" | "decline" | "record-payment") {
    setWorking(action);
    setError(null);
    const res = await fetch(adminApiPath(`/bookings/${id}`), {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action }),
    });
    setWorking(null);
    if (!res.ok) {
      setError("Could not update that booking.");
      return;
    }
    router.refresh();
  }

  const btn = compact
    ? "rounded-full border border-forest-900/15 px-3 py-1 text-xs"
    : "rounded-full border border-forest-900/15 px-3 py-1.5 text-sm";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" className={btn} disabled={Boolean(working)} onClick={() => run("approve")}>
        {working === "approve" ? "Saving…" : "Approve"}
      </button>
      <button type="button" className={btn} disabled={Boolean(working)} onClick={() => run("decline")}>
        Decline
      </button>
      <button type="button" className={btn} disabled={Boolean(working)} onClick={() => run("record-payment")}>
        Record payment
      </button>
      {error && <p className="w-full text-xs text-clay-600">{error}</p>}
    </div>
  );
}
