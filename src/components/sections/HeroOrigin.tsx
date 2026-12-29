import Image from "next/image";
import {
  ArrowRight,
  Cpu,
  FileDown,
  GraduationCap,
  Send,
} from "lucide-react";
import { ORIGIN_DATA } from "@/data/portfolio";
import { ComicPanel } from "@/components/ui/ComicPanel";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { TacticalLink } from "@/components/ui/TacticalButton";

export function HeroOrigin() {
  return (
    <section
      id="origin"
      aria-labelledby="hero-name"
      className="relative flex min-h-[min(92svh,780px)] items-center overflow-hidden border-b border-[#1E2836] pt-24 pb-12 sm:pt-28 sm:pb-16"
    >
      {/* Full-bleed monochrome noir Gotham skyline with subtle scroll parallax */}
      <div
        aria-hidden="true"
        className="skyline-parallax pointer-events-none absolute inset-0"
      >
        <Image
          src="/images/gotham-skyline.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center grayscale-[32%] brightness-[0.88] contrast-[1.1]"
        />
      </div>

      {/* Directional noir vignette & halftone atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07090D]/95 via-[#07090D]/80 to-[#07090D]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090D] via-[#07090D]/25 to-[#07090D]/75"
      />
      <div
        aria-hidden="true"
        className="noir-rain noir-rain-animated pointer-events-none absolute inset-0 opacity-65"
      />
      <div
        aria-hidden="true"
        className="halftone-dark pointer-events-none absolute inset-0 opacity-40"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Primary Identity & Narrative Lead */}
          <div className="lg:col-span-7">
            <div className="hero-rise-1 mb-4 flex flex-wrap items-center gap-3">
              <span className="border border-[#C6A866]/55 bg-[#0D121A]/90 px-2.5 py-1">
                <MetadataLabel accent="gold">
                  {ORIGIN_DATA.actCode}
                </MetadataLabel>
              </span>
              <span
                aria-hidden="true"
                className="relative hidden h-px w-24 overflow-hidden bg-[#222E3E] sm:inline-block"
              >
                <span className="signal-sweep-bar absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-transparent via-[#78BCE8] to-transparent" />
              </span>
            </div>

            <h1
              id="hero-name"
              className="hero-rise-2 font-display text-5xl font-bold uppercase leading-[0.94] tracking-[-0.03em] text-[#F2F4F7] sm:text-7xl lg:text-[5.5rem]"
            >
              {ORIGIN_DATA.name}
            </h1>

            <p className="hero-rise-3 mt-4 font-display text-2xl font-semibold tracking-tight text-[#C6A866] sm:text-3xl">
              &ldquo;{ORIGIN_DATA.tagline}&rdquo;
            </p>

            <p className="hero-rise-3 mt-2 font-mono text-xs leading-relaxed tracking-[0.06em] text-[#78BCE8] sm:text-sm">
              {ORIGIN_DATA.supportingLine}
            </p>

            <p className="hero-rise-3 mt-5 max-w-2xl text-[15.5px] leading-[1.68] text-[#CBD5E1] sm:text-[17px]">
              Computer Science and Engineering (Cyber Physical Systems) student
              focused on{" "}
              <strong className="font-semibold text-[#F2F4F7]">
                backend engineering
              </strong>
              ,{" "}
              <strong className="font-semibold text-[#F2F4F7]">
                applied AI/ML
              </strong>
              , and{" "}
              <strong className="font-semibold text-[#F2F4F7]">
                computer vision
              </strong>
              . Experienced in Python ML pipelines and full-stack applications;
              currently building backend infrastructure for{" "}
              <strong className="font-semibold text-[#E2C88B]">
                MeshLink
              </strong>
              .
            </p>

            <div className="hero-rise-3 mt-7 flex flex-wrap items-center gap-3.5">
              <TacticalLink href="#case-files" variant="primary">
                <span>EXPLORE CASE FILES</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </TacticalLink>

              <TacticalLink
                href={ORIGIN_DATA.resumeUrl}
                download="Sahil_Mishra_Resume.pdf"
                variant="blue"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>RESUME PDF</span>
              </TacticalLink>

              <TacticalLink href="#contact" variant="secondary">
                <Send className="h-3.5 w-3.5 text-[#C6A866]" />
                <span>CONTACT</span>
              </TacticalLink>
            </div>
          </div>

          {/* Right Classified Origin Panel — High-density recruiter dossier above the fold */}
          <div className="lg:col-span-5">
            <ComicPanel
              accent="gold"
              className="bg-[#0D121A]/94 backdrop-blur-md"
            >
              <div className="blueprint-grid p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#222E3E] pb-3.5">
                  <MetadataLabel accent="blue">
                    {ORIGIN_DATA.dossierId}
                  </MetadataLabel>
                  <span className="border border-[#C6A866]/45 bg-[#111A24] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C6A866]">
                    IDENTITY BRIEF
                  </span>
                </div>

                {/* Academic Background */}
                <div className="mt-5 border-b border-[#222E3E] pb-4">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#AAB3C0]">
                    <GraduationCap
                      className="h-4 w-4 text-[#C6A866]"
                      aria-hidden="true"
                    />
                    <span>Academic Background</span>
                  </div>
                  <h2 className="mt-2 font-display text-lg font-semibold text-[#F2F4F7]">
                    {ORIGIN_DATA.academic.institution}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-[#CBD5E1]">
                    {ORIGIN_DATA.academic.degree}
                  </p>
                  <p className="mt-1.5 font-mono text-xs text-[#C6A866]">
                    Cohort: {ORIGIN_DATA.academic.period}
                  </p>
                </div>

                {/* Primary Discipline */}
                <div className="mt-4 border-b border-[#222E3E] pb-4">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#AAB3C0]">
                    <Cpu
                      className="h-4 w-4 text-[#78BCE8]"
                      aria-hidden="true"
                    />
                    <span>Primary Discipline</span>
                  </div>
                  <p className="mt-1.5 font-display text-base font-semibold text-[#F2F4F7]">
                    {ORIGIN_DATA.discipline}
                  </p>
                </div>

                {/* Current Engineering Interests */}
                <div className="mt-4">
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#AAB3C0]">
                    Engineering Interests
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-2">
                    {ORIGIN_DATA.interests.map((interest) => (
                      <li
                        key={interest}
                        className="border border-[#243244] bg-[#111A24] px-2.5 py-1 font-mono text-xs text-[#E2E8F0]"
                      >
                        {interest}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ComicPanel>
          </div>
        </div>
      </div>
    </section>
  );
}
