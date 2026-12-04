import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AppearanceStudio } from "@/components/AppearanceStudio";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Preloader } from "@/components/Preloader";
import { AppearanceProvider } from "@/context/AppearanceContext";
import { AboutPage } from "@/pages/AboutPage";
import { ContactPage } from "@/pages/ContactPage";
import { HomePage } from "@/pages/HomePage";
import { ProductDetailPage } from "@/pages/ProductDetailPage";
import { ProductsPage } from "@/pages/ProductsPage";
import { SolutionsPage } from "@/pages/SolutionsPage";

gsap.registerPlugin(ScrollTrigger);

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 120);
      return;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductDetailPage />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <AppearanceProvider>
      <BrowserRouter>
        {!loaded && <Preloader onComplete={() => setLoaded(true)} />}
        <ScrollManager />
        <div className="relative flex min-h-screen flex-col bg-[#040711] text-slate-100">
          {/* Global dark navy & black ambient atmosphere + subtle quantum particles */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#040711]"
          >
            <div className="aotms-grid-bg aotms-radial-mask absolute inset-0 opacity-65" />
            <div className="absolute -left-40 top-0 h-[520px] w-[520px] rounded-full bg-[#0052D4]/18 blur-[150px]" />
            <div className="absolute -right-32 top-1/3 h-[460px] w-[460px] rounded-full bg-[#FF5A1F]/14 blur-[150px]" />
            <div className="absolute bottom-12 left-1/3 h-[380px] w-[380px] rounded-full bg-[#38BDF8]/12 blur-[140px]" />
            {/* Subtle ambient background particle dots visible through 0% clear glass */}
            {[
              "left-[10%] top-[18%] bg-[#38BDF8]",
              "left-[22%] top-[62%] bg-[#0066FF]",
              "left-[36%] top-[28%] bg-[#FF5A1F]",
              "left-[52%] top-[74%] bg-[#38BDF8]",
              "left-[68%] top-[22%] bg-[#38BDF8]",
              "left-[80%] top-[54%] bg-[#FF5A1F]",
              "left-[88%] top-[16%] bg-[#0066FF]",
              "left-[15%] top-[85%] bg-[#38BDF8]",
              "left-[74%] top-[82%] bg-[#0066FF]",
            ].map((cls, i) => (
              <span
                key={i}
                className={`absolute size-1.5 rounded-full opacity-55 shadow-[0_0_10px_currentColor] ${cls}`}
              />
            ))}
          </div>
          <Navbar />
          <main id="main" className="relative z-10 flex-1">
            <AnimatedRoutes />
          </main>
          <div className="relative z-10">
            <Footer />
          </div>
          <AppearanceStudio />
        </div>
      </BrowserRouter>
    </AppearanceProvider>
  );
}

export default App;
