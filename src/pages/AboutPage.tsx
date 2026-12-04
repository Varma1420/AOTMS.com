import { ArrowRight, Check, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { BrandLogo } from "@/components/BrandLogo";
import { Prism3DCanvas } from "@/components/Prism3DCanvas";
import { FeatureIcon } from "@/components/ProductIcon";
import { SectionHeader } from "@/components/SectionHeader";
import {
  COMPANY_INFO,
  FEATURES_DATA,
  PRODUCTS,
  WHY_AOTMS,
} from "@/data/aotmsData";

export function AboutPage() {
  return (
    <div className="lg-page-shell pointer-events-auto relative overflow-x-clip bg-[#040711]/72 py-16 backdrop-blur-[2px] sm:py-24">
      <div className="aotms-grid-bg aotms-radial-mask pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        {/* Company Introduction */}
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-6">
              <BrandLogo />
            </div>
            <SectionHeader
              align="left"
              eyebrow="About AOTMS Global"
              title={WHY_AOTMS.title}
              description={COMPANY_INFO.metaDescription}
            />
            <p className="mt-5 text-base leading-relaxed text-slate-300">
              {WHY_AOTMS.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/products"
                className="btn-cyber lg-btn-cta inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#0052D4] to-[#0066FF] px-6 text-sm font-semibold text-white"
              >
                Explore 6 Live Products
                <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/contact"
                className="lg-surface-pill inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white hover:border-[#38BDF8]/50"
              >
                Talk to Our Team
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="glass-panel relative flex h-80 flex-col justify-between overflow-hidden rounded-3xl p-6">
              <div className="h-52">
                <Prism3DCanvas />
              </div>
              <div className="border-t border-white/10 pt-4 text-xs text-slate-300">
                <p className="font-mono uppercase tracking-[0.16em] text-[#38BDF8]">
                  {COMPANY_INFO.legalName}
                </p>
                <div className="mt-2 flex flex-wrap gap-4 text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-3.5 text-[#38BDF8]" />
                    {COMPANY_INFO.regionNote}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="size-3.5 text-[#38BDF8]" />
                    {COMPANY_INFO.email}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="size-3.5 text-[#FF5A1F]" />
                    {COMPANY_INFO.phone}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Why AOTMS 4 Pillars */}
        <div className="mt-20 border-t border-white/10 pt-16">
          <SectionHeader
            eyebrow={WHY_AOTMS.eyebrow}
            title="Four Core Engineering Pillars"
            description="Built to simplify operations across education, sales, communication, sports auctions, and enterprise workflows."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_AOTMS.pillars.map((p) => (
              <div key={p.id} className="glass-panel glass-panel-hover rounded-3xl p-6">
                <span className="font-mono text-xs font-semibold text-[#FF5A1F]">{p.number}</span>
                <h3 className="lg-type-heading mt-4 text-lg font-bold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Features & Ecosystem Snapshot */}
        <div className="mt-20 border-t border-white/10 pt-16">
          <SectionHeader
            eyebrow={FEATURES_DATA.eyebrow}
            title={FEATURES_DATA.title}
            description={FEATURES_DATA.description}
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES_DATA.items.map((feat) => (
              <div key={feat.id} className="glass-panel rounded-3xl p-6">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-[#0066FF]/15 text-[#38BDF8]">
                    <FeatureIcon id={feat.id} className="size-5" />
                  </span>
                  <h3 className="lg-type-heading text-base font-bold text-white">{feat.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{feat.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* All 6 Live Platforms List */}
        <div className="glass-panel mt-16 rounded-3xl p-7 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#38BDF8]">
                Connected Suite
              </p>
              <h3 className="mt-1 text-2xl font-bold text-white">
                6 Live Products Under One Roof
              </h3>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF5A1F] hover:text-white"
            >
              Browse All Products
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((prod) => (
              <Link
                key={prod.id}
                to={`/products/${prod.id}`}
                className="lg-surface-sub flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-[#38BDF8]/40"
              >
                <Check className="size-4 shrink-0 text-[#38BDF8]" />
                <div>
                  <p className="text-sm font-bold text-white">{prod.name}</p>
                  <p className="text-xs text-slate-400">{prod.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
