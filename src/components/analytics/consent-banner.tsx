"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { analyticsEnabled, readConsent, subscribeConsent, writeConsent, type ConsentValue } from "@/lib/analytics";

const getServerConsent = (): ConsentValue | null => "denied"; // hidden during SSR / hydration

/**
 * Cookie/analytics consent banner. Stores the choice in localStorage (`md_analytics_consent`);
 * `GoogleAnalytics` only loads after "granted". Hidden entirely when GA isn't configured.
 */
export function ConsentBanner() {
  const consent = useSyncExternalStore(subscribeConsent, readConsent, getServerConsent);

  if (!analyticsEnabled() || consent !== null) return null;

  return (
    <div
      role="region"
      aria-label="Analytics consent"
      data-testid="consent-banner"
      className="fixed inset-x-3 bottom-20 z-[70] mx-auto max-w-2xl rounded-[1.5rem] border border-forest-900/10 bg-mist-50/95 p-5 text-forest-900 shadow-lift backdrop-blur-md md:bottom-4"
    >
      <p className="text-sm leading-relaxed">
        We&apos;d like to use anonymous analytics to understand how guests use this site. Nothing is loaded until you
        agree. See our{" "}
        <Link href="/legal/privacy" className="underline underline-offset-2">
          privacy policy
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button size="sm" onClick={() => writeConsent("granted")}>
          Accept analytics
        </Button>
        <Button size="sm" variant="outline" onClick={() => writeConsent("denied")}>
          No thanks
        </Button>
      </div>
    </div>
  );
}
