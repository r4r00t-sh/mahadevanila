"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { waitlistSchema } from "@/lib/validations/waitlist";

type WaitlistFormProps = {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
};

export function WaitlistForm({ checkIn, checkOut, adults, children }: WaitlistFormProps) {
  const [status, setStatus] = useState<"idle" | "done" | "error">("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = waitlistSchema.safeParse({
      checkIn,
      checkOut,
      adults,
      children,
      name: fd.get("name"),
      email: fd.get("email"),
      phone: fd.get("phone") || undefined,
    });
    if (!parsed.success) {
      setStatus("error");
      setMessage(parsed.error.issues[0]?.message ?? "Check the form");
      return;
    }
    const res = await fetch("/api/waitlist/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
    });
    if (!res.ok) {
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      setStatus("error");
      setMessage(data.error ?? "Could not join the waitlist.");
      return;
    }
    setStatus("done");
    setMessage(null);
  }

  if (status === "done") {
    return (
      <div className="mt-6 rounded-[1.5rem] border border-forest-900/10 bg-white p-5">
        <p className="font-display text-xl text-forest-900">You&apos;re on the waitlist</p>
        <p className="mt-2 text-sm text-forest-900/70">
          We will contact you if a hut opens for these dates.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 grid gap-3 rounded-[1.5rem] border border-forest-900/10 bg-white p-5">
      <p className="font-display text-xl text-forest-900">Join the waitlist</p>
      <div>
        <Label htmlFor="wl-name">Name</Label>
        <Input id="wl-name" name="name" required className="mt-1" />
      </div>
      <div>
        <Label htmlFor="wl-email">Email</Label>
        <Input id="wl-email" name="email" type="email" required className="mt-1" />
      </div>
      <div>
        <Label htmlFor="wl-phone">Phone (optional)</Label>
        <Input id="wl-phone" name="phone" type="tel" className="mt-1" />
      </div>
      {message && <p className="text-sm text-clay-600">{message}</p>}
      <Button type="submit">Add me to the waitlist</Button>
    </form>
  );
}
