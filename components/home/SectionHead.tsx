export function SectionHead({
  headingId,
  index,
  eyebrow,
  title,
  lead,
}: {
  headingId: string;
  index: string;
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <div className="mb-11 md:mb-14">
      <div className="font-label mb-4 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-accent-deep">
        <span aria-hidden className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
        {index} — {eyebrow}
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-[1fr_auto] md:items-end md:gap-12">
        <h2 id={headingId} className="max-w-3xl text-[2rem] font-bold leading-[1.04] tracking-[-0.03em] text-ink md:text-[2.9rem] lg:text-[3.15rem]">
          {title}
        </h2>
        {lead ? (
          <p className="max-w-md text-[15px] leading-[1.6] text-muted md:justify-self-end md:pb-1.5">
            {lead}
          </p>
        ) : null}
      </div>
    </div>
  );
}
