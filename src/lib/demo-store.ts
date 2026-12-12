import type { MealPlan, MockBooking } from "@/mock";
import { mockBookings } from "@/mock";

const FLOW_KEY = "maha-demo-flow";
const BOOKINGS_KEY = "maha-demo-bookings";
const AUTH_KEY = "maha-demo-admin";

export type DemoFlowState = {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  roomTypeId: string | null;
  mealPlan: MealPlan;
  addOns: Record<string, number>;
  guest: {
    name: string;
    email: string;
    phone: string;
    arrivalNotes?: string;
  } | null;
  promoCode?: string;
  payMode?: "offline" | "online";
};

function read<T>(key: string, fallback: T): T {
  try {
    if (typeof window === "undefined") return fallback;
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* private mode */
  }
}

export function getDemoFlow(): DemoFlowState | null {
  return read<DemoFlowState | null>(FLOW_KEY, null);
}

export function setDemoFlow(state: DemoFlowState) {
  write(FLOW_KEY, state);
}

export function clearDemoFlow() {
  try {
    window.localStorage.removeItem(FLOW_KEY);
  } catch {
    /* ignore */
  }
}

export function listDemoBookings(): MockBooking[] {
  const extra = read<MockBooking[]>(BOOKINGS_KEY, []);
  return [...extra, ...mockBookings];
}

export function saveDemoBooking(booking: MockBooking) {
  const extra = read<MockBooking[]>(BOOKINGS_KEY, []);
  write(BOOKINGS_KEY, [booking, ...extra.filter((b) => b.reference !== booking.reference)]);
}

export function findDemoBooking(reference: string, email?: string): MockBooking | null {
  const all = listDemoBookings();
  const ref = reference.trim().toUpperCase();
  const hit = all.find((b) => b.reference.toUpperCase() === ref);
  if (!hit) {
    // Any lookup succeeds with the first sample so manage-booking always demos
    if (ref.length >= 4) {
      const sample = { ...mockBookings[0]!, reference: ref.startsWith("MDN") ? ref : `MDN-2026-${ref.slice(0, 6)}` };
      if (email) sample.guest = { ...sample.guest, email };
      return sample;
    }
    return null;
  }
  if (email && hit.guest.email.toLowerCase() !== email.trim().toLowerCase()) {
    return { ...hit, guest: { ...hit.guest, email: email.trim() } };
  }
  return hit;
}

export function isDemoAdminAuthed() {
  return Boolean(read(AUTH_KEY, false));
}

export function setDemoAdminAuthed(value: boolean) {
  write(AUTH_KEY, value);
}

export function resetDemoStorage() {
  try {
    window.localStorage.removeItem(FLOW_KEY);
    window.localStorage.removeItem(BOOKINGS_KEY);
    window.localStorage.removeItem(AUTH_KEY);
  } catch {
    /* ignore */
  }
}
