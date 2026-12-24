"use client";

import { CalendarDays, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { livePhone, liveWhatsapp } from "@/lib/contact";

const itemClass =
  "flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 py-2 text-xs font-medium transition-colors";

function MobileActionBarInner() {
  const pathname = usePathname();
  const phone = livePhone(siteConfig.contact.phone);
  const whatsapp = liveWhatsapp(siteConfig.contact.whatsapp);
  const [show, setShow] = useState(pathname !== "/");

  useEffect(() => {
    if (pathname.startsWith("/book") || pathname.startsWith("/booking/")) {
      setShow(false);
      return;
    }
    // On the home page, wait until the booking bar has scrolled up so we don't cover its CTA.
    if (pathname === "/") {
      const sync = () => {
        const form = document.querySelector('form[aria-label="Check availability"]');
        if (!form) {
          setShow(true);
          return;
        }
        const bottom = form.getBoundingClientRect().bottom;
        setShow(bottom < window.innerHeight - 64);
      };
      sync();
      window.addEventListener("scroll", sync, { passive: true });
      window.addEventListener("resize", sync);
      return () => {
        window.removeEventListener("scroll", sync);
        window.removeEventListener("resize", sync);
      };
    }
    setShow(true);
  }, [pathname]);

  if (pathname.startsWith("/book") || pathname.startsWith("/booking/")) return null;
  if (!show) return null;

  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 h-14 border-t border-forest-900/10 bg-mist-50/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      <ul className="flex h-full">
        <li className="flex flex-1">
          {phone ? (
            <a href={`tel:${phone}`} className={`${itemClass} text-forest-900 active:bg-forest-900/5`}>
              <Phone aria-hidden className="size-5" />
              Call
            </a>
          ) : (
            <Link href="/contact" className={`${itemClass} text-forest-900 active:bg-forest-900/5`}>
              <Phone aria-hidden className="size-5" />
              Contact
            </Link>
          )}
        </li>
        <li className="flex flex-1">
          {whatsapp ? (
            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${itemClass} text-forest-900 active:bg-forest-900/5`}
            >
              <MessageCircle aria-hidden className="size-5" />
              WhatsApp
            </a>
          ) : (
            <Link href="/contact" className={`${itemClass} text-forest-900 active:bg-forest-900/5`}>
              <MessageCircle aria-hidden className="size-5" />
              Write
            </Link>
          )}
        </li>
        <li className="flex flex-1">
          <Link href="/book" className={`${itemClass} bg-clay-500 text-mist-50 active:bg-clay-600`}>
            <CalendarDays aria-hidden className="size-5" />
            Book
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export function MobileActionBar() {
  return (
    <Suspense fallback={null}>
      <MobileActionBarInner />
    </Suspense>
  );
}
