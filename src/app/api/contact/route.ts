import { NextResponse } from "next/server";
import { isSameOriginRequest } from "@/lib/admin/csrf";
import { clientIpFromHeaders, hitRateLimit } from "@/lib/admin/rate-limit";
import { saveMessage } from "@/lib/store/messages";
import { contactSchema } from "@/lib/validations/contact";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 403 });
  }
  if (hitRateLimit(`contact:${clientIpFromHeaders(request.headers)}`, 6, 15 * 60 * 1000)) {
    return NextResponse.json({ error: "Please wait before sending another message." }, { status: 429 });
  }
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Check the form and try again." }, { status: 400 });
  }
  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Check the form." }, { status: 400 });
  }
  await saveMessage({
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone || null,
    subject: "Website enquiry",
    body: parsed.data.message,
  });
  return NextResponse.json({ ok: true });
}
