"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { Turnstile, turnstileEnabled } from "@/components/forms/turnstile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/config/site";
import { liveEmail, liveWhatsapp } from "@/lib/contact";
import { contactSchema, type ContactInput } from "@/lib/validations/contact";

type Status = "idle" | "sending" | "sent" | "failed";
type FieldErrors = Partial<Record<keyof ContactInput, string>>;

export function ContactForm() {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileKey, setTurnstileKey] = useState(0);
  const [verifyError, setVerifyError] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const parsed = contactSchema.safeParse(data);

    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactInput;
        next[key] ??= issue.message;
      }
      setErrors(next);
      const firstInvalid = form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`);
      firstInvalid?.focus();
      return;
    }

    setErrors({});
    if (turnstileEnabled && !turnstileToken) {
      setVerifyError(true);
      return;
    }
    setVerifyError(false);
    setStatus("sending");
    try {
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) {
        setStatus("failed");
        return;
      }
      form.reset();
      setStatus("sent");
      setTurnstileToken(null);
      setTurnstileKey((k) => k + 1);
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-[2rem] bg-sage-100 p-8 md:p-10">
        <h2 className="font-display text-3xl text-forest-900">Message sent</h2>
        <p className="mt-3 leading-relaxed text-forest-900/75">
          Thank you for writing to us. We will reply as soon as we can.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  const field = (name: keyof ContactInput) => ({
    id: `${id}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
  });

  const errorText = (name: keyof ContactInput) =>
    errors[name] ? (
      <p id={`${id}-${name}-error`} className="text-sm text-clay-600">
        {errors[name]}
      </p>
    ) : null;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor={`${id}-name`}>Name</Label>
          <Input {...field("name")} autoComplete="name" required />
          {errorText("name")}
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor={`${id}-email`}>Email</Label>
          <Input {...field("email")} type="email" autoComplete="email" required />
          {errorText("email")}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor={`${id}-phone`}>
          Phone <span className="font-normal text-forest-900/50">(optional)</span>
        </Label>
        <Input {...field("phone")} type="tel" autoComplete="tel" inputMode="tel" />
        {errorText("phone")}
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor={`${id}-message`}>Message</Label>
        <Textarea
          {...field("message")}
          rows={6}
          required
          placeholder="Your dates, number of guests, and anything you'd like to know"
        />
        {errorText("message")}
      </div>

      <Turnstile key={turnstileKey} action="contact" onToken={setTurnstileToken} />
      {verifyError && (
        <p role="alert" className="text-sm text-clay-600">
          Please complete the verification above.
        </p>
      )}

      {status === "failed" && (
        <p role="alert" className="rounded-xl bg-clay-500/10 px-4 py-3 text-sm leading-relaxed text-clay-600">
          Your message didn&apos;t go through. Please try again
          {liveWhatsapp(siteConfig.contact.whatsapp) ? (
            <>
              , or reach us on{" "}
              <a
                href={`https://wa.me/${liveWhatsapp(siteConfig.contact.whatsapp)}`}
                className="underline underline-offset-2"
              >
                WhatsApp
              </a>
            </>
          ) : null}
          {liveEmail(siteConfig.contact.email) ? (
            <>
              {liveWhatsapp(siteConfig.contact.whatsapp) ? " or at " : ", or write to "}
              <a href={`mailto:${liveEmail(siteConfig.contact.email)}`} className="underline underline-offset-2">
                {liveEmail(siteConfig.contact.email)}
              </a>
            </>
          ) : null}
          .
        </p>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-forest-900/60">
          We use your details only to reply.{" "}
          <Link href="/legal/privacy" className="underline underline-offset-2">
            Privacy policy
          </Link>
        </p>
        <Button type="submit" size="lg" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </Button>
      </div>
    </form>
  );
}
