import { NextResponse } from "next/server";
import { isSameOriginRequest } from "@/lib/admin/csrf";
import { getAdminSession } from "@/lib/admin/guard";
import { markMessageRead } from "@/lib/store/messages";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 403 });
  }
  const { id } = await params;
  const ok = await markMessageRead(id);
  if (!ok) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
