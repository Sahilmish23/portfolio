"use client";

import { useEffect, useState } from "react";
import { NAV_ITEMS } from "@/data/portfolio";

export function ChapterHud() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const elements = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const topId = visible[0]?.target.id;
        if (topId) {
          const idx = NAV_ITEMS.findIndex((item) => item.id === topId);
          if (idx !== -1) setActiveIndex(idx);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.4, 0.7],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const current = NAV_ITEMS[activeIndex] ?? NAV_ITEMS[0];

  return (
    <aside
      aria-label="Chapter progress"
      className="fixed right-5 bottom-5 z-30 hidden items-center gap-3 border border-[#243142] bg-[#0D121A]/92 px-3.5 py-2 shadow-lg backdrop-blur-md xl:flex"
    >
      <div className="flex flex-col leading-none">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C6A866]">
          {current.act} / 06
        </span>
        <span className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F2F4F7]">
          {current.label}
        </span>
      </div>

      <div className="flex items-center gap-1.5 pl-2">
        {NAV_ITEMS.map((item, idx) => {
          const active = idx === activeIndex;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-label={`Jump to ${item.act}: ${item.label}`}
              className={`block h-4 w-1.5 transition-all ${
                active
                  ? "bg-[#C6A866]"
                  : "bg-[#263446] hover:bg-[#78BCE8]/70"
              }`}
            />
          );
        })}
      </div>
    </aside>
  );
}
