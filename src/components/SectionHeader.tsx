interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeaderProps) {
  const isLeft = align === "left";
  return (
    <div className={isLeft ? "max-w-2xl text-left" : "mx-auto max-w-3xl text-center"}>
      <div
        className={`lg-surface-pill lg-type-numeric inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/25 bg-[#0066FF]/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#38BDF8] ${
          isLeft ? "" : "mx-auto"
        }`}
      >
        <span className="size-1.5 rounded-full bg-[#FF5A1F]" />
        {eyebrow}
      </div>
      <h2 className="lg-type-heading mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.12]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
