import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, ExternalLink, Menu, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { BrandLogo } from "@/components/BrandLogo";
import { ProductIcon, SolutionIcon } from "@/components/ProductIcon";
import { PRODUCTS, SOLUTIONS_DATA } from "@/data/aotmsData";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"products" | "solutions" | null>(null);
  const closeTimeout = useRef<number | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleOpenMenu = (menu: "products" | "solutions") => {
    if (closeTimeout.current) window.clearTimeout(closeTimeout.current);
    setOpenDropdown(menu);
  };

  const handleCloseMenu = () => {
    closeTimeout.current = window.setTimeout(() => setOpenDropdown(null), 160);
  };

  const goToSection = (sectionId: string) => {
    setMobileOpen(false);
    setOpenDropdown(null);
    if (location.pathname !== "/") {
      navigate(`/#${sectionId}`);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`lg-header sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#040711]/85 shadow-[0_10px_40px_rgba(0,0,0,0.6)] backdrop-blur-2xl"
          : "border-b border-white/5 bg-[#040711]/60 backdrop-blur-xl"
      }`}
    >
      {/* Signature AOTMS dual-tone top spectrum bar */}
      <div
        aria-hidden="true"
        className="h-[2.5px] w-full bg-gradient-to-r from-[#0052D4] via-[#38BDF8] to-[#FF5A1F]"
      />

      <div className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
        <Link
          to="/"
          aria-label="AOTMS Global — Home"
          className="group relative flex shrink-0 items-center outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]/60 rounded-xl"
        >
          <BrandLogo />
        </Link>

        {/* Desktop Navigation Pill */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="lg-nav-capsule flex items-center gap-1 rounded-full border border-transparent bg-slate-900/70 p-1.5 backdrop-blur-xl">
            <li>
              <Link
                to="/"
                className={`lg-type-label rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${
                  location.pathname === "/" && !location.hash
                    ? "bg-white/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                Home
              </Link>
            </li>

            {/* Products Mega Dropdown */}
            <li
              className="relative"
              onMouseEnter={() => handleOpenMenu("products")}
              onMouseLeave={handleCloseMenu}
            >
              <Link
                to="/products"
                onFocus={() => handleOpenMenu("products")}
                className={`lg-type-label inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${
                  location.pathname.startsWith("/products")
                    ? "bg-white/10 text-white"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                Products
                <ChevronDown
                  className={`size-3.5 transition-transform duration-200 ${
                    openDropdown === "products" ? "rotate-180 text-[#38BDF8]" : ""
                  }`}
                />
              </Link>

              <AnimatePresence>
                {openDropdown === "products" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    onMouseEnter={() => handleOpenMenu("products")}
                    onMouseLeave={handleCloseMenu}
                    className="glass-panel lg-dropdown absolute left-1/2 top-full mt-3 w-[640px] -translate-x-1/2 rounded-2xl p-4"
                  >
                    <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#38BDF8]">
                        AOTMS Product Ecosystem (6 Live Platforms)
                      </span>
                      <Link
                        to="/products"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-200 hover:text-[#FF5A1F]"
                      >
                        View All Products
                        <ArrowRight className="size-3.5" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {PRODUCTS.map((product) => (
                        <Link
                          key={product.id}
                          to={`/products/${product.id}`}
                          className="group flex items-start gap-3 rounded-xl border border-transparent p-2.5 transition-all hover:border-white/10 hover:bg-white/[0.04]"
                        >
                          <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#38BDF8]/25 bg-[#0066FF]/15 text-[#38BDF8] transition-colors group-hover:border-[#FF5A1F]/40 group-hover:bg-[#FF5A1F]/15 group-hover:text-[#FF5A1F]">
                            <ProductIcon id={product.id} className="size-4" />
                          </span>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="lg-type-label text-sm font-semibold text-white group-hover:text-[#38BDF8]">
                                {product.name}
                              </span>
                              <span className="lg-type-numeric font-mono text-[10px] text-slate-500">
                                {product.number}
                              </span>
                            </div>
                            <p className="mt-0.5 line-clamp-1 text-xs text-slate-400">
                              {product.tagline}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>

            {/* Solutions Dropdown */}
            <li
              className="relative"
              onMouseEnter={() => handleOpenMenu("solutions")}
              onMouseLeave={handleCloseMenu}
            >
              <Link
                to="/solutions"
                onFocus={() => handleOpenMenu("solutions")}
                className={`lg-type-label inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${
                  location.pathname.startsWith("/solutions")
                    ? "bg-white/10 text-white"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                Solutions
                <ChevronDown
                  className={`size-3.5 transition-transform duration-200 ${
                    openDropdown === "solutions" ? "rotate-180 text-[#38BDF8]" : ""
                  }`}
                />
              </Link>

              <AnimatePresence>
                {openDropdown === "solutions" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    onMouseEnter={() => handleOpenMenu("solutions")}
                    onMouseLeave={handleCloseMenu}
                    className="glass-panel lg-dropdown absolute left-1/2 top-full mt-3 w-[460px] -translate-x-1/2 rounded-2xl p-4"
                  >
                    <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#38BDF8]">
                        Industry Solutions
                      </span>
                      <Link
                        to="/solutions"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-200 hover:text-[#FF5A1F]"
                      >
                        Explore All
                        <ArrowRight className="size-3.5" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-1 gap-1.5">
                      {SOLUTIONS_DATA.industries.map((ind) => (
                        <Link
                          key={ind.id}
                          to={`/solutions#${ind.id}`}
                          className="group flex items-center gap-3 rounded-xl px-3 py-2 transition-colors hover:bg-white/[0.05]"
                        >
                          <SolutionIcon
                            id={ind.id}
                            className="size-4 shrink-0 text-[#38BDF8] group-hover:text-[#FF5A1F]"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-white">{ind.title}</p>
                          </div>
                          <span className="font-mono text-[10px] text-slate-500">
                            {ind.productIds.length} products
                          </span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>

            <li>
              <button
                type="button"
                onClick={() => goToSection("features")}
                className="lg-type-label rounded-full px-3.5 py-1.5 text-sm font-medium text-slate-300 transition-all hover:bg-white/5 hover:text-white"
              >
                Features &amp; Benefits
              </button>
            </li>

            <li>
              <Link
                to="/about"
                className={`lg-type-label rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${
                  location.pathname === "/about"
                    ? "bg-white/10 text-white"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                About
              </Link>
            </li>

            <li>
              <Link
                to="/contact"
                className={`lg-type-label rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${
                  location.pathname === "/contact"
                    ? "bg-white/10 text-white"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/products"
            className="lg-surface-pill lg-type-numeric inline-flex items-center gap-2 rounded-full border border-transparent bg-[#0066FF]/10 px-3.5 py-1.5 font-mono text-xs font-medium text-[#38BDF8] transition-all hover:border-[#38BDF8]/40 hover:bg-[#0066FF]/20"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#38BDF8] opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-[#38BDF8]" />
            </span>
            6 Live Products
          </Link>

          <Link
            to="/contact"
            className="btn-cyber lg-btn-cta lg-type-label inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-r from-[#FF5A1F] via-[#F97316] to-[#FB923C] px-5 text-sm font-semibold text-white shadow-[0_8px_28px_-6px_rgba(255,90,31,0.65)] hover:shadow-[0_12px_32px_-4px_rgba(255,90,31,0.85)]"
          >
            <Sparkles className="size-4" aria-hidden="true" />
            Get a Demo
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          aria-expanded={mobileOpen}
          className="inline-flex size-10 items-center justify-center rounded-xl border border-white/15 bg-slate-900/80 text-white transition-colors hover:border-[#38BDF8]/50 lg:hidden"
        >
          <Menu className="size-5" aria-hidden="true" />
        </button>
      </div>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg-dropdown fixed inset-0 z-50 flex h-dvh flex-col overflow-y-auto bg-[#040711]/98 backdrop-blur-2xl lg:hidden"
          >
            <div
              aria-hidden="true"
              className="h-[2.5px] w-full shrink-0 bg-gradient-to-r from-[#0052D4] via-[#38BDF8] to-[#FF5A1F]"
            />
            <div className="flex h-18 shrink-0 items-center justify-between border-b border-white/10 px-5">
              <Link to="/" onClick={() => setMobileOpen(false)}>
                <BrandLogo compact />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="inline-flex size-10 items-center justify-center rounded-xl border border-white/15 bg-slate-900/80 text-white"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex flex-1 flex-col justify-between px-5 py-6">
              <div className="space-y-6">
                <ul className="space-y-1.5">
                  {[
                    { label: "Home", to: "/" },
                    { label: "Products", to: "/products" },
                    { label: "Solutions", to: "/solutions" },
                    { label: "About AOTMS", to: "/about" },
                    { label: "Contact", to: "/contact" },
                  ].map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 text-base font-semibold text-white transition-colors hover:border-[#38BDF8]/40 hover:bg-[#0066FF]/10"
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="size-4 text-[#38BDF8]" />
                      </Link>
                    </li>
                  ))}
                  <li>
                    <button
                      type="button"
                      onClick={() => goToSection("features")}
                      className="flex w-full items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 text-left text-base font-semibold text-white transition-colors hover:border-[#38BDF8]/40 hover:bg-[#0066FF]/10"
                    >
                      <span>Features &amp; Benefits</span>
                      <ArrowRight className="size-4 text-[#38BDF8]" />
                    </button>
                  </li>
                </ul>

                <div className="glass-panel rounded-2xl p-4">
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                    Product Suite (6)
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {PRODUCTS.map((p) => (
                      <Link
                        key={p.id}
                        to={`/products/${p.id}`}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/80 p-2.5 text-xs font-semibold text-slate-100 hover:border-[#38BDF8]/45"
                      >
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#0066FF]/20 text-[#38BDF8]">
                          <ProductIcon id={p.id} className="size-3.5" />
                        </span>
                        <span className="truncate">{p.shortName}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 pb-4">
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="btn-cyber flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#FB923C] text-sm font-semibold text-white"
                >
                  <Sparkles className="size-4" />
                  Get a Demo
                </Link>
                <a
                  href="https://lms.academyoftechmasters.com/"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 text-xs font-medium text-slate-300"
                >
                  Launch Live LMS Portal
                  <ExternalLink className="size-3.5" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
