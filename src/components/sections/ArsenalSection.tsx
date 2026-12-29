import { Code2, Database, Eye, Server, Wrench } from "lucide-react";
import { ARSENAL_MODULES, type ArsenalIconKind } from "@/data/portfolio";
import { Reveal } from "@/components/motion/Reveal";
import { ComicPanel } from "@/components/ui/ComicPanel";
import { MetadataLabel } from "@/components/ui/MetadataLabel";
import { SectionHeading } from "@/components/ui/SectionHeading";

const MODULE_ICONS: Record<ArsenalIconKind, typeof Code2> = {
  languages: Code2,
  backend: Server,
  vision: Eye,
  infra: Database,
  tools: Wrench,
};

export function ArsenalSection() {
  return (
    <section
      id="arsenal"
      aria-labelledby="arsenal-heading"
      className="blueprint-grid relative border-b border-[#1E2836] bg-[#090D13] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHeading
          code="ACT 02 // THE ARSENAL"
          title="Technical Capabilities & Stack"
          description="Languages, backend frameworks, vision models, databases, and engineering tooling applied across coursework, internships, and research."
          headingId="arsenal-heading"
        />

        <div className="grid gap-5 lg:grid-cols-12">
          {ARSENAL_MODULES.map((mod, index) => {
            const Icon = MODULE_ICONS[mod.icon];
            const spanClass = index < 3 ? "lg:col-span-4" : "lg:col-span-6";

            return (
              <Reveal key={mod.id} delay={index * 0.04} className={spanClass}>
                <ComicPanel
                  accent={index % 2 === 0 ? "gold" : "blue"}
                  className="h-full bg-[#0D121A]"
                >
                  <article className="flex h-full flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex items-center justify-between border-b border-[#222E3E] pb-3">
                        <MetadataLabel
                          accent={index % 2 === 0 ? "gold" : "blue"}
                        >
                          {mod.code}
                        </MetadataLabel>
                        <span className="flex h-8 w-8 items-center justify-center border border-[#243244] bg-[#111A24] text-[#C6A866]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-xl font-bold text-[#F2F4F7]">
                        {mod.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#AAB3C0]">
                        {mod.description}
                      </p>
                    </div>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {mod.items.map((item) => (
                        <li
                          key={item}
                          className="border border-[#263446] bg-[#111A24] px-3 py-1.5 font-mono text-xs font-medium text-[#F2F4F7] transition-colors group-hover/panel:border-[#C6A866]/35"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                </ComicPanel>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
