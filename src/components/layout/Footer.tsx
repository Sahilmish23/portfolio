import { CONTACT_DATA, SITE_METADATA } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-[#1E2836] bg-[#07090D] py-8">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-4 px-5 text-xs text-[#AAB3C0] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono uppercase tracking-[0.14em]">
          <span className="text-[#C6A866]">{SITE_METADATA.brandLabel}</span>
          <span aria-hidden="true" className="text-[#334155]">
            {"//"}
          </span>
          <span className="text-[#F2F4F7]">Sahil Mishra</span>
        </div>

        <nav
          aria-label="Footer contact links"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs tracking-[0.08em]"
        >
          <a
            href={`mailto:${CONTACT_DATA.email}`}
            className="text-[#AAB3C0] transition-colors hover:text-[#C6A866]"
          >
            {CONTACT_DATA.email}
          </a>
          <a
            href={CONTACT_DATA.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#AAB3C0] transition-colors hover:text-[#78BCE8]"
          >
            GitHub
          </a>
          <a
            href={CONTACT_DATA.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#AAB3C0] transition-colors hover:text-[#78BCE8]"
          >
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}
