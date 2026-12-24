"use client";

import { useRouter } from "next/navigation";
import { adminApiPath, adminPath } from "@/config/admin-path";

export function SignOutButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      className="mt-2 block text-sm text-mist-50/80 underline-offset-2 hover:underline"
      onClick={async () => {
        await fetch(adminApiPath("/logout"), { method: "POST" });
        router.push(adminPath("/login"));
        router.refresh();
      }}
    >
      Sign out
    </button>
  );
}
