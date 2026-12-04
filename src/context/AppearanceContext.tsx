import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const STORAGE_ENABLED_KEY = "aotms_liquid_glass_enabled";
const STORAGE_TINT_KEY = "aotms_liquid_glass_tint";
const STORAGE_TYPO_ENABLED_KEY = "aotms_typography_glass_enabled";
const STORAGE_TYPO_INTENSITY_KEY = "aotms_typography_glass_intensity";
const STORAGE_STUDIO_POS_KEY = "aotms_studio_position";

export const DEFAULT_LIQUID_GLASS_ENABLED = false;
export const DEFAULT_GLASS_TINT = 40;
export const DEFAULT_GLASS_BLUR_PX = 5;
export const DEFAULT_TYPOGRAPHY_GLASS_ENABLED = false;
export const DEFAULT_TYPOGRAPHY_INTENSITY = 50;

export interface StudioPosition {
  x: number;
  y: number;
}

export interface TintTierInfo {
  label: string;
  description: string;
}

export function getTintTierInfo(tint: number): TintTierInfo {
  if (tint === 0) {
    return {
      label: "Pure Clear Glass (0%)",
      description: "Transparent Apple-style optical glass with zero dark tint and crisp specular rims",
    };
  }
  if (tint <= 20) {
    return {
      label: "Crystal Light Glass",
      description: "Featherlight optical tint preserving full background visibility and crisp highlights",
    };
  }
  if (tint <= 40) {
    return {
      label: "Signature Liquid Glass",
      description: "Balanced Apple Liquid Glass clarity with thin reflective edges and minimal refraction",
    };
  }
  if (tint <= 60) {
    return {
      label: "Refined Translucent Glass",
      description: "Subtle sapphire glass tint keeping underlying elements sharp without cloudiness",
    };
  }
  if (tint <= 80) {
    return {
      label: "Deep Sapphire Glass",
      description: "Deeper tinted crystal glass with crisp layered edge reflections",
    };
  }
  return {
    label: "Smoked Glossy Glass",
    description: "Rich dark optical glass retaining see-through depth and specular rim reflections",
  };
}

export interface TypographyTierInfo {
  label: string;
  description: string;
}

export function getTypographyTierInfo(intensity: number): TypographyTierInfo {
  if (intensity === 0) {
    return {
      label: "Original Typography",
      description: "Standard crisp text rendering with zero reflective treatment",
    };
  }
  if (intensity <= 25) {
    return {
      label: "Subtle Reflective Highlights",
      description: "Gentle ice-rim glow around headings and navigation labels",
    };
  }
  if (intensity <= 50) {
    return {
      label: "Glass-Inspired Treatment",
      description: "Balanced luminous edge sheen preserving crisp legibility",
    };
  }
  if (intensity <= 75) {
    return {
      label: "Metallic Glossy Finish",
      description: "Pronounced cyan-tinted specular glow and surface depth",
    };
  }
  return {
    label: "Strong Reflective Finish",
    description: "Maximum studio specular reflection with high contrast",
  };
}

export interface GlassTokens {
  bgAlpha: number;
  elevatedAlpha: number;
  subtleAlpha: number;
  inputAlpha: number;
  blurPx: number;
  saturatePct: number;
  borderAlpha: number;
  borderStrongAlpha: number;
  highlightAlpha: number;
  sheenAlpha: number;
  shadowAlpha: number;
}

const TINT_STOPS = [0, 20, 40, 60, 80, 100] as const;

function sampleStops(tint: number, values: readonly [number, number, number, number, number, number]): number {
  const clamped = Math.max(0, Math.min(100, tint));
  for (let i = 0; i < TINT_STOPS.length - 1; i++) {
    const start = TINT_STOPS[i];
    const end = TINT_STOPS[i + 1];
    if (clamped >= start && clamped <= end) {
      const localT = (clamped - start) / (end - start);
      return values[i] + (values[i + 1] - values[i]) * localT;
    }
  }
  return values[values.length - 1];
}

