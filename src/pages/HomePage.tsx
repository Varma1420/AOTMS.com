import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Check,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { DemoFormCard } from "@/components/DemoFormCard";
import { Hero3DCanvas } from "@/components/Hero3DCanvas";
import { MobileProductStack } from "@/components/MobileProductStack";
import { Prism3DCanvas } from "@/components/Prism3DCanvas";
import { FeatureIcon, SolutionIcon } from "@/components/ProductIcon";
import { SectionHeader } from "@/components/SectionHeader";
import { TiltProductCard } from "@/components/TiltProductCard";
import {
  COMPANY_INFO,
  CONTACT_DATA,
  CUSTOM_SERVICES,
  FEATURES_DATA,
  HERO_DATA,
  PRODUCTS,
  SOLUTIONS_DATA,
  WHY_AOTMS,
} from "@/data/aotmsData";

gsap.registerPlugin(ScrollTrigger);

type CategoryFilter = "all" | "learning" | "automation" | "operations";

export function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [featuredIndex, setFeaturedIndex] = useState(0);

  const filteredProducts =
    activeCategory === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const featuredProduct = PRODUCTS[featuredIndex];

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      // Hero entrance timeline
      gsap.from(".hero-stagger", {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });

      // Hero preview parallax on scroll
      gsap.to(".hero-preview-frame", {
        yPercent: -6,
        scale: 1.02,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Why AOTMS staggered cards
      gsap.from(".why-card-gsap", {
        y: 42,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: "#why",
          start: "top 78%",
          once: true,
        },
      });

      // Solutions stagger
      gsap.from(".solution-card-gsap", {
        y: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: "#solutions",
          start: "top 78%",
          once: true,
        },
      });

      // Features stagger
      gsap.from(".feature-card-gsap", {
        y: 32,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: "#features",
          start: "top 78%",
          once: true,
        },
      });

      // Horizontal scroll-scrubbed ecosystem telemetry strip
      gsap.to(".ecosystem-track-gsap", {
        xPercent: -14,
        ease: "none",
        scrollTrigger: {
          trigger: "#ecosystem-strip",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  // Re-trigger subtle reveal when product filter changes
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(
      ".product-card-gsap",
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.45, stagger: 0.06, ease: "power2.out", clearProps: "transform" }
    );
  }, [activeCategory]);

  return (
    <div ref={pageRef} className="relative overflow-x-clip">
      {/* =========================================================
          1. HERO SECTION — Interactive 3D Atom & Floating Projects Panel
      ========================================================== */}
      <section
        id="hero"
        className="relative z-10 flex min-h-[calc(100vh-4.5rem)] flex-col justify-center pb-16 pt-12 sm:pb-24 sm:pt-16"
      >
        {/* Soft readability veil (reduces automatically at 0% clear glass) */}
        <div
          aria-hidden="true"
          className="lg-hero-veil pointer-events-none absolute inset-x-0 top-0 h-[100vh] bg-[radial-gradient(ellipse_62%_50%_at_50%_32%,rgba(4,7,17,0.72)_0%,rgba(4,7,17,0.22)_68%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-16 h-[420px] w-[420px] rounded-full bg-[#0052D4]/18 blur-[140px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/3 h-[380px] w-[380px] rounded-full bg-[#FF5A1F]/12 blur-[140px]"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <Link
              to="/products"
              className="hero-stagger lg-surface-pill inline-flex items-center gap-2.5 rounded-full border border-white/[0.06] bg-slate-900/80 px-4 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-xl transition-colors hover:border-[#FF5A1F]/40"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5A1F] opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-[#FF5A1F]" />
              </span>
              <span>{HERO_DATA.badge}</span>
            </Link>

            <h1 className="hero-stagger lg-type-heading mt-7 text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]">
              {HERO_DATA.headlineTop}{" "}
              <span className="relative mt-1 inline-block">
                <span className="text-aotms-gradient">{HERO_DATA.headlineAccent}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 420 14"
                  fill="none"
                  className="pointer-events-none mx-auto mt-1.5 h-3 w-[92%]"
                >
                  <path
                    d="M4 10C95 3 285 2 416 10"
                    stroke="url(#hero-underline)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient
                      id="hero-underline"
                      x1="4"
                      y1="10"
                      x2="416"
                      y2="10"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#0052D4" />
                      <stop offset="0.5" stopColor="#38BDF8" />
                      <stop offset="1" stopColor="#FF5A1F" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h1>

            <p className="hero-stagger mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg sm:leading-8">
              {HERO_DATA.descriptionPrefix}{" "}
              <span className="font-semibold text-white">{HERO_DATA.descriptionHighlight}</span>{" "}
              {HERO_DATA.descriptionSuffix}
            </p>

            <div className="hero-stagger mt-8 flex flex-col justify-center gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#products"
                className="btn-cyber lg-btn-cta lg-type-label inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0052D4] via-[#0066FF] to-[#38BDF8] px-7 text-sm font-semibold text-white shadow-[0_12px_34px_-8px_rgba(0,102,255,0.75)]"
              >
                {HERO_DATA.primaryCta}
                <ArrowRight className="size-4" />
              </a>

              <a
                href="#demo-form"
                className="btn-cyber lg-surface-pill lg-type-label inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#FF5A1F]/25 bg-[#FF5A1F]/12 px-7 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-[#FF5A1F]/70 hover:bg-[#FF5A1F]/22"
              >
                <Sparkles className="size-4 text-[#FF5A1F]" />
                {HERO_DATA.secondaryCta}
              </a>
            </div>

            {/* 4 Key Hero Pillars */}
            <div className="hero-stagger mt-9 grid grid-cols-2 justify-center gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
              {HERO_DATA.pillars.map((pillar) => (
                <span
                  key={pillar}
                  className="lg-surface-pill lg-type-label inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.06] bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-300 backdrop-blur-md"
                >
                  <span className="size-1.5 rounded-full bg-[#38BDF8]" />
                  {pillar}
                </span>
              ))}
            </div>
          </div>

          {/* Dedicated Responsive 3D Atom Stage Contained Inside Hero */}
          <div
            data-testid="hero-atom-stage"
            className="hero-stagger relative mx-auto my-3 flex h-[310px] w-full max-w-6xl items-center justify-center overflow-hidden sm:mt-4 sm:mb-2 sm:h-[460px] lg:h-[560px]"
          >
            <Hero3DCanvas />
          </div>

          {/* Floating Glassmorphism Projects Popup + Futuristic Showcase Dashboard */}
          <div className="hero-preview-frame hero-stagger mt-3 sm:mt-6">
            {/* Floating Projects Navigation Popup */}
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-20 mx-auto mb-3.5 w-full max-w-4xl sm:mb-5"
            >
              <nav
                aria-label="Featured products quick selector"
                className="lg-floating-popup flex flex-wrap items-center justify-center gap-1 rounded-2xl border border-transparent bg-[#060C1E]/82 p-1.5 shadow-[0_18px_48px_-12px_rgba(0,102,255,0.48),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-2xl sm:gap-1.5 sm:rounded-full sm:px-2.5 sm:py-2"
              >
                {PRODUCTS.map((p, idx) => {
                  const active = idx === featuredIndex;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setFeaturedIndex(idx)}
                      aria-pressed={active}
                      className={`relative inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] transition-all duration-200 sm:px-3.5 sm:py-2 sm:text-xs ${
                        active
                          ? "text-white"
                          : "text-slate-300 hover:bg-[#38BDF8]/12 hover:text-white hover:shadow-[0_0_18px_rgba(56,189,248,0.28)]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="hero-floating-project-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-[#0052D4] via-[#0066FF] to-[#38BDF8] shadow-[0_0_24px_rgba(0,102,255,0.75)]"
                        />
                      )}
                      <span className="lg-type-numeric relative z-10 opacity-75">{p.number}</span>
                      <span className="lg-type-label relative z-10 font-semibold">{p.shortName}</span>
                    </button>
                  );
                })}
              </nav>
            </motion.div>

            {/* Futuristic Product Showcase Dashboard */}
            <div className="glass-panel overflow-hidden rounded-3xl border border-transparent p-1.5 shadow-[0_28px_80px_-20px_rgba(0,0,0,0.85)] sm:p-3">
              {/* Showcase Top Action Bar */}
              <div className="flex items-center justify-between gap-2 border-b border-white/[0.04] px-2.5 py-2 sm:px-4 sm:py-2.5">
                <div className="lg-type-numeric flex min-w-0 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400 sm:tracking-[0.16em]">
                  <span className="size-2 shrink-0 rounded-full bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]" />
                  <span className="truncate">
                    {featuredProduct.number} · {featuredProduct.categoryLabel}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                  <Link
                    to={`/products/${featuredProduct.id}`}
                    className="lg-surface-pill lg-type-label inline-flex items-center gap-1 rounded-full border border-white/[0.07] bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200 transition-colors hover:border-[#38BDF8]/40 hover:text-white sm:px-3.5 sm:py-1.5 sm:text-xs"
                  >
                    Specs
                    <ArrowRight className="size-3" />
                  </Link>
                  <a
                    href={featuredProduct.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="lg-surface-pill lg-type-label inline-flex items-center gap-1 rounded-full bg-[#FF5A1F]/15 px-2.5 py-1 text-[11px] font-medium text-[#FB923C] transition-colors hover:bg-[#FF5A1F]/25 sm:px-3.5 sm:py-1.5 sm:text-xs"
                  >
                    Open Live
                    <ExternalLink className="size-3" />
                  </a>
                </div>
              </div>

              {/* Active Product Visual Showcase with Smooth Switch Transition */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={featuredProduct.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="lg-surface-sub relative mt-1.5 grid items-center gap-3.5 overflow-hidden rounded-2xl bg-[#050914]/65 p-3 sm:mt-2 sm:gap-5 sm:p-6 lg:grid-cols-12 lg:gap-6"
                >
                  <div className="lg:col-span-5">
                    <span className="lg-type-numeric hidden font-mono text-xs uppercase tracking-[0.18em] text-[#38BDF8] lg:inline-block">
                      {featuredProduct.number} · {featuredProduct.categoryLabel}
                    </span>
                    <h2 className="lg-type-heading text-xl font-bold text-white sm:text-3xl lg:mt-2">
                      {featuredProduct.name}
                    </h2>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-slate-300 sm:mt-3 sm:text-sm">
                      {featuredProduct.description}
                    </p>
                    <ul className="mt-3 grid grid-cols-2 gap-x-2.5 gap-y-1.5 sm:mt-5 sm:gap-2">
                      {featuredProduct.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-1.5 text-[11px] leading-snug text-slate-300 sm:items-center sm:gap-2 sm:text-xs"
                        >
                          <Check className="mt-0.5 size-3 shrink-0 text-[#38BDF8] sm:mt-0 sm:size-3.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-7">
                    <div className="lg-image-frame">
                      <div className="lg-image-stage aspect-[16/10] sm:aspect-[16/9]">
                        <img
                          src={featuredProduct.image}
                          alt={featuredProduct.imageAlt}
                          className="size-full object-contain transition-all duration-500"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. WHY AOTMS — 3D Holographic Core & 4 Pillars
      ========================================================== */}
      <section id="why" className="pointer-events-auto relative z-10 scroll-mt-20 py-20 sm:py-28">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5">
              <SectionHeader
                align="left"
                eyebrow={WHY_AOTMS.eyebrow}
                title={WHY_AOTMS.title}
                description={WHY_AOTMS.description}
              />

              {/* 3D Interactive Neural Core */}
              <div className="glass-panel relative mt-8 flex h-72 items-center justify-center overflow-hidden rounded-3xl border border-white/[0.05] bg-[#050A18]/90 sm:h-80">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 size-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0066FF]/15 blur-3xl"
                />
                <Prism3DCanvas />
                <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                  <span>AOTMS Neural Core</span>
                  <span className="text-[#38BDF8]">4 Pillars Synced</span>
                </div>
              </div>

              <div className="mt-6">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#38BDF8] hover:text-white"
                >
                  Read More About AOTMS Global
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>

            <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:col-span-7">
              {WHY_AOTMS.pillars.map((pillar) => (
                <div
                  key={pillar.id}
                  className="why-card-gsap glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="lg-type-numeric font-mono text-xs font-semibold text-[#FF5A1F]">
                      {pillar.number}
                    </span>
                    <span className="lg-surface-pill lg-type-numeric rounded-full border border-transparent bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] text-slate-400">
                      {pillar.metric}
                    </span>
                  </div>
                  <h3 className="lg-type-heading mt-6 text-xl font-bold tracking-tight text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          3. OUR PRODUCTS — Filterable 3D Tilt Showcase
      ========================================================== */}
      <section
        id="products"
        className="pointer-events-auto relative z-10 scroll-mt-20 py-20 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-80 w-[720px] -translate-x-1/2 rounded-full bg-[#0066FF]/12 blur-[140px]"
        />

        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
          <SectionHeader
            eyebrow="Our Products"
            title="Powerful Products. Smarter Possibilities."
            description="Explore our range of technology solutions designed to simplify operations, automate workflows and empower business growth."
          />

          {/* Product Category Tabs */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {(
              [
                { id: "all", label: "All 6 Products" },
                { id: "learning", label: "Education & LMS" },
                { id: "automation", label: "AI & Communication" },
                { id: "operations", label: "CRM, Auction & ERP" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`lg-type-label rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  activeCategory === tab.id
                    ? "lg-btn-cta bg-gradient-to-r from-[#0052D4] to-[#0066FF] text-white shadow-[0_0_24px_rgba(0,102,255,0.45)]"
                    : "lg-surface-pill border border-white/[0.06] bg-slate-900/60 text-slate-300 hover:border-[#38BDF8]/40 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-8 md:hidden">
            <MobileProductStack products={filteredProducts} />
          </div>

          <div className="mt-12 hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <TiltProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Custom Services Banner (Preserved from AOTMS Demo Options: 3D Website Designing & AI Chatbots) */}
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {CUSTOM_SERVICES.map((service) => (
              <div
                key={service.id}
                className="glass-panel glass-panel-hover flex flex-col justify-between rounded-3xl p-6 sm:p-7"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF5A1F]">
                    Specialized Digital Service
                  </span>
                  <h3 className="lg-type-heading mt-2 text-xl font-bold text-white">{service.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {service.description}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {service.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-slate-300"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={`/contact?interest=${service.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] hover:text-white"
                  >
                    Enquire Now
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          3.5 HORIZONTAL SCROLL-SCRUBBED ECOSYSTEM TELEMETRY STRIP
      ========================================================== */}
      <section
        id="ecosystem-strip"
        aria-label="Connected AOTMS Ecosystem"
        className="pointer-events-auto relative z-10 overflow-hidden py-10"
      >
        <div className="ecosystem-track-gsap flex w-max items-center gap-4 px-5">
          {[...PRODUCTS, ...PRODUCTS].map((prod, idx) => (
            <Link
              key={`${prod.id}-${idx}`}
              to={`/products/${prod.id}`}
              className="glass-panel flex items-center gap-4 rounded-2xl px-5 py-3.5 transition-colors hover:border-[#38BDF8]/45"
            >
              <span className="lg-type-numeric font-mono text-xs font-bold text-[#FF5A1F]">{prod.number}</span>
              <span className="lg-type-label text-sm font-bold text-white">{prod.name}</span>
              <span className="text-xs text-slate-400">· {prod.tagline}</span>
              <ArrowRight className="size-3.5 text-[#38BDF8]" />
            </Link>
          ))}
        </div>
      </section>

      {/* =========================================================
          4. SOLUTIONS FOR EVERY INDUSTRY
      ========================================================== */}
      <section id="solutions" className="pointer-events-auto relative z-10 scroll-mt-20 py-20 sm:py-28">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <SectionHeader
            eyebrow={SOLUTIONS_DATA.eyebrow}
            title={SOLUTIONS_DATA.title}
            description={SOLUTIONS_DATA.description}
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS_DATA.industries.map((ind) => (
              <div
                key={ind.id}
                className="solution-card-gsap glass-panel glass-panel-hover flex h-full flex-col rounded-3xl p-6 sm:p-7"
              >
                <span className="flex size-12 items-center justify-center rounded-2xl border border-[#38BDF8]/25 bg-[#0066FF]/15 text-[#38BDF8]">
                  <SolutionIcon id={ind.id} className="size-6" />
                </span>
                <h3 className="lg-type-heading mt-6 text-lg font-bold tracking-tight text-white">
                  {ind.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{ind.description}</p>

                <div className="mt-auto pt-6">
                  <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                    Recommended Stack
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {ind.productIds.map((pid) => {
                      const prod = PRODUCTS.find((p) => p.id === pid);
                      if (!prod) return null;
                      return (
                        <Link
                          key={pid}
                          to={`/products/${prod.id}`}
                          className="lg-surface-pill rounded-full border border-transparent bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-[#38BDF8]/35 hover:bg-[#0066FF]/20 hover:text-white"
                        >
                          {prod.shortName}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/solutions"
              className="lg-surface-pill lg-type-label inline-flex items-center gap-2 rounded-full border border-white/[0.06] bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:border-[#38BDF8]/40 hover:bg-[#0066FF]/15"
            >
              Explore All Industry Blueprints
              <ArrowRight className="size-4 text-[#38BDF8]" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================
          5. FEATURES & BENEFITS
      ========================================================== */}
      <section
        id="features"
        className="pointer-events-auto relative z-10 scroll-mt-20 py-20 sm:py-28"
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <SectionHeader
            eyebrow={FEATURES_DATA.eyebrow}
            title={FEATURES_DATA.title}
            description={FEATURES_DATA.description}
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES_DATA.items.map((feat) => (
              <div
                key={feat.id}
                className="feature-card-gsap glass-panel glass-panel-hover group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-6 top-0 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent transition-transform duration-500 group-hover:scale-x-100"
                />
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#38BDF8] transition-colors group-hover:border-[#FF5A1F]/40 group-hover:bg-[#FF5A1F]/15 group-hover:text-[#FF5A1F]">
                    <FeatureIcon id={feat.id} className="size-5" />
                  </span>
                  <span className="lg-type-numeric font-mono text-[10px] tracking-[0.16em] text-slate-500">
                    {feat.tag}
                  </span>
                </div>
                <h3 className="lg-type-heading mt-6 text-lg font-bold tracking-tight text-white">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          6. CONTACT & DEMO REQUEST
      ========================================================== */}
      <section id="contact" className="pointer-events-auto relative z-10 scroll-mt-20 py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-[#FF5A1F]/12 blur-[130px]"
        />

        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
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
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
                <a
                  href={COMPANY_INFO.emailHref}
                  className="glass-panel glass-panel-hover flex items-center gap-3 rounded-2xl p-4"
                >
                  <Mail className="size-5 shrink-0 text-[#38BDF8]" />
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                      Email
                    </p>
                    <p className="truncate text-sm font-semibold text-white">
                      {COMPANY_INFO.email}
                    </p>
                  </div>
                </a>

                <a
                  href={COMPANY_INFO.phoneHref}
                  className="glass-panel glass-panel-hover flex items-center gap-3 rounded-2xl p-4"
                >
                  <Phone className="size-5 shrink-0 text-[#FF5A1F]" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                      Phone
                    </p>
                    <p className="text-sm font-semibold text-white">{COMPANY_INFO.phone}</p>
                  </div>
                </a>
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                <MapPin className="size-4 text-[#38BDF8]" />
                <span>{COMPANY_INFO.regionNote}</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <DemoFormCard />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
