"use client";

import { useEffect, useState } from "react";
import { FileDown, Menu, X } from "lucide-react";
import { NAV_ITEMS, ORIGIN_DATA, SITE_METADATA } from "@/data/portfolio";

export function Header() {
  const [activeId, setActiveId] = useState<string>("origin");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.65],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-[#1E2836] bg-[#07090D]/92 backdrop-blur-md"
          : "border-b border-[#1E2836]/50 bg-[#07090D]/72 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 sm:px-8">
        <a
          href="#origin"
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A866]"
          onClick={() => setMobileOpen(false)}
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center border border-[#C6A866]/70 bg-[#111A24] font-mono text-[11px] font-semibold tracking-wider text-[#C6A866] transition-colors group-hover:border-[#E2C88B]"
          >
            GT
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#F2F4F7]">
              {SITE_METADATA.brandLabel}
            </span>
            <span className="mt-1 font-mono text-[10px] tracking-[0.14em] text-[#AAB3C0]">
              {SITE_METADATA.dossierTag}
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`relative px-3 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${
                  isActive
                    ? "text-[#C6A866]"
                    : "text-[#AAB3C0] hover:text-[#F2F4F7]"
                }`}
              >
                <span className="mr-1.5 text-[10px] text-[#78BCE8]/80">
                  {item.act.replace("ACT ", "")}
                </span>
                {item.label}
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-px h-0.5 bg-[#C6A866]"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={ORIGIN_DATA.resumeUrl}
            download="Sahil_Mishra_Resume.pdf"
            className="hidden min-h-[38px] items-center gap-2 border border-[#C6A866]/65 bg-[#111A24] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F2F4F7] transition-colors hover:border-[#C6A866] hover:bg-[#C6A866]/15 sm:inline-flex"
          >
            <FileDown className="h-3.5 w-3.5 text-[#C6A866]" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center border border-[#222E3E] bg-[#0D121A] text-[#F2F4F7] transition-colors hover:border-[#C6A866]/70 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Scroll chapter progress rail */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-[#111A24]"
      >
        <div
          className="h-full bg-gradient-to-r from-[#C6A866] via-[#78BCE8] to-[#C6A866] transition-[width] duration-150 ease-out"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-[#1E2836] bg-[#07090D]/98 px-5 py-4 lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-[#1E2836]">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex min-h-[44px] items-center justify-between py-2 font-mono text-xs uppercase tracking-[0.16em] ${
                      isActive ? "text-[#C6A866]" : "text-[#F2F4F7]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[11px] text-[#78BCE8]">{item.act}</span>
                  </a>
                </li>
              );
            })}
            <li className="pt-3">
              <a
                href={ORIGIN_DATA.resumeUrl}
                download="Sahil_Mishra_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-center gap-2 border border-[#C6A866]/65 bg-[#111A24] font-mono text-xs uppercase tracking-[0.14em] text-[#C6A866]"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
