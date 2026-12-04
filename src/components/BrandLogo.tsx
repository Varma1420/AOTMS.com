import { COMPANY_INFO } from "@/data/aotmsData";

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
}

export function BrandLogo({ className = "", compact = false }: BrandLogoProps) {
  return (
    <span
      className={`group relative inline-flex items-center rounded-xl border border-white/15 bg-white/95 px-2.5 py-1.5 shadow-[0_0_28px_rgba(0,102,255,0.22)] transition-all duration-300 group-hover:border-[#38BDF8]/50 group-hover:shadow-[0_0_32px_rgba(56,189,248,0.35)] ${className}`}
    >
      <img
        src={COMPANY_INFO.logoPath}
        alt={COMPANY_INFO.legalName}
        width={738}
        height={195}
        className={compact ? "h-7 w-auto sm:h-8" : "h-8 w-auto sm:h-9"}
      />
    </span>
  );
}
