"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

interface ComicPanelProps {
  children: ReactNode;
  className?: string;
  accent?: "gold" | "blue";
  interactive?: boolean;
}

export function ComicPanel({
  children,
  className = "",
  accent = "gold",
  interactive = true,
}: ComicPanelProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!interactive || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const cornerColor =
    accent === "gold" ? "border-[#C6A866]/70" : "border-[#78BCE8]/70";
  const glowColor =
    accent === "gold"
      ? "rgba(198, 168, 102, 0.1)"
      : "rgba(120, 188, 232, 0.1)";

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`group/panel relative border border-[#222E3E] bg-[#0D121A] transition-colors duration-200 ${
        interactive
          ? "hover:border-[#C6A866]/55"
          : ""
      } ${className}`}
    >
      {interactive ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/panel:opacity-100"
          style={{
            background: `radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), ${glowColor}, transparent 65%)`,
          }}
        />
      ) : null}

      {/* Angular graphic-novel corner ticks */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-0 z-10 h-3 w-3 border-t-2 border-l-2 ${cornerColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 right-0 z-10 h-3 w-3 border-t-2 border-r-2 ${cornerColor} opacity-45`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-0 z-10 h-3 w-3 border-b-2 border-l-2 ${cornerColor} opacity-45`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-0 bottom-0 z-10 h-3 w-3 border-r-2 border-b-2 ${cornerColor}`}
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
