import { guestMailtoHref, guestTelHref, guestWhatsappHref } from "@/lib/booking/guest-contact";
import { cn } from "@/lib/utils";

type GuestContactLinksProps = {
  name: string;
  email: string;
  phone: string;
  reference: string;
  compact?: boolean;
};

export function GuestContactLinks({ name, email, phone, reference, compact = false }: GuestContactLinksProps) {
  const tel = guestTelHref(phone);
  const whatsapp = guestWhatsappHref(
    phone,
    `Hello ${name}, this is Maha Devanila about your stay request ${reference}.`,
  );
  const mailto = guestMailtoHref(email, `Your Maha Devanila stay request ${reference}`);
  const btn = compact
    ? "rounded-full border border-forest-900/15 px-3 py-1 text-xs"
    : "rounded-full border border-forest-900/15 px-3 py-1.5 text-sm";

  return (
    <div className="flex flex-wrap items-center gap-2">
      {tel ? (
        <a className={cn(btn)} href={tel}>
          Call
        </a>
      ) : null}
      {whatsapp ? (
        <a className={cn(btn)} href={whatsapp} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
      ) : null}
      {mailto ? (
        <a className={cn(btn)} href={mailto}>
          Email
        </a>
      ) : null}
    </div>
  );
}
