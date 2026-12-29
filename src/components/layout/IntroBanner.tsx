"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { X } from "lucide-react";

export function IntroBanner() {
  const shouldReduceMotion = useReducedMotion();
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = window.setTimeout(() => {
      setDismissed(true);
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  if (shouldReduceMotion || dismissed) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-4 bottom-4 left-4 z-40 flex items-center justify-between gap-3 border border-[#C6A866]/55 bg-[#0D121A]/95 px-3.5 py-2 shadow-xl backdrop-blur-md sm:right-auto sm:bottom-5 sm:left-5 sm:justify-start sm:gap-4 sm:px-4 sm:py-2.5"
    >
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="h-2 w-2 shrink-0 rounded-full bg-[#78BCE8]"
        />
        <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#F2F4F7] sm:text-[11px] sm:tracking-[0.14em]">
          <span className="text-[#C6A866]">DOSSIER LOCKED</span>{" "}
          <span className="text-[#AAB3C0]">{"//"} SAHIL MISHRA</span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        className="inline-flex cursor-pointer items-center gap-1 border border-[#243142] bg-[#111A24] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#AAB3C0] transition-colors hover:border-[#C6A866] hover:text-[#F2F4F7]"
      >
        <span>Skip</span>
        <X className="h-3 w-3" aria-hidden="true" />
      </button>
    </div>
  );
}
