"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { adminInput } from "./ui";
import { adminApiPath } from "@/config/admin-path";

type WhatsAppLink = { label: string; href: string };

type BookingActionsProps = {
  bookingId: string;
  /** REQUESTED (or lapsed request) awaiting a decision */
  canDecide: boolean;
  canCancel: boolean;
  canRecordPayment: boolean;
  canEmailGuest: boolean;
  balancePaise: number;
  /** Advance still owed (0 when covered or not applicable) */
  advanceDuePaise: number;
  refundablePaise: number;
  /** A captured Razorpay payment exists and online checkout is active */
  gatewayRefundable: boolean;
  whatsappLinks: WhatsAppLink[];
};

type Result = { ok: boolean; error?: string; emailStatus?: string };
type Busy = "approve" | "decline" | "payment" | "cancel" | "refund" | "manual-refund" | "instructions" | "reminder" | null;

const METHODS = [
  { value: "UPI", label: "UPI" },
  { value: "BANK", label: "Bank transfer" },
  { value: "CASH", label: "Cash" },
  { value: "OTHER", label: "Other" },
];

const rupees = (paise: number) => (paise / 100).toFixed(2);

async function post(url: string, body: unknown): Promise<Result> {
  try {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    return (await res.json()) as Result;
  } catch {
    return { ok: false, error: "Network error." };
  }
}

const primaryButton =
  "h-9 justify-self-start rounded-lg bg-forest-800 px-4 text-sm text-mist-50 hover:bg-forest-700 disabled:opacity-50";
const outlineButton =
  "h-9 justify-self-start rounded-lg border border-forest-900/20 px-4 text-sm text-forest-900 hover:bg-forest-900/5 disabled:opacity-50";
const dangerButton =
  "h-9 justify-self-start rounded-lg border border-clay-500/50 px-4 text-sm text-clay-600 hover:bg-clay-500/10 disabled:opacity-50";
const sectionTitle = "text-sm font-medium text-forest-800";

