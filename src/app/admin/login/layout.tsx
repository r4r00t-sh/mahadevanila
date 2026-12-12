import type { ReactNode } from "react";
import { AdminSessionProvider } from "@/components/admin/session-provider";

export default function AdminLoginLayout({ children }: { children: ReactNode }) {
  return <AdminSessionProvider>{children}</AdminSessionProvider>;
}
