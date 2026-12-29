"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { CONTACT_DATA, type CaseFile } from "@/data/portfolio";
import { CaseVisual } from "@/components/ui/CaseVisual";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { TacticalLink } from "@/components/ui/TacticalButton";

interface CaseFileDialogProps {
  caseFile: CaseFile | null;
  onClose: () => void;
}

export function CaseFileDialog({ caseFile, onClose }: CaseFileDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (caseFile) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [caseFile]);

  // Fallback light-dismiss for browsers without native `closedby="any"` (e.g., Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    let pressedOutside = false;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby="case-dialog-title"
      onClose={onClose}
      className="m-auto max-h-[88vh] w-[min(94vw,48rem)] overflow-y-auto border border-[#C6A866]/55 bg-[#0D121A] p-0 text-[#F2F4F7] shadow-2xl"
    >
      {caseFile ? (
        <div className="relative">
          <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#222E3E] bg-[#0D121A]/96 px-6 py-4 backdrop-blur-sm">
            <div className="flex flex-wrap items-center gap-3">
              <MetadataLabel accent="gold">{caseFile.caseNumber}</MetadataLabel>
              <span className="border border-[#78BCE8]/45 bg-[#111A24] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#78BCE8]">
                {caseFile.status}
              </span>
              <span className="hidden font-mono text-[11px] text-[#AAB3C0] sm:inline">
                {caseFile.evidenceTag}
              </span>
            </div>

            <form method="dialog">
              <button
                type="submit"
                autoFocus
                aria-label="Close case file"
                className="inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center border border-[#243244] bg-[#111A24] text-[#F2F4F7] transition-colors hover:border-[#C6A866] hover:text-[#C6A866]"
              >
                <X className="h-4 w-4" />
              </button>
            </form>
          </div>

          <div className="space-y-5 p-6 sm:p-8">
            <div>
              <h2
                id="case-dialog-title"
                className="font-display text-2xl font-bold text-[#F2F4F7] sm:text-3xl"
              >
                {caseFile.title}
              </h2>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-[#C6A866]">
                {caseFile.subtitle}
              </p>
            </div>

            <CaseVisual kind={caseFile.visualKind} className="h-40 w-full" />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="border border-[#222E3E] bg-[#111A24] p-4">
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#78BCE8]">
                  Problem Statement
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#E2E8F0]">
                  {caseFile.problem}
                </p>
              </div>
              <div className="border border-[#222E3E] bg-[#111A24] p-4">
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#C6A866]">
                  What I Built
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#E2E8F0]">
                  {caseFile.built}
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#AAB3C0]">
                Key Engineering Contributions
              </h3>
              <ul className="mt-2.5 space-y-2">
                {caseFile.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-3 text-[15px] leading-relaxed text-[#E2E8F0]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C6A866]"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#AAB3C0]">
                Technical Stack
              </h3>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {caseFile.stack.map((tech) => (
                  <li
                    key={tech}
                    className="border border-[#263446] bg-[#111A24] px-3 py-1 font-mono text-xs text-[#F2F4F7]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-l-2 border-[#C6A866] bg-[#111A24] px-4 py-3">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#C6A866]">
                Verification & Scope Note
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#AAB3C0]">
                {caseFile.scopeNote}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#222E3E] pt-4">
              <span className="font-mono text-xs text-[#AAB3C0]">
                Profile: {CONTACT_DATA.githubLabel}
              </span>
              <div className="flex flex-wrap gap-3">
                {caseFile.demoUrl ? (
                  <TacticalLink
                    href={caseFile.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="blue"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </TacticalLink>
                ) : null}
                <TacticalLink
                  href={caseFile.githubUrl ?? CONTACT_DATA.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                >
                  <span>View GitHub Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </TacticalLink>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
