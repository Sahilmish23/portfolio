import type { ReactNode } from "react";

interface MetadataLabelProps {
  children: ReactNode;
  accent?: "gold" | "blue" | "muted";
  className?: string;
}

export function MetadataLabel({
  children,
  accent = "gold",
  className = "",
}: MetadataLabelProps) {
  const accentStyles = {
    gold: "text-[#C6A866]",
    blue: "text-[#78BCE8]",
    muted: "text-[#AAB3C0]",
  }[accent];

  return (
    <span
      className={`inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.16em] ${accentStyles} ${className}`}
    >
      {children}
    </span>
  );
}
