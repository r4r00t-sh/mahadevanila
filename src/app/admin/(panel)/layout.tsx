import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { AdminNav } from "@/components/admin/admin-nav";
import { DemoToastHost } from "@/components/demo/toast";
import { ResetDemoLink } from "@/components/demo/reset-demo";
import { adminPath } from "@/config/admin-path";
import { siteConfig } from "@/config/site";

export default function AdminPanelLayout({ children }: { children: ReactNode }) {
  return (
    <div className="md:flex">
      <aside className="bg-forest-900 px-4 py-4 md:sticky md:top-0 md:flex md:h-dvh md:w-56 md:shrink-0 md:flex-col md:py-6">
        <Link href={adminPath()} className="mb-4 block px-3 md:mb-8">
          <Image
            src={siteConfig.brand.logoTransparent}
            alt={siteConfig.brand.name}
            width={1024}
            height={753}
            className="h-12 w-auto object-contain"
          />
          <span className="mt-1 block text-xs font-normal text-mist-50/60">Team · demo</span>
        </Link>
        <AdminNav role="ADMIN" />
        <div className="mt-4 border-t border-mist-50/10 px-3 pt-4 md:mt-auto">
          <p className="truncate text-xs text-mist-50/60">demo@mahadevanila.local</p>
          <p className="text-[10px] uppercase tracking-wide text-mist-50/40">ADMIN</p>
          <Link href={adminPath("/login")} className="mt-2 block text-sm text-mist-50/80 underline-offset-2 hover:underline">
            Sign out
          </Link>
          <Link href="/" className="mt-2 block text-xs text-mist-50/50 hover:text-mist-50/80">
            View site
          </Link>
          <ResetDemoLink className="mt-3 block text-xs text-spice-300" />
        </div>
      </aside>
      <main className="min-w-0 flex-1 px-5 py-8 md:px-10">
        <p className="mb-4 text-xs text-forest-900/50">Design preview — sample data. Actions show toasts only.</p>
        {children}
        <DemoToastHost />
      </main>
    </div>
  );
}