export function BookingActions(props: BookingActionsProps) {
  const { bookingId, balancePaise, advanceDuePaise, refundablePaise } = props;
  const router = useRouter();
  const [busy, setBusy] = useState<Busy>(null);
  const [message, setMessage] = useState<{ tone: "ok" | "error"; text: string } | null>(null);

  async function run(kind: Exclude<Busy, null>, path: string, body: unknown, success: string) {
    setBusy(kind);
    const result = await post(adminApiPath(`/bookings/${bookingId}/${path}`), body);
    setBusy(null);
    setMessage(result.ok ? { tone: "ok", text: success } : { tone: "error", text: result.error ?? "Something went wrong." });
    router.refresh();
    return result;
  }

  async function handleApprove(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!window.confirm("Approve this request? The guest is emailed their payment instructions.")) return;
    const fd = new FormData(event.currentTarget);
    await run("approve", "approve", { message: String(fd.get("message") ?? "") }, "Approved — instructions sent to the guest.");
  }

  async function handleDecline(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!window.confirm("Decline this request? The hut is released immediately.")) return;
    const fd = new FormData(event.currentTarget);
    await run(
      "decline",
      "decline",
      { reason: String(fd.get("reason") ?? ""), notifyGuest: fd.get("notifyGuest") === "on" },
      "Request declined and hut released.",
    );
  }

  async function handlePayment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const kind = (submitter?.value ?? "custom") as "custom" | "advance" | "balance";
    const fd = new FormData(event.currentTarget);
    const amountPaise = Math.round(Number(fd.get("amount")) * 100);
    if (kind === "custom" && (!Number.isFinite(amountPaise) || amountPaise <= 0)) {
      setMessage({ tone: "error", text: "Enter the amount received." });
      return;
    }
    const preview = kind === "advance" ? advanceDuePaise : kind === "balance" ? balancePaise : amountPaise;
    if (!window.confirm(`Record ₹${rupees(preview)} received by ${String(fd.get("method"))}?`)) return;
    await run(
      "payment",
      "payments",
      {
        kind,
        amountPaise: kind === "custom" ? amountPaise : undefined,
        method: fd.get("method"),
        reference: String(fd.get("reference") ?? ""),
        note: String(fd.get("note") ?? ""),
        notifyGuest: fd.get("notifyGuest") === "on",
      },
      "Payment recorded.",
    );
  }

  async function handleCancel(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!window.confirm("Cancel this booking? This frees the hut. Refunds are a separate step.")) return;
    const fd = new FormData(event.currentTarget);
    await run(
      "cancel",
      "cancel",
      { reason: String(fd.get("reason") ?? ""), notifyGuest: fd.get("notifyGuest") === "on" },
      "Booking cancelled.",
    );
  }

  async function handleGatewayRefund(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fd = new FormData(event.currentTarget);
    const amountPaise = Math.round(Number(fd.get("amount")) * 100);
    if (!Number.isFinite(amountPaise) || amountPaise <= 0) {
      setMessage({ tone: "error", text: "Enter a refund amount." });
      return;
    }
    if (!window.confirm(`Refund ₹${rupees(amountPaise)} to the guest's original payment method via Razorpay?`)) return;
    await run("refund", "refund", { amountPaise, reason: String(fd.get("reason") ?? "") }, "Refund initiated.");
  }

  async function handleManualRefund(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fd = new FormData(event.currentTarget);
    const amountPaise = Math.round(Number(fd.get("amount")) * 100);
    if (!Number.isFinite(amountPaise) || amountPaise <= 0) {
      setMessage({ tone: "error", text: "Enter a refund amount." });
      return;
    }
    if (!window.confirm(`Record a manual refund of ₹${rupees(amountPaise)}? Only do this once the money has been sent.`)) return;
    await run(
      "manual-refund",
      "manual-refund",
      {
        amountPaise,
        method: fd.get("method"),
        reference: String(fd.get("reference") ?? ""),
        reason: String(fd.get("reason") ?? ""),
      },
      "Manual refund recorded.",
    );
  }

  async function sendEmail(template: "instructions" | "reminder") {
    const result = await run(
      template,
      "notify",
      { template },
      template === "reminder" ? "Reminder sent." : "Payment instructions sent.",
    );
    if (result.ok && result.emailStatus === "LOGGED") {
      setMessage({ tone: "ok", text: "Logged only — RESEND_API_KEY isn't set, so no email left the server." });
    }
  }

  const nothing =
    !props.canDecide && !props.canCancel && !props.canRecordPayment && !props.canEmailGuest && refundablePaise <= 0;

  return (
    <div className="grid gap-6">
      {message && (
        <p role="status" className={message.tone === "ok" ? "text-sm text-forest-700" : "text-sm text-clay-600"}>
          {message.text}
        </p>
      )}

      {props.canDecide && (
        <div className="grid gap-4 rounded-xl bg-spice-400/10 p-4">
          <form onSubmit={handleApprove} className="grid gap-2">
            <label className={sectionTitle} htmlFor="approve-message">
              Approve request
            </label>
            <textarea
              id="approve-message"
              name="message"
              rows={2}
              placeholder="Optional note to the guest (included in the email)"
              className={`${adminInput} h-auto py-2`}
            />
            <button type="submit" disabled={busy !== null} className={primaryButton}>
              {busy === "approve" ? "Approving…" : "Approve & send instructions"}
            </button>
          </form>
          <form onSubmit={handleDecline} className="grid gap-2">
            <label className={sectionTitle} htmlFor="decline-reason">
              Decline request
            </label>
            <input id="decline-reason" name="reason" placeholder="Reason (sent to the guest)" className={adminInput} />
            <label className="flex items-center gap-2 text-xs text-forest-900/70">
              <input type="checkbox" name="notifyGuest" defaultChecked /> Email the guest
            </label>
            <button type="submit" disabled={busy !== null} className={dangerButton}>
              {busy === "decline" ? "Declining…" : "Decline & release hut"}
            </button>
          </form>
        </div>
      )}

      {props.canRecordPayment && balancePaise > 0 && (
        <form onSubmit={handlePayment} className="grid gap-2">
          <p className={sectionTitle}>Record payment received</p>
          <p className="text-xs text-forest-900/60">
            Balance ₹{rupees(balancePaise)}
            {advanceDuePaise > 0 && ` · advance outstanding ₹${rupees(advanceDuePaise)}`}
          </p>
          <div className="grid grid-cols-2 gap-2">
            <select name="method" defaultValue="UPI" className={adminInput} aria-label="Payment method">
              {METHODS.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
            <input name="reference" placeholder="UTR / txn ID" className={adminInput} aria-label="UTR or transaction ID" />
          </div>
          <input name="note" placeholder="Note (internal)" className={adminInput} aria-label="Note" />
          <label className="flex items-center gap-2 text-xs text-forest-900/70">
            <input type="checkbox" name="notifyGuest" defaultChecked /> Email a receipt to the guest
          </label>
          <div className="flex flex-wrap gap-2">
            {advanceDuePaise > 0 && (
              <button type="submit" value="advance" disabled={busy !== null} className={primaryButton}>
                Mark advance received (₹{rupees(advanceDuePaise)})
              </button>
            )}
            <button type="submit" value="balance" disabled={busy !== null} className={advanceDuePaise > 0 ? outlineButton : primaryButton}>
              Mark balance received (₹{rupees(balancePaise)})
            </button>
          </div>
          <div className="flex items-end gap-2">
            <input
              name="amount"
              type="number"
              min="1"
              step="0.01"
              max={rupees(balancePaise)}
              placeholder="Other amount (₹)"
              className={adminInput}
              aria-label="Other amount in rupees"
            />
            <button type="submit" value="custom" disabled={busy !== null} className={`${outlineButton} shrink-0`}>
              {busy === "payment" ? "Saving…" : "Record"}
            </button>
          </div>
        </form>
      )}

      {props.canEmailGuest && (
        <div className="grid gap-2">
          <p className={sectionTitle}>Email the guest</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={busy !== null} className={outlineButton} onClick={() => sendEmail("instructions")}>
              {busy === "instructions" ? "Sending…" : "Resend payment instructions"}
            </button>
            {advanceDuePaise > 0 && (
              <button type="button" disabled={busy !== null} className={outlineButton} onClick={() => sendEmail("reminder")}>
                {busy === "reminder" ? "Sending…" : "Send advance reminder"}
              </button>
            )}
          </div>
        </div>
      )}

      {props.whatsappLinks.length > 0 && (
        <div className="grid gap-2">
          <p className={sectionTitle}>WhatsApp the guest</p>
          <ul className="flex flex-wrap gap-2">
            {props.whatsappLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 items-center rounded-full bg-moss-500/15 px-3 text-xs font-medium text-forest-700 hover:bg-moss-500/25"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-xs text-forest-900/50">Opens WhatsApp with the message prefilled — review before sending.</p>
        </div>
      )}

      {props.canCancel && (
        <form onSubmit={handleCancel} className="grid gap-2">
          <label className={sectionTitle} htmlFor="cancel-reason">
            Cancel booking
          </label>
          <input id="cancel-reason" name="reason" placeholder="Reason (internal)" className={adminInput} />
          <label className="flex items-center gap-2 text-xs text-forest-900/70">
            <input type="checkbox" name="notifyGuest" defaultChecked /> Email the guest a cancellation notice
          </label>
          <button type="submit" disabled={busy !== null} className={dangerButton}>
            {busy === "cancel" ? "Cancelling…" : "Cancel booking"}
          </button>
        </form>
      )}

      {refundablePaise > 0 && (
        <form onSubmit={handleManualRefund} className="grid gap-2">
          <label className={sectionTitle} htmlFor="manual-refund-amount">
            Record manual refund — up to ₹{rupees(refundablePaise)}
          </label>
          <input
            id="manual-refund-amount"
            name="amount"
            type="number"
            min="1"
            step="0.01"
            max={rupees(refundablePaise)}
            defaultValue={rupees(refundablePaise)}
            className={adminInput}
          />
          <div className="grid grid-cols-2 gap-2">
            <select name="method" defaultValue="UPI" className={adminInput} aria-label="Refund method">
              {METHODS.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
            <input name="reference" placeholder="UTR / txn ID" className={adminInput} aria-label="Refund UTR or transaction ID" />
          </div>
          <input name="reason" placeholder="Reason (internal)" className={adminInput} aria-label="Refund reason" />
          <button type="submit" disabled={busy !== null} className={outlineButton}>
            {busy === "manual-refund" ? "Saving…" : "Record refund sent"}
          </button>
        </form>
      )}

      {props.gatewayRefundable && refundablePaise > 0 && (
        <form onSubmit={handleGatewayRefund} className="grid gap-2">
          <label className={sectionTitle} htmlFor="refund-amount">
            Razorpay refund — up to ₹{rupees(refundablePaise)}
          </label>
          <input
            id="refund-amount"
            name="amount"
            type="number"
            min="1"
            step="0.01"
            max={rupees(refundablePaise)}
            defaultValue={rupees(refundablePaise)}
            className={adminInput}
          />
          <input name="reason" placeholder="Reason (sent to Razorpay notes)" className={adminInput} />
          <button type="submit" disabled={busy !== null} className={primaryButton}>
            {busy === "refund" ? "Refunding…" : "Issue Razorpay refund"}
          </button>
        </form>
      )}

      {nothing && props.whatsappLinks.length === 0 && <p className="text-sm text-forest-900/50">No actions available.</p>}
    </div>
  );
}
