import { FileSearch } from "lucide-react";
import { INTELLIGENCE_DOCS } from "@/data/portfolio";
import { Reveal } from "@/components/motion/Reveal";
import { ComicPanel } from "@/components/ui/ComicPanel";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function IntelligenceSection() {
  return (
    <section
      id="intelligence"
      aria-labelledby="intelligence-heading"
      className="relative border-b border-[#1E2836] bg-[#07090D] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHeading
          code="ACT 05 // INTELLIGENCE"
          title="Research & Architecture Briefs"
          description="Classified technical briefs synthesizing active exploration across computer vision, gait analysis, applied AI/ML, and backend architecture."
          headingId="intelligence-heading"
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {INTELLIGENCE_DOCS.map((doc, index) => (
            <Reveal key={doc.id} delay={index * 0.05}>
              <ComicPanel
                accent={index % 2 === 0 ? "blue" : "gold"}
                className="h-full bg-[#0D121A]"
              >
                <article className="flex h-full flex-col justify-between">
                  {/* Classified Header Strip */}
                  <div>
                    <div className="halftone-bg flex flex-wrap items-center justify-between gap-2 border-b border-[#222E3E] bg-[#111A24] px-5 py-3.5">
                      <MetadataLabel
                        accent={index % 2 === 0 ? "blue" : "gold"}
                        className="shrink-0 whitespace-nowrap"
                      >
                        {doc.fileCode}
                      </MetadataLabel>
                      <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border border-[#C6A866]/45 bg-[#0D121A] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#C6A866]">
                        <FileSearch className="h-3 w-3" aria-hidden="true" />
                        <span>{doc.classification}</span>
                      </span>
                    </div>

                    <div className="p-5 sm:p-6">
                      <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#78BCE8]">
                        {doc.anchorProject}
                      </p>

                      <h3 className="mt-2 font-display text-2xl font-bold text-[#F2F4F7]">
                        {doc.domain}
                      </h3>

                      <p className="mt-3 text-[15px] leading-relaxed text-[#CBD5E1]">
                        {doc.summary}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-[#222E3E] pt-4">
                        {doc.methodology.map((step) => (
                          <li
                            key={step}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[#AAB3C0]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#78BCE8]"
                            />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 border-t border-[#222E3E] bg-[#0B1018] px-5 py-3 sm:px-6">
                    {doc.domainsCovered.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[#263446] bg-[#111A24] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#E2E8F0]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </ComicPanel>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
