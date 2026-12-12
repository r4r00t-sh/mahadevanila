"use client";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PrintButton({ label = "Print confirmation" }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={cn(buttonVariants({ variant: "ghost" }), "print:hidden")}
    >
      {label}
    </button>
  );
}
