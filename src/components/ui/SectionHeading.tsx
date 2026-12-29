import { MetadataLabel } from "./MetadataLabel";

interface SectionHeadingProps {
  code: string;
  title: string;
  description?: string;
  headingId?: string;
}

export function SectionHeading({
  code,
  title,
  description,
  headingId,
}: SectionHeadingProps) {
  return (
    <div className="mb-8 md:mb-10">
      <div className="mb-3 flex items-center gap-4">
        <span className="inline-flex items-center border border-[#C6A866]/45 bg-[#111A24] px-2.5 py-1">
          <MetadataLabel accent="gold">{code}</MetadataLabel>
        </span>
        <span
          className="h-px flex-1 bg-gradient-to-r from-[#C6A866]/45 via-[#243244] to-transparent"
          aria-hidden="true"
        />
      </div>
      <div className="grid gap-3 md:grid-cols-12 md:items-end">
        <h2
          id={headingId}
          className="font-display text-3xl font-bold tracking-tight text-[#F2F4F7] sm:text-4xl md:col-span-7 lg:text-[2.65rem]"
        >
          {title}
        </h2>
        {description ? (
          <p className="text-[15.5px] leading-relaxed text-[#AAB3C0] md:col-span-5">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
