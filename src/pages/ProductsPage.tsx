import { ArrowRight, Sparkles } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { MobileProductStack } from "@/components/MobileProductStack";
import { SectionHeader } from "@/components/SectionHeader";
import { TiltProductCard } from "@/components/TiltProductCard";
import { CUSTOM_SERVICES, PRODUCTS } from "@/data/aotmsData";

type Filter = "all" | "learning" | "automation" | "operations";

export function ProductsPage() {
  const [filter, setFilter] = useState<Filter>("all");

  const items = filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  return (
    <div className="lg-page-shell pointer-events-auto relative overflow-x-clip bg-[#040711]/72 py-16 backdrop-blur-[2px] sm:py-24">
      <div className="aotms-grid-bg aotms-radial-mask pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="AOTMS Product Suite"
          title="6 Live Business Software & Automation Products"
          description="Explore our range of technology solutions designed to simplify operations, automate workflows and empower business growth."
        />

        {/* Category Filter Pills */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {(
            [
              { id: "all", label: "All 6 Products" },
              { id: "learning", label: "Learning & Education (LMS)" },
              { id: "automation", label: "AI & Messaging (WhatsApp, AI Calling)" },
              { id: "operations", label: "Operations & Events (CRM, Auction, ERP)" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                filter === tab.id
                  ? "lg-btn-cta bg-gradient-to-r from-[#0052D4] to-[#0066FF] text-white shadow-[0_0_24px_rgba(0,102,255,0.45)]"
                  : "lg-surface-pill border border-white/12 bg-slate-900/70 text-slate-300 hover:border-[#38BDF8]/40 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Mobile Scroll-Driven Stack */}
        <div className="mt-8 md:hidden">
          <MobileProductStack products={items} />
        </div>

        {/* Product Grid (Tablet & Desktop) */}
        <div className="mt-12 hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
          {items.map((product) => (
            <TiltProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Custom Digital Solutions (3D Website Designing & AI Chatbots) */}
        <div className="mt-20 border-t border-white/10 pt-16">
          <SectionHeader
            eyebrow="Custom Digital Capabilities"
            title="Tailored Web & Conversational AI Engineering"
            description="Beyond our 6 flagship platforms, AOTMS Global delivers bespoke digital experiences and conversational AI deployments."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {CUSTOM_SERVICES.map((service) => (
              <div key={service.id} className="glass-panel glass-panel-hover rounded-3xl p-7">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#FF5A1F]">
                  <Sparkles className="size-3.5" />
                  Specialized Service
                </div>
                <h3 className="lg-type-heading mt-3 text-2xl font-bold text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {service.description}
                </p>
                <ul className="mt-5 space-y-2">
                  {service.capabilities.map((cap) => (
                    <li key={cap} className="flex items-center gap-2.5 text-sm text-slate-300">
                      <span className="size-1.5 rounded-full bg-[#38BDF8]" />
                      {cap}
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/contact?interest=${service.id}`}
                  className="lg-surface-pill mt-6 inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/40 bg-[#0066FF]/15 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#0066FF]/30"
                >
                  Request {service.title} Walkthrough
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
