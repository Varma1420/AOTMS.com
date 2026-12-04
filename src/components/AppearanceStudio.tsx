import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Move, RotateCcw, SlidersHorizontal, Sparkles, Type, X } from "lucide-react";
import { type PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from "react";
import {
  computeGlassTokens,
  getTintTierInfo,
  getTypographyTierInfo,
  type StudioPosition,
  useAppearance,
} from "@/context/AppearanceContext";

const GLASS_PRESETS = [0, 20, 40, 60, 80, 100];
const TYPO_PRESETS = [0, 25, 50, 75, 100];
const EDGE_MARGIN = 12;
const DRAG_THRESHOLD_PX = 6;

function clampPosition(pos: StudioPosition, btnWidth: number, btnHeight: number): StudioPosition {
  const maxX = Math.max(EDGE_MARGIN, window.innerWidth - btnWidth - EDGE_MARGIN);
  const maxY = Math.max(EDGE_MARGIN, window.innerHeight - btnHeight - EDGE_MARGIN);
  return {
    x: Math.round(Math.max(EDGE_MARGIN, Math.min(maxX, pos.x))),
    y: Math.round(Math.max(EDGE_MARGIN, Math.min(maxY, pos.y))),
  };
}

export function AppearanceStudio() {
  const {
    liquidGlassEnabled,
    glassTint,
    typographyGlassEnabled,
    typographyIntensity,
    studioPosition,
    studioOpen,
    setLiquidGlassEnabled,
    toggleLiquidGlass,
    setGlassTint,
    setTypographyGlassEnabled,
    toggleTypographyGlass,
    setTypographyIntensity,
    setStudioPosition,
    setStudioOpen,
    resetPosition,
    resetAllSettings,
  } = useAppearance();

  const prefersReducedMotion = useReducedMotion();
  const tierInfo = getTintTierInfo(glassTint);
  const typoInfo = getTypographyTierInfo(typographyIntensity);
  const previewTokens = computeGlassTokens(glassTint);

  const buttonRef = useRef<HTMLButtonElement>(null);
  const suppressNextClickRef = useRef(false);
  const [livePos, setLivePos] = useState<StudioPosition | null>(studioPosition);
  const [isDragging, setIsDragging] = useState(false);

  const dragStateRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
    btnWidth: number;
    btnHeight: number;
  } | null>(null);

  useEffect(() => {
    setLivePos(studioPosition);
  }, [studioPosition]);

  // Keep saved position clamped inside viewport on window resize / orientation change
  useEffect(() => {
    const handleResize = () => {
      if (!livePos) return;
      const rect = buttonRef.current?.getBoundingClientRect();
      const clamped = clampPosition(livePos, rect?.width ?? 108, rect?.height ?? 44);
      if (clamped.x !== livePos.x || clamped.y !== livePos.y) {
        setLivePos(clamped);
        setStudioPosition(clamped);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [livePos, setStudioPosition]);

  useEffect(() => {
    if (!studioOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setStudioOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [studioOpen, setStudioOpen]);

  const handlePointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const el = buttonRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    el.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: rect.left,
      originY: rect.top,
      moved: false,
      btnWidth: rect.width,
      btnHeight: rect.height,
    };
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (!drag.moved && Math.hypot(dx, dy) >= DRAG_THRESHOLD_PX) {
      drag.moved = true;
      setIsDragging(true);
    }

    if (drag.moved) {
      e.preventDefault();
      const clamped = clampPosition(
        { x: drag.originX + dx, y: drag.originY + dy },
        drag.btnWidth,
        drag.btnHeight
      );
      setLivePos(clamped);
    }
  };

  const finishDrag = (e: ReactPointerEvent<HTMLButtonElement>, isCancel = false) => {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    const el = buttonRef.current;
    if (el?.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }

    const wasMoved = drag.moved;
    dragStateRef.current = null;
    setIsDragging(false);

    if (wasMoved && !isCancel) {
      suppressNextClickRef.current = true;
      window.setTimeout(() => {
        suppressNextClickRef.current = false;
      }, 80);
      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;
      const finalPos = clampPosition(
        { x: drag.originX + dx, y: drag.originY + dy },
        drag.btnWidth,
        drag.btnHeight
      );
      setLivePos(finalPos);
      setStudioPosition(finalPos);
    } else if (!wasMoved && !isCancel) {
      suppressNextClickRef.current = true;
      window.setTimeout(() => {
        suppressNextClickRef.current = false;
      }, 80);
      setStudioOpen(!studioOpen);
    }
  };

  const handleClick = () => {
    if (suppressNextClickRef.current) {
      suppressNextClickRef.current = false;
      return;
    }
    setStudioOpen(!studioOpen);
  };

  // Anchor panel safely inside viewport on left or right based on current button side
  const openOnLeft =
    livePos !== null &&
    typeof window !== "undefined" &&
    livePos.x < window.innerWidth * 0.42;

  const tgNorm = typographyIntensity / 100;

  return (
    <>
      {/* Draggable Floating Appearance Studio Trigger */}
      <motion.div
        animate={
          prefersReducedMotion || isDragging || livePos !== null ? undefined : { y: [0, -5, 0] }
        }
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        style={
          livePos
            ? { left: `${livePos.x}px`, top: `${livePos.y}px` }
            : undefined
        }
        className={`fixed z-50 ${
          livePos ? "" : "bottom-4 right-3 md:bottom-auto md:right-5 md:top-1/2 md:-translate-y-1/2"
        }`}
      >
        <button
          ref={buttonRef}
          type="button"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={(e) => finishDrag(e, false)}
          onPointerCancel={(e) => finishDrag(e, true)}
          onClick={handleClick}
          aria-expanded={studioOpen}
          aria-controls="appearance-studio-panel"
          aria-label="Appearance Studio"
          title="Appearance Studio — Click to open or drag to move"
          style={{ touchAction: "none" }}
          className={`lg-surface-pill group relative flex select-none items-center gap-2.5 rounded-2xl border border-transparent bg-[#060E24]/85 px-3 py-3 text-slate-100 shadow-[0_12px_36px_-6px_rgba(0,102,255,0.55),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-2xl transition-shadow duration-300 hover:border-[#38BDF8]/40 hover:shadow-[0_14px_42px_-4px_rgba(56,189,248,0.65)] ${
            isDragging ? "cursor-grabbing scale-105" : "cursor-grab"
          }`}
        >
          <span
            aria-hidden="true"
            className={`absolute -inset-0.5 -z-10 rounded-2xl bg-gradient-to-b from-[#38BDF8]/30 via-[#0066FF]/20 to-[#FF5A1F]/25 blur-md transition-opacity duration-300 ${
              liquidGlassEnabled || typographyGlassEnabled || studioOpen
                ? "opacity-90"
                : "opacity-45 group-hover:opacity-85"
            }`}
          />
          <SlidersHorizontal className="size-4.5 text-[#38BDF8] transition-transform duration-300 group-hover:rotate-12" />
          <span className="lg-type-label hidden font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white md:inline">
            Studio
          </span>
          {(liquidGlassEnabled || typographyGlassEnabled) && (
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]"
            />
          )}
        </button>
      </motion.div>

      {/* Compact 3-Section Floating Glassmorphism Control Panel */}
      <AnimatePresence>
        {studioOpen && (
          <motion.aside
            id="appearance-studio-panel"
            role="dialog"
            aria-label="Appearance Studio"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: openOnLeft ? -32 : 32, scale: 0.96 }
            }
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: openOnLeft ? -28 : 28, scale: 0.96 }
            }
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className={`lg-studio-panel fixed top-1/2 z-50 max-h-[calc(100dvh-1rem)] w-[min(calc(100vw-1.5rem),360px)] -translate-y-1/2 overflow-y-auto rounded-3xl border border-transparent bg-[#050C1F]/88 px-4 py-3.5 text-slate-100 shadow-[0_28px_80px_-14px_rgba(0,102,255,0.55),inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-2xl ${
              openOnLeft ? "left-3 sm:left-6" : "right-3 sm:right-6"
            }`}
          >
            {/* Specular Top Edge Reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/80 to-transparent"
            />

            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-2">
              <div>
                <div className="flex items-center gap-2">
                  <Sparkles className="size-4 text-[#38BDF8]" aria-hidden="true" />
                  <h2 className="lg-type-heading font-display text-base font-bold tracking-tight text-white">
                    Appearance Studio
                  </h2>
                </div>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                  AOTMS Liquid Glass System
                </p>
              </div>

              <button
                type="button"
                onClick={() => setStudioOpen(false)}
                aria-label="Close Appearance Studio"
                className="inline-flex size-8 items-center justify-center rounded-xl border border-white/[0.08] bg-white/5 text-slate-300 transition-colors hover:border-[#38BDF8]/45 hover:bg-white/10 hover:text-white"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            {/* SECTION A: GLOBAL GLASS */}
            <section aria-labelledby="studio-section-glass" className="mt-2.5 space-y-1.5">
              <div className="flex items-center justify-between">
                <h3
                  id="studio-section-glass"
                  className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#38BDF8]"
                >
                  Section A · Global Glass
                </h3>
                <span className="font-mono text-[10px] text-slate-400">
                  {liquidGlassEnabled ? "ON" : "OFF"}
                </span>
              </div>

              {/* Liquid Glass ON/OFF Toggle */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.04] p-2">
                <div>
                  <p className="text-sm font-semibold text-white">Liquid Glass Mode</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    {liquidGlassEnabled
                      ? "Apple-inspired translucent finish"
                      : "Original AOTMS theme active"}
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={liquidGlassEnabled}
                  aria-label="Liquid Glass Mode"
                  onClick={toggleLiquidGlass}
                  className={`relative inline-flex h-7 w-13 shrink-0 cursor-pointer items-center rounded-full border p-0.5 transition-all duration-300 ${
                    liquidGlassEnabled
                      ? "border-[#38BDF8]/70 bg-gradient-to-r from-[#0052D4] via-[#0066FF] to-[#38BDF8] shadow-[0_0_18px_rgba(56,189,248,0.6)]"
                      : "border-white/20 bg-slate-800/90"
                  }`}
                >
                  <span
                    className={`inline-block size-5.5 rounded-full bg-white shadow-md transition-transform duration-300 ${
                      liquidGlassEnabled ? "translate-x-6" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              {/* Glass Tint Intensity Slider */}
              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-2">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="glass-tint-slider" className="text-xs font-semibold text-slate-200">
                    Glass Tint Intensity
                  </label>
                  <span
                    data-testid="glass-tint-badge"
                    className="rounded-full border border-[#38BDF8]/35 bg-[#0066FF]/20 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#38BDF8]"
                  >
                    {glassTint}%
                  </span>
                </div>

                <div className="mt-2">
                  <input
                    id="glass-tint-slider"
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={glassTint}
                    onChange={(e) => {
                      const nextVal = Number(e.target.value);
                      setGlassTint(nextVal);
                      if (!liquidGlassEnabled) setLiquidGlassEnabled(true);
                    }}
                    aria-valuetext={`${glassTint}% — ${tierInfo.label}`}
                    className="aotms-glass-slider w-full cursor-pointer"
                    style={{
                      background: `linear-gradient(90deg, #0052D4 0%, #38BDF8 ${glassTint}%, rgba(148, 163, 184, 0.22) ${glassTint}%)`,
                    }}
                  />
                </div>

                <div className="mt-1.5 flex items-center justify-between">
                  {GLASS_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setGlassTint(preset);
                        if (!liquidGlassEnabled) setLiquidGlassEnabled(true);
                      }}
                      className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] transition-colors ${
                        glassTint === preset
                          ? "bg-[#38BDF8]/20 font-semibold text-[#38BDF8]"
                          : "text-slate-500 hover:text-slate-200"
                      }`}
                    >
                      {preset}%
                    </button>
                  ))}
                </div>

                <p className="mt-1 truncate font-mono text-[10px] uppercase tracking-[0.12em] text-[#38BDF8]">
                  {tierInfo.label}
                </p>
              </div>

              {/* Live Glass Preview */}
              <div className="relative flex h-14 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#040711] p-1.5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-2 top-1 size-14 rounded-full bg-[#0066FF]/85 blur-md"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2 bottom-1 size-14 rounded-full bg-[#FF5A1F]/80 blur-md"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 size-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#38BDF8]/75 blur-md"
                />

                <div
                  className="relative z-10 flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 transition-all duration-150"
                  style={
                    liquidGlassEnabled
                      ? {
                          backgroundColor: `rgba(6, 14, 34, ${previewTokens.bgAlpha})`,
                          backgroundImage: `linear-gradient(155deg, rgba(255, 255, 255, ${previewTokens.sheenAlpha}) 0%, transparent 14%, transparent 86%, rgba(125, 211, 252, ${(previewTokens.sheenAlpha * 0.55).toFixed(3)}) 100%)`,
                          WebkitBackdropFilter: `blur(${previewTokens.blurPx}px) saturate(${previewTokens.saturatePct}%) brightness(1.04)`,
                          backdropFilter: `blur(${previewTokens.blurPx}px) saturate(${previewTokens.saturatePct}%) brightness(1.04)`,
                          border: `1px solid rgba(255, 255, 255, ${previewTokens.borderAlpha})`,
                          boxShadow: `inset 0 1px 0 rgba(255, 255, 255, ${previewTokens.highlightAlpha}), inset 0 -1px 0 rgba(56, 189, 248, 0.1), 0 12px 28px -10px rgba(0, 102, 255, ${previewTokens.shadowAlpha})`,
                        }
                      : {
                          background:
                            "linear-gradient(145deg, rgba(13, 21, 42, 0.85), rgba(7, 12, 26, 0.92))",
                          border: "1px solid rgba(148, 163, 184, 0.16)",
                          boxShadow: "0 12px 24px -12px rgba(0, 0, 0, 0.75)",
                        }
                  }
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#38BDF8]">
                      Glass Preview
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-white">
                      {liquidGlassEnabled ? `${glassTint}% Tint` : "Original Surface"}
                    </p>
                  </div>
                  <span className="rounded-full bg-gradient-to-r from-[#0052D4] to-[#38BDF8] px-2.5 py-1 text-[10px] font-semibold text-white">
                    Live
                  </span>
                </div>
              </div>
            </section>

            {/* SECTION B: TYPOGRAPHY */}
            <section
              aria-labelledby="studio-section-typography"
              className="mt-2.5 space-y-1.5 border-t border-white/10 pt-2.5"
            >
              <div className="flex items-center justify-between">
                <h3
                  id="studio-section-typography"
                  className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#38BDF8]"
                >
                  <Type className="size-3.5" aria-hidden="true" />
                  Section B · Typography
                </h3>
                <span className="font-mono text-[10px] text-slate-400">
                  {typographyGlassEnabled ? "ON" : "OFF"}
                </span>
              </div>

              {/* Typography Glass ON/OFF Switch */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.04] p-2">
                <div>
                  <p className="text-sm font-semibold text-white">Typography Glass</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    {typographyGlassEnabled
                      ? "Reflective specular text finish"
                      : "Original crisp typography"}
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={typographyGlassEnabled}
                  aria-label="Typography Glass"
                  onClick={toggleTypographyGlass}
                  className={`relative inline-flex h-7 w-13 shrink-0 cursor-pointer items-center rounded-full border p-0.5 transition-all duration-300 ${
                    typographyGlassEnabled
                      ? "border-[#38BDF8]/70 bg-gradient-to-r from-[#0052D4] via-[#0066FF] to-[#38BDF8] shadow-[0_0_18px_rgba(56,189,248,0.6)]"
                      : "border-white/20 bg-slate-800/90"
                  }`}
                >
                  <span
                    className={`inline-block size-5.5 rounded-full bg-white shadow-md transition-transform duration-300 ${
                      typographyGlassEnabled ? "translate-x-6" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              {/* Typography Intensity Slider */}
              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-2">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="typography-intensity-slider"
                    className="text-xs font-semibold text-slate-200"
                  >
                    Typography Intensity
                  </label>
                  <span
                    data-testid="typography-intensity-badge"
                    className="rounded-full border border-[#38BDF8]/35 bg-[#0066FF]/20 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#38BDF8]"
                  >
                    {typographyIntensity}%
                  </span>
                </div>

                <div className="mt-2">
                  <input
                    id="typography-intensity-slider"
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={typographyIntensity}
                    onChange={(e) => {
                      const nextVal = Number(e.target.value);
                      setTypographyIntensity(nextVal);
                      if (!typographyGlassEnabled) setTypographyGlassEnabled(true);
                    }}
                    aria-valuetext={`${typographyIntensity}% — ${typoInfo.label}`}
                    className="aotms-glass-slider w-full cursor-pointer"
                    style={{
                      background: `linear-gradient(90deg, #0052D4 0%, #38BDF8 ${typographyIntensity}%, rgba(148, 163, 184, 0.22) ${typographyIntensity}%)`,
                    }}
                  />
                </div>

                <div className="mt-1.5 flex items-center justify-between">
                  {TYPO_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setTypographyIntensity(preset);
                        if (!typographyGlassEnabled) setTypographyGlassEnabled(true);
                      }}
                      className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] transition-colors ${
                        typographyIntensity === preset
                          ? "bg-[#38BDF8]/20 font-semibold text-[#38BDF8]"
                          : "text-slate-500 hover:text-slate-200"
                      }`}
                    >
                      {preset}%
                    </button>
                  ))}
                </div>

                <p className="mt-1 truncate font-mono text-[10px] uppercase tracking-[0.12em] text-[#38BDF8]">
                  {typoInfo.label}
                </p>
              </div>

              {/* Live Text Preview */}
              <div className="rounded-2xl border border-white/[0.06] bg-[#040711]/80 px-3 py-1.5 text-center">
                <p
                  className="font-display text-sm font-bold tracking-tight text-white transition-all duration-150"
                  style={
                    typographyGlassEnabled
                      ? {
                          backgroundImage: `linear-gradient(180deg, #ffffff 0%, #f8fcff 32%, color-mix(in srgb, #e2e8f0 ${100 - Math.round(tgNorm * 68)}%, #bae6fd ${Math.round(tgNorm * 68)}%) 66%, color-mix(in srgb, #f1f5f9 ${100 - Math.round(tgNorm * 68)}%, #7dd3fc ${Math.round(tgNorm * 68)}%) 100%)`,
                          WebkitBackgroundClip: "text",
                          backgroundClip: "text",
                          color: "transparent",
                          filter: `drop-shadow(0 -1px 0 rgba(255,255,255,${(tgNorm * 0.56).toFixed(3)})) drop-shadow(0 2px 6px rgba(2,6,23,${(tgNorm * 0.68).toFixed(3)})) drop-shadow(0 0 12px rgba(56,189,248,${(tgNorm * 0.3).toFixed(3)}))`,
                        }
                      : undefined
                  }
                >
                  AOTMS Global · Smarter Digital Solutions
                </p>
              </div>
            </section>

            {/* SECTION C: POSITION */}
            <section
              aria-labelledby="studio-section-position"
              className="mt-2.5 space-y-1.5 border-t border-white/10 pt-2.5"
            >
              <div className="flex items-center justify-between">
                <h3
                  id="studio-section-position"
                  className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#38BDF8]"
                >
                  <Move className="size-3.5" aria-hidden="true" />
                  Section C · Position
                </h3>
                <span className="font-mono text-[10px] text-slate-400">
                  {livePos ? `${livePos.x}, ${livePos.y}` : "Default"}
                </span>
              </div>

              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-2">
                <p className="text-[11px] leading-snug text-slate-400">
                  Drag Studio button anywhere; position auto-saves.
                </p>
                <button
                  type="button"
                  onClick={resetPosition}
                  className="mt-1.5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#38BDF8]/30 bg-[#0066FF]/12 px-3 py-1.5 text-xs font-semibold text-[#38BDF8] transition-colors hover:border-[#38BDF8]/60 hover:bg-[#0066FF]/22 hover:text-white"
                >
                  <Move className="size-3.5" aria-hidden="true" />
                  Reset Position
                </button>
              </div>
            </section>

            {/* Reset All Settings */}
            <div className="mt-2.5 border-t border-white/10 pt-2">
              <button
                type="button"
                onClick={resetAllSettings}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:border-[#FF5A1F]/45 hover:bg-[#FF5A1F]/12 hover:text-white"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Reset All Settings
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
