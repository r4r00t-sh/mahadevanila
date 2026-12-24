const PLACEHOLDER_DIGITS = new Set(["9876543210", "919876543210"]);

export function livePhone(value: string | undefined | null): string | null {
  const raw = value?.trim() ?? "";
  if (!raw || /x{3,}/i.test(raw)) return null;
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 10 || PLACEHOLDER_DIGITS.has(digits)) return null;
  return raw;
}

export function liveWhatsapp(value: string | undefined | null): string | null {
  const raw = value?.trim() ?? "";
  if (!raw || /x{3,}/i.test(raw)) return null;
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 10 || PLACEHOLDER_DIGITS.has(digits)) return null;
  return digits;
}

export function liveEmail(value: string | undefined | null): string | null {
  const raw = value?.trim() ?? "";
  if (!raw || !raw.includes("@") || raw.endsWith(".example") || /example\.com$/i.test(raw)) return null;
  return raw;
}
