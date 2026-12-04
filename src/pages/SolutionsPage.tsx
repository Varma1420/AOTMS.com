import { ArrowRight, ExternalLink } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ProductIcon, SolutionIcon } from "@/components/ProductIcon";
import { SectionHeader } from "@/components/SectionHeader";
import { PRODUCTS, SOLUTIONS_DATA } from "@/data/aotmsData";

export function SolutionsPage() {
  const [selectedId, setSelectedId] = useState<string>(SOLUTIONS_DATA.industries[0].id);
  const selectedIndustry =
    SOLUTIONS_DATA.industries.find((i) => i.id === selectedId) ?? SOLUTIONS_DATA.industries[0];

  const mappedProducts = selectedIndustry.productIds
    .map((pid) => PRODUCTS.find((p) => p.id === pid))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="lg-page-shell pointer-events-auto relative overflow-x-clip bg-[#040711]/72 py-16 backdrop-blur-[2px] sm:py-24">
      <div className="aotms-grid-bg aotms-radial-mask pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow={SOLUTIONS_DATA.eyebrow}
          title={SOLUTIONS_DATA.title}
          description={SOLUTIONS_DATA.description}
        />

        {/* Interactive Industry Selector Blueprint */}
        <div className="glass-panel mt-14 grid gap-6 rounded-3xl p-5 sm:p-8 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-5">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#38BDF8]">
              Select Your Industry
            </p>
            {SOLUTIONS_DATA.industries.map((ind) => {
              const active = ind.id === selectedIndustry.id;
              return (
                <button
                  key={ind.id}
                  id={ind.id}
                  type="button"
                  onClick={() => setSelectedId(ind.id)}
                  className={`flex w-full items-center gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                    active
                      ? "lg-surface-pill border-[#38BDF8]/50 bg-[#0066FF]/15 text-white shadow-[0_0_24px_rgba(0,102,255,0.2)]"
                      : "lg-surface-sub border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/25 hover:bg-white/[0.05]"
                  }`}
                >
                  <span
                    className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${
                      active ? "bg-[#0066FF] text-white" : "bg-slate-900 text-[#38BDF8]"
                    }`}
                  >
                    <SolutionIcon id={ind.id} className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold sm:text-base">{ind.title}</p>
                    <p className="mt-0.5 line-clamp-1 text-xs text-slate-400">
                      {ind.productIds.length} integrated AOTMS solutions
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg-surface-sub flex flex-col justify-between rounded-2xl border border-white/10 bg-[#050914] p-6 lg:col-span-7">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF5A1F]">
                Recommended Architecture
              </span>
              <h2 className="lg-type-heading mt-2 text-2xl font-bold text-white sm:text-3xl">
                {selectedIndustry.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {selectedIndustry.description}
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {mappedProducts.map((prod) => (
                  <div
                    key={prod.id}
                    className="lg-surface-sub rounded-2xl border border-white/10 bg-slate-900/70 p-4 transition-colors hover:border-[#38BDF8]/40"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="flex size-8 items-center justify-center rounded-lg bg-[#0066FF]/20 text-[#38BDF8]">
                          <ProductIcon id={prod.id} className="size-4" />
                        </span>
                        <span className="font-semibold text-white">{prod.name}</span>
                      </div>
                      <span className="font-mono text-[11px] text-slate-500">{prod.number}</span>
                    </div>
                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-slate-400">
                      {prod.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between text-xs">
                      <Link
                        to={`/products/${prod.id}`}
                        className="font-semibold text-[#38BDF8] hover:text-white"
                      >
                        Details →
                      </Link>
                      <a
                        href={prod.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1 text-slate-400 hover:text-white"
                      >
                        Live
                        <ExternalLink className="size-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <p className="text-xs text-slate-400">
                Need a tailored deployment for {selectedIndustry.title}?
              </p>
              <Link
                to="/contact"
                className="btn-cyber lg-btn-cta inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#FB923C] px-5 py-2.5 text-xs font-semibold text-white"
              >
                Book Industry Demo
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
