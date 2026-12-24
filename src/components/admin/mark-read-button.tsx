"use client";

import { useRouter } from "next/navigation";
import { adminApiPath } from "@/config/admin-path";

export function MarkReadButton({ id }: { id: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      className="text-sm underline"
      onClick={async () => {
        await fetch(adminApiPath(`/messages/${id}`), { method: "PATCH" });
        router.refresh();
      }}
    >
      Mark read
    </button>
  );
}
