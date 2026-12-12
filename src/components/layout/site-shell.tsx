import type { ReactNode } from "react";
import { DemoRibbon } from "@/components/demo/demo-ribbon";
import { BackToTop } from "./back-to-top";
import { Footer } from "./footer";
import { Header } from "./header";
import { MobileActionBar } from "./mobile-action-bar";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col pb-14 md:pb-0">
      <DemoRibbon />
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-forest-900 px-5 py-3 text-mist-50 focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <MobileActionBar />
      <BackToTop />
    </div>
  );
}
