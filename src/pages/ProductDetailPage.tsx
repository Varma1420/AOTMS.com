import { ArrowLeft, ArrowRight, Check, ExternalLink, Layers, Sparkles } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Prism3DCanvas } from "@/components/Prism3DCanvas";
import { ProductIcon } from "@/components/ProductIcon";
import { PRODUCTS } from "@/data/aotmsData";

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const currentIndex = PRODUCTS.findIndex((p) => p.id === id);
  const product = currentIndex >= 0 ? PRODUCTS[currentIndex] : null;

  if (!product) {
    return (
      <div className="pointer-events-auto mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-5 py-24 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF5A1F]">
          Product Not Found
        </p>
        <h1 className="mt-3 text-3xl font-bold text-white">
          Explore the AOTMS Product Suite
        </h1>
        <p className="mt-3 text-sm text-slate-400">
          Select one of our 6 live business software and automation products below.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0066FF] px-6 py-2.5 text-sm font-semibold text-white"
        >
          View All Products
          <ArrowRight className="size-4" />
        </Link>
      </div>
    );
  }

  const prevProduct = PRODUCTS[(currentIndex - 1 + PRODUCTS.length) % PRODUCTS.length];
  const nextProduct = PRODUCTS[(currentIndex + 1) % PRODUCTS.length];

  return (
    <div className="lg-page-shell pointer-events-auto relative overflow-x-clip bg-[#040711]/72 py-12 backdrop-blur-[2px] sm:py-20">
      <div className="aotms-grid-bg aotms-radial-mask pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-slate-400">
          <Link to="/" className="hover:text-white">
            Home
          </Link>
          <span>/</span>
          <Link to="/products" className="hover:text-white">
            Products
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#38BDF8]">{product.name}</span>
        </nav>

        {/* Product Hero */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="lg-surface-pill lg-type-numeric inline-flex items-center gap-2.5 rounded-full border border-[#38BDF8]/30 bg-[#0066FF]/15 px-3.5 py-1.5 font-mono text-xs text-[#38BDF8]">
              <span>{product.number}</span>
              <span>·</span>
              <span>{product.categoryLabel}</span>
            </div>

            <div className="mt-5 flex items-center gap-4">
              <span className="flex size-14 items-center justify-center rounded-2xl border border-[#38BDF8]/35 bg-[#0066FF]/20 text-[#38BDF8] shadow-[0_0_30px_rgba(0,102,255,0.3)]">
                <ProductIcon id={product.id} className="size-7" />
              </span>
              <div>
                <h1 className="lg-type-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  {product.name}
                </h1>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-slate-400">
                  {product.tagline}
                </p>
              </div>
            </div>

            <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
              {product.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={product.url}
                target="_blank"
                rel="noreferrer noopener"
                className="btn-cyber lg-btn-cta lg-type-label inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-[#0052D4] via-[#0066FF] to-[#38BDF8] px-7 text-sm font-semibold text-white shadow-[0_10px_30px_-6px_rgba(0,102,255,0.65)]"
              >
                Launch Live {product.shortName} Platform
                <ExternalLink className="size-4" />
              </a>

              <Link
                to={`/contact?interest=${product.id}`}
                className="btn-cyber lg-surface-pill lg-type-label inline-flex h-12 items-center gap-2 rounded-full border border-[#FF5A1F]/50 bg-[#FF5A1F]/15 px-7 text-sm font-semibold text-white hover:bg-[#FF5A1F]/25"
              >
                <Sparkles className="size-4 text-[#FF5A1F]" />
                Request {product.shortName} Demo
              </Link>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                Built For Industries
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.industries.map((ind) => (
                  <span
                    key={ind}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1 text-xs font-medium text-slate-200"
                  >
                    {ind}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 3D Framed Real Product Screenshot Stage */}
          <div className="lg:col-span-6">
            <div className="glass-panel relative overflow-hidden rounded-3xl p-3 sm:p-4">
              <div
                aria-hidden="true"
                className="mb-3 h-0.5 w-full rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${product.accentFrom}, ${product.accentTo})`,
                }}
              />
              <div className="lg-image-frame">
                <div className="lg-image-stage aspect-[16/10]">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    className="size-full object-contain"
                  />
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between px-2 font-mono text-[11px] text-slate-400">
                <span className="lg-type-numeric">LIVE PREVIEW · {product.shortName.toUpperCase()}</span>
                <a
                  href={product.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-[#38BDF8] hover:underline"
                >
                  {product.url.replace(/^https?:\/\//, "")}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Core Capabilities Breakdown */}
        <div className="mt-20 border-t border-white/10 pt-16">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#38BDF8]">
                Core Capabilities
              </span>
              <h2 className="lg-type-heading mt-3 text-3xl font-bold text-white">
                What {product.name} Delivers
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Every module in AOTMS {product.shortName} is engineered to simplify daily workflows
                and integrate cleanly with your operations.
              </p>

              <div className="glass-panel mt-6 h-52 overflow-hidden rounded-3xl">
                <Prism3DCanvas />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {product.highlightDetails.map((item, idx) => (
                <div key={item.title} className="glass-panel glass-panel-hover rounded-3xl p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex size-9 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#0066FF]/15 text-[#38BDF8]">
                      <Check className="size-4" />
                    </span>
                    <span className="font-mono text-xs text-slate-500">0{idx + 1}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Prev / Next Product Switcher */}
        <div className="mt-16 grid gap-4 border-t border-white/10 pt-10 sm:grid-cols-2">
          <Link
            to={`/products/${prevProduct.id}`}
            className="glass-panel glass-panel-hover flex items-center justify-between rounded-2xl p-5"
          >
            <div className="flex items-center gap-3">
              <ArrowLeft className="size-5 text-[#38BDF8]" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-slate-400">
                  Previous Product
                </p>
                <p className="text-base font-bold text-white">{prevProduct.name}</p>
              </div>
            </div>
            <span className="font-mono text-xs text-slate-500">{prevProduct.number}</span>
          </Link>

          <Link
            to={`/products/${nextProduct.id}`}
            className="glass-panel glass-panel-hover flex items-center justify-between rounded-2xl p-5"
          >
            <span className="font-mono text-xs text-slate-500">{nextProduct.number}</span>
            <div className="flex items-center gap-3 text-right">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-slate-400">
                  Next Product
                </p>
                <p className="text-base font-bold text-white">{nextProduct.name}</p>
              </div>
              <ArrowRight className="size-5 text-[#FF5A1F]" />
            </div>
          </Link>
        </div>

        {/* Quick Back to Suite */}
        <div className="mt-8 text-center">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white"
          >
            <Layers className="size-4 text-[#38BDF8]" />
            Back to All 6 AOTMS Products
          </Link>
        </div>
      </div>
    </div>
  );
}