export function computeGlassTokens(tint: number): GlassTokens {
  const bgAlpha = sampleStops(tint, [0, 0.07, 0.16, 0.27, 0.4, 0.54]);
  const elevatedAlpha = sampleStops(tint, [0, 0.1, 0.21, 0.34, 0.48, 0.62]);
  const subtleAlpha = sampleStops(tint, [0, 0.04, 0.1, 0.17, 0.26, 0.36]);
  const inputAlpha = sampleStops(tint, [0, 0.06, 0.13, 0.22, 0.32, 0.44]);
  const blurPx = DEFAULT_GLASS_BLUR_PX; // Independent of tint: crisp minimal optical refraction
  const saturatePct = Math.round(sampleStops(tint, [122, 126, 132, 138, 144, 150]));
  const borderAlpha = 0; // Borderless at rest: directional specular inset reflections replace box outlines
  const borderStrongAlpha = sampleStops(tint, [0.14, 0.16, 0.18, 0.2, 0.22, 0.24]);
  const highlightAlpha = sampleStops(tint, [0.18, 0.17, 0.16, 0.15, 0.14, 0.13]);
  const sheenAlpha = sampleStops(tint, [0.055, 0.052, 0.048, 0.045, 0.042, 0.04]);
  const shadowAlpha = sampleStops(tint, [0.16, 0.2, 0.25, 0.3, 0.35, 0.4]);

  return {
    bgAlpha,
    elevatedAlpha,
    subtleAlpha,
    inputAlpha,
    blurPx,
    saturatePct,
    borderAlpha,
    borderStrongAlpha,
    highlightAlpha,
    sheenAlpha,
    shadowAlpha,
  };
}

interface AppearanceContextValue {
  liquidGlassEnabled: boolean;
  glassTint: number;
  typographyGlassEnabled: boolean;
  typographyIntensity: number;
  studioPosition: StudioPosition | null;
  studioOpen: boolean;
  setLiquidGlassEnabled: (enabled: boolean) => void;
  toggleLiquidGlass: () => void;
  setGlassTint: (tint: number) => void;
  setTypographyGlassEnabled: (enabled: boolean) => void;
  toggleTypographyGlass: () => void;
  setTypographyIntensity: (intensity: number) => void;
  setStudioPosition: (pos: StudioPosition | null) => void;
  setStudioOpen: (open: boolean) => void;
  resetPosition: () => void;
  resetAllSettings: () => void;
  resetToDefault: () => void;
}

const AppearanceContext = createContext<AppearanceContextValue | null>(null);

function readBool(key: string, fallback: boolean): boolean {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === "true") return true;
    if (raw === "false") return false;
  } catch {
    // Ignore storage access errors
  }
  return fallback;
}

function readPercent(key: string, fallback: number): number {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw !== null) {
      const parsed = Number(raw);
      if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 100) {
        return Math.round(parsed);
      }
    }
  } catch {
    // Ignore storage access errors
  }
  return fallback;
}

function readPosition(): StudioPosition | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_STUDIO_POS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StudioPosition>;
    if (
      typeof parsed?.x === "number" &&
      typeof parsed?.y === "number" &&
      Number.isFinite(parsed.x) &&
      Number.isFinite(parsed.y)
    ) {
      return { x: Math.round(parsed.x), y: Math.round(parsed.y) };
    }
  } catch {
    // Ignore storage parse errors
  }
  return null;
}

function applyAppearanceVarsToRoot(
  liquidGlassEnabled: boolean,
  glassTint: number,
  typographyGlassEnabled: boolean,
  typographyIntensity: number
) {
  const root = document.documentElement;
  root.dataset.liquidGlass = liquidGlassEnabled ? "on" : "off";
  root.dataset.typographyGlass = typographyGlassEnabled ? "on" : "off";

  if (liquidGlassEnabled) {
    root.classList.add("aotms-liquid-glass");
  } else {
    root.classList.remove("aotms-liquid-glass");
  }

  const tokens = computeGlassTokens(glassTint);
  root.style.setProperty("--lg-tint-rgb", "6, 14, 34");
  root.style.setProperty("--lg-tint-pct", `${glassTint}%`);
  root.style.setProperty("--lg-bg-alpha", tokens.bgAlpha.toFixed(3));
  root.style.setProperty("--lg-bg-alpha-elevated", tokens.elevatedAlpha.toFixed(3));
  root.style.setProperty("--lg-bg-alpha-subtle", tokens.subtleAlpha.toFixed(3));
  root.style.setProperty("--lg-bg-alpha-input", tokens.inputAlpha.toFixed(3));
  root.style.setProperty("--lg-blur", `${tokens.blurPx}px`);
  root.style.setProperty("--lg-saturate", `${tokens.saturatePct}%`);
  root.style.setProperty("--lg-border-alpha", tokens.borderAlpha.toFixed(3));
  root.style.setProperty("--lg-border-strong-alpha", tokens.borderStrongAlpha.toFixed(3));
  root.style.setProperty("--lg-highlight-alpha", tokens.highlightAlpha.toFixed(3));
  root.style.setProperty("--lg-sheen-alpha", tokens.sheenAlpha.toFixed(3));
  root.style.setProperty("--lg-shadow-alpha", tokens.shadowAlpha.toFixed(3));

  const tgNorm = Math.max(0, Math.min(100, typographyIntensity)) / 100;
  root.style.setProperty("--tg-intensity", tgNorm.toFixed(3));
  root.style.setProperty("--tg-tint-mix", `${Math.round(tgNorm * 68)}%`);
  root.style.setProperty("--tg-rim-alpha", (tgNorm * 0.56).toFixed(3));
  root.style.setProperty("--tg-depth-alpha", (tgNorm * 0.68).toFixed(3));
  root.style.setProperty("--tg-glow-alpha", (tgNorm * 0.3).toFixed(3));
  root.style.setProperty("--tg-label-glow", (tgNorm * 0.28).toFixed(3));
}

