import { unstable_noStore as noStore } from "next/cache";
import { prisma } from "@/lib/db";
import type { MockMessage } from "@/mock";

function toMessage(row: {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  body: string;
  createdAt: Date;
  isRead: boolean;
}): MockMessage {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    subject: row.subject,
    body: row.body,
    createdAt: row.createdAt.toISOString(),
    isRead: row.isRead,
  };
}

export async function listMessages(): Promise<MockMessage[]> {
  noStore();
  const rows = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return rows.map(toMessage);
}

export async function saveMessage(input: Omit<MockMessage, "id" | "createdAt" | "isRead">): Promise<MockMessage> {
  const row = await prisma.contactMessage.create({
    data: {
      name: input.name,
      email: input.email,
      phone: input.phone,
      subject: input.subject,
      body: input.body,
    },
  });
  return toMessage(row);
}

export async function markMessageRead(id: string): Promise<boolean> {
  try {
    await prisma.contactMessage.update({ where: { id }, data: { isRead: true } });
    return true;
  } catch {
    return false;
  }
}
