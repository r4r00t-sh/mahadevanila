"use client";
import { resetDemoStorage } from "@/lib/demo-store";
import { toast } from "./toast";

export function ResetDemoLink({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        resetDemoStorage();
        toast("Demo storage cleared");
        setTimeout(() => window.location.reload(), 500);
      }}
    >
      Reset demo
    </button>
  );
}
