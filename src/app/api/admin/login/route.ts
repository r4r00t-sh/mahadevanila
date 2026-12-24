import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { isSameOriginRequest } from "@/lib/admin/csrf";
import { verifyPassword } from "@/lib/admin/password";
import { clientIpFromHeaders, hitRateLimit } from "@/lib/admin/rate-limit";
import { ADMIN_SESSION_COOKIE, createSessionToken, sessionCookieOptions } from "@/lib/admin/session";

function emailsMatch(input: string, expected: string) {
  const a = Buffer.from(input.trim().toLowerCase());
  const b = Buffer.from(expected.trim().toLowerCase());
  if (a.length !== b.length) {
    timingSafeEqual(Buffer.alloc(32), Buffer.alloc(32));
    return false;
  }
  return timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 403 });
  }
  const ip = clientIpFromHeaders(request.headers);
  if (hitRateLimit(`login:${ip}`, 6, 15 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many sign-in attempts. Wait 15 minutes." }, { status: 429 });
  }

  let json: { email?: string; password?: string };
  try {
    json = (await request.json()) as { email?: string; password?: string };
  } catch {
    return NextResponse.json({ error: "Enter your email and password." }, { status: 400 });
  }

  const email = String(json.email ?? "");
  const password = String(json.password ?? "");
  const expectedEmail = process.env.ADMIN_EMAIL ?? "";
  const passwordOk = await verifyPassword(password, process.env.ADMIN_PASSWORD_HASH);
  const emailOk = expectedEmail ? emailsMatch(email, expectedEmail) : false;

  if (!emailOk || !passwordOk) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }

  const token = createSessionToken(expectedEmail.trim().toLowerCase());
  if (!token) {
    return NextResponse.json({ error: "Admin sign-in is not configured." }, { status: 503 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_SESSION_COOKIE, token, sessionCookieOptions());
  return response;
}
