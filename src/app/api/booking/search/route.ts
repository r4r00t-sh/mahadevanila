import { NextResponse } from "next/server";
import { searchAvailability } from "@/lib/booking/availability";
import { searchSchema } from "@/lib/validations/booking";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const parsed = searchSchema.safeParse({
    checkIn: url.searchParams.get("checkIn"),
    checkOut: url.searchParams.get("checkOut"),
    adults: url.searchParams.get("adults"),
    children: url.searchParams.get("children") ?? 0,
  });
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Check the dates." }, { status: 400 });
  }
  const rooms = await searchAvailability(parsed.data);
  return NextResponse.json({ rooms });
}
