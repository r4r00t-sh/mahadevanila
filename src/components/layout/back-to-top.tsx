"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 1.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed right-4 bottom-[4.5rem] z-40 flex size-11 items-center justify-center rounded-full border border-forest-900/15 bg-mist-50/95 text-forest-900 shadow-soft backdrop-blur-md md:right-6 md:bottom-6"
    >
      <ArrowUp aria-hidden className="size-5" />
    </button>
  );
}
