import type { Metadata } from "next";
import { Suspense } from "react";
import { siteConfig } from "@/config/site";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-5">
      <div className="w-full max-w-sm rounded-2xl border border-forest-900/10 bg-white p-8 shadow-soft">
        <p className="font-display text-lg text-forest-900">{siteConfig.brand.name}</p>
        <h1 className="mt-1 mb-6 text-sm text-forest-900/60">Admin sign in</h1>
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
