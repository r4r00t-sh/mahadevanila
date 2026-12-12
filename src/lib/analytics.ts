/**
 * Analytics helpers (GA4 stub).
 *
 * - Nothing is sent unless `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set AND the visitor granted consent
 *   (see `ConsentBanner`). Without both, every `track*` helper is a safe no-op.
 * - Money values are reported in INR (rupees), converted from the paise used across the booking engine.
 * - Wired in booking-flow.tsx: `trackSearch`, `trackSelectHut`, `trackAddOn`, `trackBeginCheckout`;
 *   in review-step.tsx: `trackPurchase` (after payment signature verification; value = amount paid now).
 * - Client sign-off on the analytics/cookie wording is still pending (Privacy page has a.
 */

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";
export const CONSENT_STORAGE_KEY = "md_analytics_consent";
export const CONSENT_EVENT = "md:analytics-consent";

export type ConsentValue = "granted" | "denied";

type GtagArgs = [command: string, ...args: unknown[]];

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: GtagArgs) => void;
  }
}

export const analyticsEnabled = () => GA_MEASUREMENT_ID.length > 0;

/** Raw stored value, or `null` when the visitor hasn't chosen yet (or storage is unavailable). */
export function readConsent(): ConsentValue | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function writeConsent(value: ConsentValue) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
  } catch {
    // Storage blocked: the choice simply won't persist.
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

/** Subscribe to consent changes in this tab (custom event) and other tabs (storage event). */
export function subscribeConsent(callback: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === CONSENT_STORAGE_KEY) callback();
  };
  window.addEventListener(CONSENT_EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CONSENT_EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

/** Queue-safe `gtag` — creates the dataLayer queue so events fired before the script loads aren't lost. */
export function ensureGtag() {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.gtag =
    window.gtag ??
    (function gtag() {
      // GA's runtime expects the `arguments` object itself, not an array.
      // eslint-disable-next-line prefer-rest-params
      (window.dataLayer as unknown[]).push(arguments);
    } as Window["gtag"]);
}

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (!analyticsEnabled() || readConsent() !== "granted") return;
  ensureGtag();
  window.gtag?.("event", name, params);
}

const rupees = (paise: number) => Math.round(paise) / 100;

// ── Booking funnel ──────────────────────────────────────────────────────────

export type FunnelSearch = { checkIn: string; checkOut: string; adults: number; children: number };

/** Visitor ran an availability search. */
export function trackSearch(search: FunnelSearch & { nights?: number }) {
  trackEvent("search", {
    search_term: `${search.checkIn}→${search.checkOut}`,
    check_in: search.checkIn,
    check_out: search.checkOut,
    nights: search.nights,
    adults: search.adults,
    children: search.children,
  });
}

/** Visitor chose a hut type. */
export function trackSelectHut(hut: { roomTypeId: string; name: string; pricePerNightPaise?: number }) {
  trackEvent("select_hut", {
    item_id: hut.roomTypeId,
    item_name: hut.name,
    currency: "INR",
    price: hut.pricePerNightPaise === undefined ? undefined : rupees(hut.pricePerNightPaise),
  });
}

/** Visitor added (or changed the quantity of) an add-on / meal plan. */
export function trackAddOn(addOn: { addOnId: string; name: string; quantity?: number; pricePaise?: number }) {
  trackEvent("addon", {
    item_id: addOn.addOnId,
    item_name: addOn.name,
    quantity: addOn.quantity ?? 1,
    currency: "INR",
    price: addOn.pricePaise === undefined ? undefined : rupees(addOn.pricePaise),
  });
}

/** Visitor reached the review & pay step. */
export function trackBeginCheckout(checkout: { roomTypeId: string; roomName?: string; valuePaise?: number }) {
  trackEvent("begin_checkout", {
    currency: "INR",
    value: checkout.valuePaise === undefined ? undefined : rupees(checkout.valuePaise),
    items: [{ item_id: checkout.roomTypeId, item_name: checkout.roomName }],
  });
}

/** Payment confirmed. `reference` is the booking reference (MDN-YYYY-XXXXXX), used as the transaction id. */
export function trackPurchase(purchase: { reference: string; valuePaise: number; roomName?: string }) {
  trackEvent("purchase", {
    transaction_id: purchase.reference,
    currency: "INR",
    value: rupees(purchase.valuePaise),
    items: purchase.roomName ? [{ item_name: purchase.roomName }] : undefined,
  });
}
