"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { adminApiPath } from "@/config/admin-path";

type Result = { ok: boolean; error?: string };

/** One-click approve / decline for a pending request row. */
export function RequestQuickActions({ bookingId, reference }: { bookingId: string; reference: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState<"approve" | "decline" | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function act(action: "approve" | "decline") {
    let body: Record<string, unknown> = {};
    if (action === "approve") {
      if (!window.confirm(`Approve ${reference}? The guest is emailed their payment instructions.`)) return;
    } else {
      const reason = window.prompt(`Decline ${reference}? Optional reason for the guest:`, "");
      if (reason === null) return;
      body = { reason, notifyGuest: true };
    }
    setBusy(action);
    setError(null);
    try {
      const res = await fetch(adminApiPath(`/bookings/${bookingId}/${action}`), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const result = (await res.json()) as Result;
      if (!result.ok) setError(result.error ?? `${action} failed.`);
    } catch {
      setError("Network error.");
    }
    setBusy(null);
    router.refresh();
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => act("approve")}
          disabled={busy !== null}
          className="h-8 rounded-lg bg-forest-800 px-3 text-xs text-mist-50 hover:bg-forest-700 disabled:opacity-50"
        >
          {busy === "approve" ? "Approving…" : "Approve"}
        </button>
        <button
          type="button"
          onClick={() => act("decline")}
          disabled={busy !== null}
          className="h-8 rounded-lg border border-clay-500/50 px-3 text-xs text-clay-600 hover:bg-clay-500/10 disabled:opacity-50"
        >
          {busy === "decline" ? "Declining…" : "Decline"}
        </button>
      </div>
      {error && (
        <p role="alert" className="text-xs text-clay-600">
          {error}
        </p>
      )}
    </div>
  );
}
