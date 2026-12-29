"use client";

import { useState } from "react";
import { ArrowUpRight, FolderOpen } from "lucide-react";
import { CASE_FILES, type CaseFile } from "@/data/portfolio";
import { Reveal } from "@/components/motion/Reveal";
import { CaseVisual } from "@/components/ui/CaseVisual";
import { ComicPanel } from "@/components/ui/ComicPanel";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TacticalButton } from "@/components/ui/TacticalButton";
import { CaseFileDialog } from "./CaseFileDialog";

export function CaseFilesSection() {
  const [selectedCase, setSelectedCase] = useState<CaseFile | null>(null);

  return (
    <section
      id="case-files"
      aria-labelledby="case-files-heading"
      className="relative border-b border-[#1E2836] bg-[#07090D] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHeading
          code="ACT 03 // CASE FILES"
          title="Selected Engineering Dossiers"
          description="Prioritized project investigations across hybrid communication backends, AI/AR emergency workflows, gait-aware vision research, and tactical architectures."
          headingId="case-files-heading"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {CASE_FILES.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.05}>
              <ComicPanel
                accent={index % 2 === 0 ? "gold" : "blue"}
                className="h-full"
              >
                <article className="flex h-full flex-col justify-between">
                  <div>
                    <div className="p-4 pb-0 sm:p-5 sm:pb-0">
                      <CaseVisual
                        kind={item.visualKind}
                        className="h-38 w-full"
                      />
                    </div>

                    <div className="p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <MetadataLabel accent="gold">
                            {item.caseNumber}
                          </MetadataLabel>
                          <span className="font-mono text-[11px] text-[#78BCE8]">
                            {item.evidenceTag}
                          </span>
                        </div>
                        <span className="border border-[#78BCE8]/40 bg-[#111A24] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#78BCE8]">
                          {item.status}
                        </span>
                      </div>

                      <h3 className="mt-3.5 font-display text-2xl font-bold text-[#F2F4F7] sm:text-[1.65rem]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs uppercase tracking-[0.1em] text-[#C6A866]">
                        {item.subtitle}
                      </p>

                      <dl className="mt-4 space-y-2.5 border-t border-[#222E3E] pt-4 text-sm leading-relaxed">
                        <div>
                          <dt className="inline font-semibold text-[#F2F4F7]">
                            Problem:{" "}
                          </dt>
                          <dd className="inline text-[#AAB3C0]">
                            {item.problem}
                          </dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-[#F2F4F7]">
                            Built &amp; Contribution:{" "}
                          </dt>
                          <dd className="inline text-[#CBD5E1]">
                            {item.contribution}
                          </dd>
                        </div>
                      </dl>

                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {item.stack.map((tech) => (
                          <li
                            key={tech}
                            className="border border-[#263446] bg-[#111A24] px-2.5 py-1 font-mono text-xs text-[#E2E8F0]"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="border-t border-[#222E3E] px-5 py-3.5 sm:px-6">
                    <TacticalButton
                      variant="secondary"
                      onClick={() => setSelectedCase(item)}
                      aria-label={`Open case file for ${item.title}`}
                      className="w-full justify-between"
                    >
                      <span className="inline-flex items-center gap-2">
                        <FolderOpen
                          className="h-3.5 w-3.5 text-[#C6A866]"
                          aria-hidden="true"
                        />
                        <span>Open Case File</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#78BCE8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </TacticalButton>
                  </div>
                </article>
              </ComicPanel>
            </Reveal>
          ))}
        </div>
      </div>

      <CaseFileDialog
        caseFile={selectedCase}
        onClose={() => setSelectedCase(null)}
      />
    </section>
  );
}
