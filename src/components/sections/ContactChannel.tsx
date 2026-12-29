"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, FileDown, Mail } from "lucide-react";
import { CONTACT_DATA } from "@/data/portfolio";
import { Reveal } from "@/components/motion/Reveal";
import { ComicPanel } from "@/components/ui/ComicPanel";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TacticalButton, TacticalLink } from "@/components/ui/TacticalButton";

export function ContactChannel() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="blueprint-grid relative bg-[#090D13] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHeading
          code={CONTACT_DATA.actCode}
          title={CONTACT_DATA.heading}
          description={CONTACT_DATA.description}
          headingId="contact-heading"
        />

        <Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* 1. Email Card */}
            <ComicPanel accent="gold" className="h-full bg-[#0D121A]">
              <div className="flex h-full flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between border-b border-[#222E3E] pb-3">
                    <MetadataLabel accent="gold">EMAIL</MetadataLabel>
                    <Mail
                      className="h-4 w-4 text-[#C6A866]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#F2F4F7]">
                    Direct Mail
                  </h3>
                  <p className="mt-2 font-mono text-xs break-all leading-relaxed text-[#AAB3C0]">
                    {CONTACT_DATA.email}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  <TacticalLink
                    href={`mailto:${CONTACT_DATA.email}`}
                    variant="primary"
                    className="w-full justify-between"
                  >
                    <span>SEND EMAIL</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </TacticalLink>
                  <TacticalButton
                    variant="secondary"
                    onClick={handleCopyEmail}
                    className="w-full justify-between"
                  >
                    <span>{copied ? "COPIED ADDRESS" : "COPY EMAIL"}</span>
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-[#78BCE8]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-[#AAB3C0]" />
                    )}
                  </TacticalButton>
                </div>

                <p className="sr-only" aria-live="polite">
                  {copied ? "Email address copied to clipboard." : ""}
                </p>
              </div>
            </ComicPanel>

            {/* 2. GitHub Card — entire card clickable */}
            <a
              href={CONTACT_DATA.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block h-full focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#C6A866]"
            >
              <ComicPanel accent="blue" className="h-full bg-[#0D121A]">
                <div className="flex h-full flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between border-b border-[#222E3E] pb-3">
                      <MetadataLabel accent="blue">GITHUB</MetadataLabel>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-4 w-4 text-[#78BCE8]"
                      >
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                      </svg>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-[#F2F4F7]">
                      Source Repositories
                    </h3>
                    <p className="mt-2 font-mono text-xs break-all text-[#AAB3C0]">
                      {CONTACT_DATA.githubLabel}
                    </p>
                  </div>

                  <div className="mt-6">
                    <span className="inline-flex min-h-[44px] w-full items-center justify-between border border-[#2A3749] bg-[#111A24] px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#E6ECF3] transition-colors group-hover:border-[#78BCE8] group-hover:text-[#F2F4F7]">
                      <span>VIEW GITHUB</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#78BCE8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </ComicPanel>
            </a>

            {/* 3. LinkedIn Card — entire card clickable, opens in new tab */}
            <a
              href={CONTACT_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block h-full focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#C6A866]"
            >
              <ComicPanel accent="blue" className="h-full bg-[#0D121A]">
                <div className="flex h-full flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between border-b border-[#222E3E] pb-3">
                      <MetadataLabel accent="blue">LINKEDIN</MetadataLabel>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-4 w-4 text-[#78BCE8]"
                      >
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                      </svg>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-[#F2F4F7]">
                      Professional Network
                    </h3>
                    <p className="mt-2 font-mono text-xs break-all text-[#AAB3C0]">
                      {CONTACT_DATA.linkedinLabel}
                    </p>
                  </div>

                  <div className="mt-6">
                    <span className="inline-flex min-h-[44px] w-full items-center justify-between border border-[#78BCE8]/55 bg-[#78BCE8]/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[#CBE8FA] transition-colors group-hover:border-[#78BCE8] group-hover:bg-[#78BCE8]/20">
                      <span>CONNECT ON LINKEDIN</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </ComicPanel>
            </a>

            {/* 4. Resume Download Card — entire card clickable */}
            <a
              href={CONTACT_DATA.resumeUrl}
              download={CONTACT_DATA.resumeFilename}
              className="group block h-full focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#C6A866]"
            >
              <ComicPanel accent="gold" className="h-full bg-[#0D121A]">
                <div className="flex h-full flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between border-b border-[#222E3E] pb-3">
                      <MetadataLabel accent="gold">RESUME</MetadataLabel>
                      <FileDown
                        className="h-4 w-4 text-[#C6A866]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-[#F2F4F7]">
                      Engineering Dossier
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#AAB3C0]">
                      One-page verified PDF summary of education, projects, and
                      experience.
                    </p>
                  </div>

                  <div className="mt-6">
                    <span className="inline-flex min-h-[44px] w-full items-center justify-between border border-[#C6A866]/75 bg-[#C6A866]/14 px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[#F6E9CB] transition-colors group-hover:border-[#DEC282] group-hover:bg-[#C6A866]/24">
                      <span>DOWNLOAD RESUME</span>
                      <FileDown className="h-3.5 w-3.5 text-[#C6A866]" />
                    </span>
                  </div>
                </div>
              </ComicPanel>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
