function digitsOnly(phone: string) {
  return phone.replace(/\D/g, "");
}

export function guestTelHref(phone: string): string | null {
  const trimmed = phone.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("+")) return `tel:+${digitsOnly(trimmed)}`;
  const digits = digitsOnly(trimmed);
  if (digits.length === 10) return `tel:+91${digits}`;
  if (digits.length > 10) return `tel:+${digits}`;
  return digits ? `tel:${digits}` : null;
}

export function guestWhatsappHref(phone: string, text?: string): string | null {
  const digits = digitsOnly(phone);
  if (digits.length < 10) return null;
  const intl = digits.length === 10 ? `91${digits}` : digits;
  const query = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${intl}${query}`;
}

export function guestMailtoHref(email: string, subject?: string): string | null {
  const value = email.trim();
  if (!value.includes("@")) return null;
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : "";
  return `mailto:${value}${query}`;
}
