"use client";
import { useEffect, useState } from "react";

let pushToast: ((msg: string) => void) | null = null;

export function DemoToastHost() {
  const [msg, setMsg] = useState<string | null>(null);
  useEffect(() => {
    pushToast = (m) => {
      setMsg(m);
      const t = setTimeout(() => setMsg(null), 2800);
      return () => clearTimeout(t);
    };
    return () => { pushToast = null; };
  }, []);
  if (!msg) return null;
  return (
    <div role="status" className="fixed bottom-20 left-1/2 z-[70] max-w-sm -translate-x-1/2 rounded-full bg-forest-900 px-5 py-3 text-sm text-mist-50 shadow-lg md:bottom-8">
      {msg}
    </div>
  );
}

export function toast(message: string) {
  pushToast?.(message);
}
