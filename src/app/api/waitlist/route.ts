import { NextResponse } from "next/server";
import { isSameOriginRequest } from "@/lib/admin/csrf";
import { clientIpFromHeaders, hitRateLimit } from "@/lib/admin/rate-limit";
import { saveWaitlistEntry } from "@/lib/store/waitlist";
import { waitlistSchema } from "@/lib/validations/waitlist";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 403 });
  }
  if (hitRateLimit(`waitlist:${clientIpFromHeaders(request.headers)}`, 8, 15 * 60 * 1000)) {
    return NextResponse.json({ error: "Please wait before trying again." }, { status: 429 });
  }
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Check the form and try again." }, { status: 400 });
  }
  const parsed = waitlistSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Check the form." }, { status: 400 });
  }
  await saveWaitlistEntry({
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone || null,
    checkIn: parsed.data.checkIn,
    checkOut: parsed.data.checkOut,
    adults: parsed.data.adults,
    children: parsed.data.children,
  });
  return NextResponse.json({ ok: true });
}
