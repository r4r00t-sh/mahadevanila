"use client";
import { toast } from "./toast";
import { Button } from "@/components/ui/button";

export function DemoAction({ label, success = "Saved (demo only)" }: { label: string; success?: string }) {
  return (
    <Button type="button" size="sm" variant="outline" onClick={() => toast(success)}>
      {label}
    </Button>
  );
}
