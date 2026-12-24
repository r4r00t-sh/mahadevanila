"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { adminApiPath, adminPath } from "@/config/admin-path";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [working, setWorking] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setWorking(true);
    setError(null);
    const fd = new FormData(e.currentTarget);
    const res = await fetch(adminApiPath("/login"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: String(fd.get("email") || ""),
        password: String(fd.get("password") || ""),
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    setWorking(false);
    if (!res.ok) {
      setError(data.error ?? "Invalid email or password.");
      return;
    }
    router.push(adminPath());
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 grid gap-4">
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" autoComplete="username" required className="mt-1" />
      </div>
      <div>
        <Label htmlFor="password">Password</Label>
        <Input id="password" name="password" type="password" autoComplete="current-password" required className="mt-1" />
      </div>
      {error && <p className="text-sm text-clay-600">{error}</p>}
      <Button type="submit" size="lg" disabled={working}>
        {working ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
