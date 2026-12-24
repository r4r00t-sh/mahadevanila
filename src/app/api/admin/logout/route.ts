import { NextResponse } from "next/server";
import { isSameOriginRequest } from "@/lib/admin/csrf";
import { getAdminSession } from "@/lib/admin/guard";
import { ADMIN_SESSION_COOKIE } from "@/lib/admin/session";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 403 });
  }
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_SESSION_COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
  return response;
}
