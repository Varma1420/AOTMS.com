import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { COMPANY_INFO } from "@/data/aotmsData";

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setProgress(100);
      setExiting(true);
      const t = window.setTimeout(onComplete, 120);
      return () => window.clearTimeout(t);
    }

    const duration = 1250;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Smooth easeOutQuart curve
      const eased = 1 - Math.pow(1 - ratio, 4);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setExiting(true);
          window.setTimeout(onComplete, 480);
        }, 180);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [onComplete]);

  const handleSkip = () => {
    setProgress(100);
    setExiting(true);
    window.setTimeout(onComplete, 260);
  };

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="aotms-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, filter: "blur(10px)" }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#040711] px-6"
          role="status"
          aria-label="Loading AOTMS Global"
        >
          {/* Ambient glow & grid */}
          <div className="aotms-grid-bg aotms-radial-mask pointer-events-none absolute inset-0 opacity-70" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0066FF]/20 blur-[110px]" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[240px] w-[240px] -translate-x-1/3 -translate-y-1/3 rounded-full bg-[#FF5A1F]/18 blur-[95px]" />

          {/* Floating glowing particles */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {[
              "left-[18%] top-[28%] bg-[#38BDF8]",
              "left-[78%] top-[24%] bg-[#FF5A1F]",
              "left-[24%] top-[72%] bg-[#0066FF]",
              "left-[72%] top-[76%] bg-[#38BDF8]",
              "left-[50%] top-[16%] bg-[#FB923C]",
            ].map((pos, idx) => (
              <motion.span
                key={idx}
                className={`absolute size-1.5 rounded-full ${pos} shadow-[0_0_12px_currentColor]`}
                animate={{
                  y: [-10, 12, -10],
                  opacity: [0.3, 0.95, 0.3],
                  scale: [0.85, 1.3, 0.85],
                }}
                transition={{
                  duration: 2.6 + idx * 0.35,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>

          {/* Central Orbital Emblem + Original Company Logo */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="relative flex size-32 items-center justify-center sm:size-36">
              {/* Outer spinning gradient ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-dashed border-[#38BDF8]/40"
              />
              {/* Counter-rotating segmented arc */}
              <motion.svg
                viewBox="0 0 120 120"
                className="absolute inset-1.5 size-[calc(100%-12px)]"
                animate={{ rotate: -360 }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "linear" }}
              >
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="url(#preloader-ring)"
                  strokeWidth="2.5"
                  strokeDasharray="110 230"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="preloader-ring" x1="0" y1="0" x2="120" y2="120">
                    <stop offset="0%" stopColor="#0066FF" />
                    <stop offset="50%" stopColor="#38BDF8" />
                    <stop offset="100%" stopColor="#FF5A1F" />
                  </linearGradient>
                </defs>
              </motion.svg>

              {/* Original AOTMS icon emblem */}
              <motion.div
                initial={{ scale: 0.78, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex size-20 items-center justify-center rounded-full border border-white/20 bg-white p-2.5 shadow-[0_0_40px_rgba(0,102,255,0.45)]"
              >
                <img
                  src={COMPANY_INFO.iconPath}
                  alt={COMPANY_INFO.brandName}
                  className="size-full object-contain"
                />
              </motion.div>
            </div>

            {/* Original AOTMS Global Wordmark Logo */}
            <motion.div
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 rounded-2xl border border-white/15 bg-white/95 px-5 py-2.5 shadow-[0_12px_40px_rgba(0,102,255,0.28)]"
            >
              <img
                src={COMPANY_INFO.logoPath}
                alt={COMPANY_INFO.legalName}
                width={738}
                height={195}
                className="h-9 w-auto sm:h-11"
              />
            </motion.div>

            {/* Progress telemetry */}
            <div className="mt-8 w-64 sm:w-72">
              <div className="mb-2 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
                <span>Initializing AOTMS Suite</span>
                <span className="text-[#38BDF8]">{String(progress).padStart(2, "0")}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90 p-[1px]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#0052D4] via-[#38BDF8] to-[#FF5A1F] transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleSkip}
              className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500 transition-colors hover:text-slate-200"
            >
              Skip Intro →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
