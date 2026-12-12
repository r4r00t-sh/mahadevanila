"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";
import { GA_MEASUREMENT_ID, readConsent, subscribeConsent, type ConsentValue } from "@/lib/analytics";

const getServerConsent = (): ConsentValue | null => null;

/**
 * GA4 loader. Renders nothing (and loads nothing) unless NEXT_PUBLIC_GA_MEASUREMENT_ID is set and
 * the visitor has granted consent via `ConsentBanner`.
 */
export function GoogleAnalytics() {
  const consent = useSyncExternalStore(subscribeConsent, readConsent, getServerConsent);

  if (!GA_MEASUREMENT_ID || consent !== "granted") return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = window.gtag || gtag;
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });`}
      </Script>
    </>
  );
}
