import { Check, Mail, MapPin, Phone } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { DemoFormCard } from "@/components/DemoFormCard";
import { SectionHeader } from "@/components/SectionHeader";
import { COMPANY_INFO, CONTACT_DATA } from "@/data/aotmsData";

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialInterest = searchParams.get("interest") || "not-sure";

  return (
    <div className="lg-page-shell pointer-events-auto relative overflow-x-clip bg-[#040711]/72 py-16 backdrop-blur-[2px] sm:py-24">
      <div className="aotms-grid-bg aotms-radial-mask pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              align="left"
              eyebrow={CONTACT_DATA.eyebrow}
              title={CONTACT_DATA.title}
              description={CONTACT_DATA.description}
            />

            <ul className="mt-7 space-y-3">
              {CONTACT_DATA.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-sm text-slate-300">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-[#38BDF8]/40 bg-[#0066FF]/20 text-[#38BDF8]">
                    <Check className="size-3" />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 space-y-3 border-t border-white/10 pt-6">
              <a
                href={COMPANY_INFO.emailHref}
                className="glass-panel glass-panel-hover flex items-center gap-4 rounded-2xl p-4"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-[#0066FF]/20 text-[#38BDF8]">
                  <Mail className="size-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                    Official Email
                  </p>
                  <p className="text-sm font-semibold text-white">{COMPANY_INFO.email}</p>
                </div>
              </a>

              <a
                href={COMPANY_INFO.phoneHref}
                className="glass-panel glass-panel-hover flex items-center gap-4 rounded-2xl p-4"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-[#FF5A1F]/20 text-[#FF5A1F]">
                  <Phone className="size-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                    Direct Phone
                  </p>
                  <p className="text-sm font-semibold text-white">{COMPANY_INFO.phone}</p>
                </div>
              </a>

              <div className="glass-panel flex items-center gap-4 rounded-2xl p-4">
                <span className="flex size-10 items-center justify-center rounded-xl bg-[#38BDF8]/15 text-[#38BDF8]">
                  <MapPin className="size-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                    Region
                  </p>
                  <p className="text-sm font-semibold text-white">{COMPANY_INFO.regionNote}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DemoFormCard defaultInterest={initialInterest} />
          </div>
        </div>
      </div>
    </div>
  );
}
