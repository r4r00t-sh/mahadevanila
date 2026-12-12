"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-mist-50 px-5 text-center">
      <p className="font-display text-sm text-moss-500 italic">Something went wrong</p>
      <h1 className="mt-3 font-display text-3xl font-light text-forest-900">We hit a snag</h1>
      <p className="mt-3 max-w-md text-forest-900/70">This is the design-preview error screen. Try again or return home.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" className={cn(buttonVariants())} onClick={reset}>
          Try again
        </button>
        <Link href="/" className={cn(buttonVariants({ variant: "outline" }))}>
          Home
        </Link>
      </div>
    </main>
  );
}
