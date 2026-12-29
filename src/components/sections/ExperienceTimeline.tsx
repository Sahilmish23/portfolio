import { Briefcase, Microscope, Trophy } from "lucide-react";
import { FIELD_RECORDS } from "@/data/portfolio";
import { Reveal } from "@/components/motion/Reveal";
import { ComicPanel } from "@/components/ui/ComicPanel";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { SectionHeading } from "@/components/ui/SectionHeading";

const RECORD_ICONS = [Briefcase, Microscope, Trophy];

export function ExperienceTimeline() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="blueprint-grid relative border-b border-[#1E2836] bg-[#090D13] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHeading
          code="ACT 04 // FIELD RECORDS"
          title="Experience & Milestones"
          description="Chronological engineering record across industry training, academic research selection, and competitive prototyping."
          headingId="experience-heading"
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical detective dossier timeline spine */}
          <span
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-0.5 bg-gradient-to-b from-[#C6A866] via-[#78BCE8]/60 to-[#222E3E] sm:left-3.5"
          />

          <div className="space-y-6">
            {FIELD_RECORDS.map((record, index) => {
              const Icon = RECORD_ICONS[index] ?? Briefcase;
              const accent = index % 2 === 0 ? "gold" : "blue";

              return (
                <Reveal key={record.id} delay={index * 0.06}>
                  <div className="relative">
                    {/* Timeline marker node */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-6 -left-[22px] flex h-4 w-4 items-center justify-center border bg-[#07090D] sm:-left-[34px] ${
                        accent === "gold"
                          ? "border-[#C6A866]"
                          : "border-[#78BCE8]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 ${
                          accent === "gold" ? "bg-[#C6A866]" : "bg-[#78BCE8]"
                        }`}
                      />
                    </span>

                    <ComicPanel accent={accent} className="bg-[#0D121A]">
                      <article className="grid gap-6 p-5 sm:p-7 lg:grid-cols-12">
                        <div className="border-b border-[#222E3E] pb-4 lg:col-span-4 lg:border-r lg:border-b-0 lg:pr-6 lg:pb-0">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <MetadataLabel accent={accent}>
                              {record.code}
                            </MetadataLabel>
                            <Icon
                              className={`h-4 w-4 ${
                                accent === "gold"
                                  ? "text-[#C6A866]"
                                  : "text-[#78BCE8]"
                              }`}
                              aria-hidden="true"
                            />
                          </div>

                          <h3 className="mt-3 font-display text-2xl font-bold text-[#F2F4F7]">
                            {record.role}
                          </h3>
                          <p className="mt-1 text-base font-medium text-[#CBD5E1]">
                            {record.organization}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-2">
                            <span className="border border-[#C6A866]/45 bg-[#111A24] px-2.5 py-1 font-mono text-xs text-[#C6A866]">
                              {record.timeframe}
                            </span>
                            <span className="border border-[#263446] bg-[#111A24] px-2.5 py-1 font-mono text-xs text-[#AAB3C0]">
                              {record.statusTag}
                            </span>
                          </div>
                        </div>

                        <div className="lg:col-span-8">
                          {record.context ? (
                            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#78BCE8]">
                              Scope // {record.context}
                            </p>
                          ) : null}

                          <p className="mt-2 text-[15.5px] leading-relaxed text-[#F2F4F7]">
                            {record.summary}
                          </p>

                          <ul className="mt-4 space-y-2.5">
                            {record.highlights.map((bullet) => (
                              <li
                                key={bullet}
                                className="flex items-start gap-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-[15px]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C6A866]"
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </article>
                    </ComicPanel>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
