"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { adminPath } from "@/config/admin-path";
import { setDemoAdminAuthed } from "@/lib/demo-store";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") || "");
    const password = String(fd.get("password") || "");
    if (!email || !password) {
      setError("Enter any email and password for this demo.");
      return;
    }
    setDemoAdminAuthed(true);
    router.push(adminPath());
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 grid gap-4">
      <p className="rounded-xl bg-clay-500/10 px-3 py-2 text-sm text-forest-900/80">
        Demo login — any email and password will enter. No real authentication.
      </p>
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" autoComplete="username" defaultValue="demo@mahadevanila.local" className="mt-1" />
      </div>
      <div>
        <Label htmlFor="password">Password</Label>
        <Input id="password" name="password" type="password" autoComplete="current-password" defaultValue="demo" className="mt-1" />
      </div>
      {error && <p className="text-sm text-clay-600">{error}</p>}
      <Button type="submit" size="lg">
        Enter demo admin
      </Button>
    </form>
  );
}