export function AppearanceProvider({ children }: { children: ReactNode }) {
  const [liquidGlassEnabled, setLiquidGlassEnabledState] = useState<boolean>(() =>
    readBool(STORAGE_ENABLED_KEY, DEFAULT_LIQUID_GLASS_ENABLED)
  );
  const [glassTint, setGlassTintState] = useState<number>(() =>
    readPercent(STORAGE_TINT_KEY, DEFAULT_GLASS_TINT)
  );
  const [typographyGlassEnabled, setTypographyGlassEnabledState] = useState<boolean>(() =>
    readBool(STORAGE_TYPO_ENABLED_KEY, DEFAULT_TYPOGRAPHY_GLASS_ENABLED)
  );
  const [typographyIntensity, setTypographyIntensityState] = useState<number>(() =>
    readPercent(STORAGE_TYPO_INTENSITY_KEY, DEFAULT_TYPOGRAPHY_INTENSITY)
  );
  const [studioPosition, setStudioPositionState] = useState<StudioPosition | null>(readPosition);
  const [studioOpen, setStudioOpen] = useState(false);

  useEffect(() => {
    applyAppearanceVarsToRoot(
      liquidGlassEnabled,
      glassTint,
      typographyGlassEnabled,
      typographyIntensity
    );
    try {
      window.localStorage.setItem(STORAGE_ENABLED_KEY, String(liquidGlassEnabled));
      window.localStorage.setItem(STORAGE_TINT_KEY, String(glassTint));
      window.localStorage.setItem(STORAGE_TYPO_ENABLED_KEY, String(typographyGlassEnabled));
      window.localStorage.setItem(STORAGE_TYPO_INTENSITY_KEY, String(typographyIntensity));
    } catch {
      // Ignore storage write errors
    }
  }, [liquidGlassEnabled, glassTint, typographyGlassEnabled, typographyIntensity]);

  useEffect(() => {
    try {
      if (studioPosition === null) {
        window.localStorage.removeItem(STORAGE_STUDIO_POS_KEY);
      } else {
        window.localStorage.setItem(STORAGE_STUDIO_POS_KEY, JSON.stringify(studioPosition));
      }
    } catch {
      // Ignore storage write errors
    }
  }, [studioPosition]);

  const setLiquidGlassEnabled = useCallback((enabled: boolean) => {
    setLiquidGlassEnabledState(enabled);
  }, []);

  const toggleLiquidGlass = useCallback(() => {
    const next = !liquidGlassEnabled;
    setLiquidGlassEnabledState(next);
    if (next) {
      setTypographyGlassEnabledState(true);
    }
  }, [liquidGlassEnabled]);

  const setGlassTint = useCallback((tint: number) => {
    setGlassTintState(Math.max(0, Math.min(100, Math.round(tint))));
  }, []);

  const setTypographyGlassEnabled = useCallback((enabled: boolean) => {
    setTypographyGlassEnabledState(enabled);
  }, []);

  const toggleTypographyGlass = useCallback(() => {
    setTypographyGlassEnabledState((prev) => !prev);
  }, []);

  const setTypographyIntensity = useCallback((intensity: number) => {
    setTypographyIntensityState(Math.max(0, Math.min(100, Math.round(intensity))));
  }, []);

  const setStudioPosition = useCallback((pos: StudioPosition | null) => {
    setStudioPositionState(pos);
  }, []);

  const resetPosition = useCallback(() => {
    setStudioPositionState(null);
  }, []);

  const resetAllSettings = useCallback(() => {
    setLiquidGlassEnabledState(DEFAULT_LIQUID_GLASS_ENABLED);
    setGlassTintState(DEFAULT_GLASS_TINT);
    setTypographyGlassEnabledState(DEFAULT_TYPOGRAPHY_GLASS_ENABLED);
    setTypographyIntensityState(DEFAULT_TYPOGRAPHY_INTENSITY);
    setStudioPositionState(null);
  }, []);

  const value = useMemo<AppearanceContextValue>(
    () => ({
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
      resetToDefault: resetAllSettings,
    }),
    [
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
      resetPosition,
      resetAllSettings,
    ]
  );

  return <AppearanceContext.Provider value={value}>{children}</AppearanceContext.Provider>;
}

export function useAppearance() {
  const ctx = useContext(AppearanceContext);
  if (!ctx) {
    throw new Error("useAppearance must be used inside AppearanceProvider");
  }
  return ctx;
}
