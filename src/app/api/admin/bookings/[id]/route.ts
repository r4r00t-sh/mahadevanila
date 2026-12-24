import { NextResponse } from "next/server";
import { z } from "zod";
import { isSameOriginRequest } from "@/lib/admin/csrf";
import { getAdminSession } from "@/lib/admin/guard";
import { findBookingById, recordBookingPayment, updateBooking } from "@/lib/store/bookings";

const patchSchema = z.object({
  action: z.enum(["approve", "decline", "record-payment"]),
});

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 403 });
  }
  const { id } = await params;
  const booking = await findBookingById(id);
  if (!booking) return NextResponse.json({ error: "Not found" }, { status: 404 });

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }
  const parsed = patchSchema.safeParse(json);
  if (!parsed.success) return NextResponse.json({ error: "Unknown action." }, { status: 400 });

  if (parsed.data.action === "approve") {
    const updated = await updateBooking(id, { status: "CONFIRMED" });
    return NextResponse.json({ booking: updated });
  }
  if (parsed.data.action === "decline") {
    const updated = await updateBooking(id, { status: "DECLINED" });
    return NextResponse.json({ booking: updated });
  }
  const updated = await recordBookingPayment(id);
  return NextResponse.json({ booking: updated });
}
