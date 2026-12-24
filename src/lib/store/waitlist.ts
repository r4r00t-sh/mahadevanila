import { unstable_noStore as noStore } from "next/cache";
import { prisma } from "@/lib/db";
import { fromDateOnly, toDateOnly } from "@/lib/store/dates";

export type WaitlistEntry = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  createdAt: string;
};

function toEntry(row: {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  checkIn: Date;
  checkOut: Date;
  adults: number;
  children: number;
  createdAt: Date;
}): WaitlistEntry {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    checkIn: toDateOnly(row.checkIn),
    checkOut: toDateOnly(row.checkOut),
    adults: row.adults,
    children: row.children,
    createdAt: row.createdAt.toISOString(),
  };
}

export async function listWaitlist(): Promise<WaitlistEntry[]> {
  noStore();
  const rows = await prisma.waitlistEntry.findMany({ orderBy: { createdAt: "desc" } });
  return rows.map(toEntry);
}

export async function saveWaitlistEntry(
  input: Omit<WaitlistEntry, "id" | "createdAt">,
): Promise<WaitlistEntry> {
  const row = await prisma.waitlistEntry.create({
    data: {
      name: input.name,
      email: input.email,
      phone: input.phone,
      checkIn: fromDateOnly(input.checkIn),
      checkOut: fromDateOnly(input.checkOut),
      adults: input.adults,
      children: input.children,
    },
  });
  return toEntry(row);
}
