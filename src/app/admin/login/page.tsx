import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { siteConfig } from "@/config/site";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in", robots: { index: false, follow: false } };

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-forest-900 px-5">
      <div className="w-full max-w-sm rounded-2xl border border-forest-900/10 bg-white p-8 shadow-soft">
        <Image
          src={siteConfig.brand.logo}
          alt={siteConfig.brand.name}
          width={1024}
          height={753}
          className="mx-auto h-16 w-auto object-contain"
          priority
        />
        <h1 className="mt-4 mb-6 text-center text-sm text-forest-900/60">Team sign in</h1>
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
