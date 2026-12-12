import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const fieldBase =
  "w-full rounded-xl border border-forest-900/15 bg-white/70 px-4 text-[0.9375rem] text-forest-900 placeholder:text-forest-900/40 transition-colors hover:border-forest-900/30 focus-visible:border-clay-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-500/25 disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-clay-600";

export function Input({ className, type = "text", ...props }: ComponentProps<"input">) {
  return <input type={type} className={cn(fieldBase, "h-12", className)} {...props} />;
}
