"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminPath } from "@/config/admin-path";
import { cn } from "@/lib/utils";

type NavLink = { href: string; label: string; adminOnly?: boolean };

const LINKS: NavLink[] = [
  { href: adminPath(), label: "Dashboard" },
  { href: adminPath("/requests"), label: "Requests" },
  { href: adminPath("/bookings"), label: "Bookings" },
  { href: adminPath("/calendar"), label: "Calendar" },
  { href: adminPath("/payments"), label: "Payments" },
  { href: adminPath("/rooms"), label: "Rooms", adminOnly: true },
  { href: adminPath("/rates"), label: "Rates", adminOnly: true },
  { href: adminPath("/add-ons"), label: "Add-ons", adminOnly: true },
  { href: adminPath("/promos"), label: "Promos", adminOnly: true },
  { href: adminPath("/images"), label: "Images", adminOnly: true },
  { href: adminPath("/reviews"), label: "Reviews" },
  { href: adminPath("/messages"), label: "Messages" },
  { href: adminPath("/content-checklist"), label: "Checklist", adminOnly: true },
  { href: adminPath("/settings"), label: "Settings", adminOnly: true },
];

/** Rendered without an active item as the Suspense fallback while the pathname resolves. */
export function AdminNavLinks({
  pathname,
  role = "ADMIN",
}: {
  pathname: string | null;
  role?: "ADMIN" | "STAFF";
}) {
  const links = LINKS.filter((link) => (link.adminOnly ? role === "ADMIN" : true));
  const home = adminPath();

  return (
    <nav aria-label="Admin" className="flex gap-1 overflow-x-auto md:flex-col">
      {links.map((link) => {
        const active =
          pathname !== null && (link.href === home ? pathname === home : pathname.startsWith(link.href));
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "rounded-lg px-3 py-2 text-sm whitespace-nowrap transition-colors",
              active ? "bg-mist-50/15 text-mist-50" : "text-mist-50/70 hover:bg-mist-50/10 hover:text-mist-50",
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function AdminNav({ role = "ADMIN" }: { role?: "ADMIN" | "STAFF" }) {
  return <AdminNavLinks pathname={usePathname()} role={role} />;
}
