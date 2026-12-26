import {
  EdgePeak,
  EdgeStrokes,
  GlassEdgeStrokes,
  resolveEdgeStrokeCss,
  type EdgeLightSource,
  type EdgeStroke,
} from "./EdgeStroke";
import { glassShadowToCss, GlassShadows } from "./GlassShadow";
import { GlassStyles } from "./GlassStyles";
import {
  ensureGlassSvgFilter,
  type GlassBlendMode,
  type GlassColorLayerDef,
} from "./GlassSvgFilters";

export {
  EdgePeak,
  EdgeStrokes,
  GlassEdgeStrokes,
  resolveEdgeStrokeCss,
  type EdgeLightSource,
  type EdgeStroke,
};

/** Upstream `GlassColorBlendMode` enum union. */
export type GlassColorBlendMode = GlassBlendMode;

/** Upstream `GlassColorLayer` descriptor. */
export type GlassColorLayer = GlassColorLayerDef;

export interface GlassMaterialSpec {
  name: string;
  /** True CSS Gaussian blur sigma in px (`upstreamDp * BLUR_RADIUS_TO_SIGMA` where `0.45f`). */
  blurPx: number;
  /** Brightness multiplier for non-SVG CSS fallback (`default = 1`). */
  brightness?: number;
  /** Saturation percentage for non-SVG CSS fallback (`default = 100`). */
  saturate: number;
  tintLight: string;
  tintDark: string;
  edgeLight: string;
  edgeDark: string;
  /** Exact upstream 3-layer color blend stack from `GlassMaterials.kt`. */
  layers?: readonly GlassColorLayerDef[];
}

/** Alias matching upstream `GlassMaterial` type name. */
export type GlassMaterial = GlassMaterialSpec;

/**
 * Combines `material` with an `underlay` drawn beneath it: blur variances add in quadrature
 * (`sqrt(r1² + r2²)`), matching upstream `GlassMaterial.withUnderlayBlur`.
 */
export function withUnderlayBlur(
  material: GlassMaterialSpec,
  underlay?: GlassMaterialSpec | null,
): GlassMaterialSpec {
  if (!underlay) return material;
  return {
    ...material,
    blurPx: Math.hypot(material.blurPx, underlay.blurPx),
  };
}

const GlassMaterialPresets = {
  Clear: {
    name: "Clear",
    blurPx: 6,
    brightness: 1.0,
    saturate: 112,
    tintLight: "rgba(255, 255, 255, 0.36)",
    tintDark: "rgba(36, 36, 36, 0.36)",
    edgeLight: "rgba(255, 255, 255, 0.65)",
    edgeDark: "rgba(255, 255, 255, 0.14)",
  },
  Thin: {
    name: "Thin",
    blurPx: 9,
    brightness: 1.0,
    saturate: 115,
    tintLight: "rgba(255, 255, 255, 0.46)",
    tintDark: "rgba(58, 58, 58, 0.42)",
    edgeLight: "rgba(255, 255, 255, 0.72)",
    edgeDark: "rgba(255, 255, 255, 0.14)",
  },
  Regular: {
    name: "Regular",
    blurPx: 14,
    brightness: 1.0,
    saturate: 115,
    tintLight: "rgba(255, 255, 255, 0.56)",
    tintDark: "rgba(48, 48, 50, 0.48)",
    edgeLight: "rgba(255, 255, 255, 0.78)",
    edgeDark: "rgba(255, 255, 255, 0.12)",
  },
  Thick: {
    name: "Thick",
    blurPx: 22,
    brightness: 1.0,
    saturate: 120,
    tintLight: "rgba(255, 255, 255, 0.68)",
    tintDark: "rgba(40, 40, 42, 0.62)",
    edgeLight: "rgba(255, 255, 255, 0.85)",
    edgeDark: "rgba(255, 255, 255, 0.16)",
  },
  /** Upstream `GlassMaterials.PuredThinGlassLight` (20dp * 0.45 = 9px sigma). */
  PuredThinGlassLight: {
    name: "Pured Thin Glass Light",
    blurPx: 9,
    brightness: 1.08,
    saturate: 115,
    tintLight: "rgba(255, 255, 255, 0.46)",
    tintDark: "rgba(255, 255, 255, 0.46)",
    edgeLight: "rgba(255, 255, 255, 0.72)",
    edgeDark: "rgba(255, 255, 255, 0.72)",
    layers: [
      { hex: "#000000", alpha: 5 / 255, mode: "plus-darker" },
      { hex: "#ffffff", alpha: 153 / 255, mode: "soft-light" },
      { hex: "#ffffff", alpha: 102 / 255, mode: "hard-light" },
    ],
  },
  /** Upstream `GlassMaterials.PuredThinGlassDark` (20dp * 0.45 = 9px sigma). */
  PuredThinGlassDark: {
    name: "Pured Thin Glass Dark",
    blurPx: 9,
    brightness: 0.76,
    saturate: 115,
    tintLight: "rgba(58, 58, 58, 0.42)",
    tintDark: "rgba(58, 58, 58, 0.42)",
    edgeLight: "rgba(255, 255, 255, 0.14)",
    edgeDark: "rgba(255, 255, 255, 0.14)",
    layers: [
      { hex: "#000000", alpha: 26 / 255, mode: "plus-darker" },
      { hex: "#565656", alpha: 102 / 255, mode: "luminosity" },
      { hex: "#3f3f3f", alpha: 153 / 255, mode: "overlay" },
    ],
  },
  /** Upstream `GlassMaterials.PopupViewGlassLight` (60dp * 0.45 = 27px sigma). */
  PopupViewGlassLight: {
    name: "Popup View Glass Light",
    blurPx: 27,
    brightness: 1.08,
    saturate: 110,
    tintLight: "rgba(255, 255, 255, 0.62)",
    tintDark: "rgba(255, 255, 255, 0.62)",
    edgeLight: "rgba(255, 255, 255, 0.78)",
    edgeDark: "rgba(255, 255, 255, 0.78)",
    layers: [
      { hex: "#000000", alpha: 5 / 255, mode: "plus-darker" },
      { hex: "#ffffff", alpha: 153 / 255, mode: "soft-light" },
      { hex: "#ffffff", alpha: 153 / 255, mode: "hard-light" },
    ],
  },
  /** Upstream `GlassMaterials.PopupViewGlassDark` (60dp * 0.45 = 27px sigma). */
  PopupViewGlassDark: {
    name: "Popup View Glass Dark",
    blurPx: 27,
    brightness: 0.72,
    saturate: 110,
    tintLight: "rgba(74, 74, 74, 0.50)",
    tintDark: "rgba(74, 74, 74, 0.50)",
    edgeLight: "rgba(255, 255, 255, 0.14)",
    edgeDark: "rgba(255, 255, 255, 0.14)",
    layers: [
      { hex: "#000000", alpha: 26 / 255, mode: "plus-darker" },
      { hex: "#6c6c6c", alpha: 153 / 255, mode: "luminosity" },
      { hex: "#060606", alpha: 153 / 255, mode: "soft-light" },
    ],
  },
  /** Upstream `GlassMaterials.DialogGlassLight` (60dp * 0.45 = 27px sigma). */
  DialogGlassLight: {
    name: "Dialog Glass Light",
    blurPx: 27,
    brightness: 1.08,
    saturate: 110,
    tintLight: "rgba(255, 255, 255, 0.62)",
    tintDark: "rgba(255, 255, 255, 0.62)",
    edgeLight: "rgba(255, 255, 255, 0.78)",
    edgeDark: "rgba(255, 255, 255, 0.78)",
    layers: [
      { hex: "#000000", alpha: 5 / 255, mode: "plus-darker" },
      { hex: "#ffffff", alpha: 153 / 255, mode: "soft-light" },
      { hex: "#ffffff", alpha: 153 / 255, mode: "hard-light" },
    ],
  },
  /** Upstream `GlassMaterials.DialogGlassDark` (60dp * 0.45 = 27px sigma). */
  DialogGlassDark: {
    name: "Dialog Glass Dark",
    blurPx: 27,
    brightness: 0.72,
    saturate: 110,
    tintLight: "rgba(74, 74, 74, 0.50)",
    tintDark: "rgba(74, 74, 74, 0.50)",
    edgeLight: "rgba(255, 255, 255, 0.14)",
    edgeDark: "rgba(255, 255, 255, 0.14)",
    layers: [
      { hex: "#000000", alpha: 26 / 255, mode: "plus-darker" },
      { hex: "#6c6c6c", alpha: 153 / 255, mode: "luminosity" },
      { hex: "#060606", alpha: 153 / 255, mode: "soft-light" },
    ],
  },
  /** Upstream `GlassMaterials.ActionBarMaskLight` (40dp * 0.45 = 18px sigma). */
  ActionBarMaskLight: {
    name: "Action Bar Mask Light",
    blurPx: 18,
    brightness: 1.06,
    saturate: 110,
    tintLight: "rgba(252, 252, 252, 0.70)",
    tintDark: "rgba(252, 252, 252, 0.70)",
    edgeLight: "rgba(255, 255, 255, 0.85)",
    edgeDark: "rgba(255, 255, 255, 0.85)",
    layers: [
      { hex: "#f9f9f9", alpha: 51 / 255, mode: "overlay" },
      { hex: "#ffffff", alpha: 179 / 255, mode: "hard-light" },
    ],
  },
  /** Upstream `GlassMaterials.ActionBarMaskDark` (60dp * 0.45 = 27px sigma). */
  ActionBarMaskDark: {
    name: "Action Bar Mask Dark",
    blurPx: 27,
    brightness: 0.65,
    saturate: 105,
    tintLight: "rgba(0, 0, 0, 0.44)",
    tintDark: "rgba(0, 0, 0, 0.44)",
    edgeLight: "rgba(255, 255, 255, 0.12)",
    edgeDark: "rgba(255, 255, 255, 0.12)",
    layers: [
      { hex: "#000000", alpha: 117 / 255, mode: "color-burn" },
      { hex: "#000000", alpha: 82 / 255, mode: "src-over" },
    ],
  },
} as const satisfies Record<string, GlassMaterialSpec>;

export type GlassMaterialVariant = keyof typeof GlassMaterialPresets;

/** Predefined glass materials + upstream theme helper functions (`GlassMaterials.kt`). */
export const GlassMaterials = {
  ...GlassMaterialPresets,
  forTheme(isDark: boolean, light: GlassMaterialSpec, dark: GlassMaterialSpec): GlassMaterialSpec {
    return isDark ? dark : light;
  },
  puredThinGlass(isDark: boolean): GlassMaterialSpec {
    return isDark
      ? GlassMaterialPresets.PuredThinGlassDark
      : GlassMaterialPresets.PuredThinGlassLight;
  },
  popupViewGlass(isDark: boolean): GlassMaterialSpec {
    return isDark
      ? GlassMaterialPresets.PopupViewGlassDark
      : GlassMaterialPresets.PopupViewGlassLight;
  },
  dialogGlass(isDark: boolean): GlassMaterialSpec {
    return isDark ? GlassMaterialPresets.DialogGlassDark : GlassMaterialPresets.DialogGlassLight;
  },
  actionBarMask(isDark: boolean): GlassMaterialSpec {
    return isDark
      ? GlassMaterialPresets.ActionBarMaskDark
      : GlassMaterialPresets.ActionBarMaskLight;
  },
} as const;

export type GlassDefaultPreset = "puredThin" | "popupView" | "dialog" | "actionBarMask";

function defaultKeyForPreset(preset: GlassDefaultPreset, isDark: boolean): GlassMaterialVariant {
  switch (preset) {
    case "popupView":
      return isDark ? "PopupViewGlassDark" : "PopupViewGlassLight";
    case "dialog":
      return isDark ? "DialogGlassDark" : "DialogGlassLight";
    case "actionBarMask":
      return isDark ? "ActionBarMaskDark" : "ActionBarMaskLight";
    case "puredThin":
    default:
      return isDark ? "PuredThinGlassDark" : "PuredThinGlassLight";
  }
}

export interface ResolveGlassMaterialOptions {
  resolvedDark: boolean;
  isDynamicColor?: boolean;
  alpha?: number;
  defaultPreset?: GlassDefaultPreset;
  dynamicTintVar?: string;
  dynamicTintAlpha?: number;
}

export interface ResolvedGlassMaterialStyle {
  backgroundColor: string;
  backdropFilter: string;
  /** Calibrated CSS fallback tint for smooth interpolation (e.g. TabRow scroll ramp). */
  cssFallbackBg: string;
  /** Whether `backdropFilter` is an exact SVG 3-layer blend filter URL. */
  isSvgFilter: boolean;
  blurPx: number;
  brightness: number;
  saturate: number;
  edgeColor: string;
}

/**
 * Resolves a glass material preset (or custom `GlassMaterialSpec`) into `backgroundColor` and
 * `backdropFilter` matching upstream `GlassMaterials.kt`, `GLASS_COLOR_BLEND_SHADER`,
 * `BlurEffect.kt` (`BLUR_RADIUS_TO_SIGMA = 0.45f`), and `dynamicGlassMaterial()` in `Glass.kt`.
 */
export function resolveGlassMaterialStyle(
  variantOrSpec: GlassMaterialVariant | GlassMaterialSpec | undefined,
  options: ResolveGlassMaterialOptions,
): ResolvedGlassMaterialStyle {
  const {
    resolvedDark,
    isDynamicColor = false,
    alpha = 1,
    defaultPreset = "puredThin",
    dynamicTintVar = "var(--miuix-surface-container-high)",
    dynamicTintAlpha = 0.6,
  } = options;

  const isCustomSpec = typeof variantOrSpec === "object" && variantOrSpec !== null;
  const key = isCustomSpec
    ? variantOrSpec.name.replace(/\s+/g, "")
    : (variantOrSpec ?? defaultKeyForPreset(defaultPreset, resolvedDark));
  const spec: GlassMaterialSpec = isCustomSpec
    ? variantOrSpec
    : GlassMaterialPresets[key as GlassMaterialVariant];

  const clampedAlpha = Math.max(0, Math.min(1, alpha));
  if (clampedAlpha <= 0.001) {
    return {
      backgroundColor: "transparent",
      backdropFilter: "none",
      cssFallbackBg: "transparent",
      isSvgFilter: false,
      blurPx: 0,
      brightness: 1,
      saturate: 100,
      edgeColor: resolvedDark ? spec.edgeDark : spec.edgeLight,
    };
  }

  const brightness = spec.brightness ?? 1;
  const baseBg = resolvedDark ? spec.tintDark : spec.tintLight;
  // Upstream `dynamicGlassMaterial(base)` applies to any base material regardless of explicit variant.
  const tintedCssBg = isDynamicColor
    ? `color-mix(in srgb, ${dynamicTintVar} ${Math.round(dynamicTintAlpha * 100)}%, ${baseBg})`
    : baseBg;
  const cssFallbackBg =
    clampedAlpha < 1
      ? `color-mix(in srgb, ${tintedCssBg} ${Math.round(clampedAlpha * 100)}%, transparent)`
      : tintedCssBg;

  const isDynamicReplace = Boolean(isDynamicColor);
  const svgLayers =
    spec.layers && isDynamicReplace && spec.layers.length >= 2
      ? spec.layers.slice(0, 2)
      : spec.layers;
  const svgUrl = svgLayers
    ? ensureGlassSvgFilter(
        key,
        spec.blurPx,
        svgLayers,
        clampedAlpha,
        isDynamicReplace ? "dyn" : undefined,
      )
    : null;

  if (svgUrl) {
    // Dynamic tint replaces upstream layer 3 (`third`) instead of stacking a 4th layer.
    const backgroundColor = isDynamicReplace
      ? `color-mix(in srgb, ${dynamicTintVar} ${Math.round(dynamicTintAlpha * clampedAlpha * 100)}%, transparent)`
      : "transparent";
    return {
      backgroundColor,
      backdropFilter: svgUrl,
      cssFallbackBg,
      isSvgFilter: true,
      blurPx: spec.blurPx,
      brightness,
      saturate: spec.saturate,
      edgeColor: resolvedDark ? spec.edgeDark : spec.edgeLight,
    };
  }

  return {
    backgroundColor: cssFallbackBg,
    backdropFilter: `blur(${(spec.blurPx * clampedAlpha).toFixed(1)}px) brightness(${(1 + (brightness - 1) * clampedAlpha).toFixed(3)}) saturate(${Math.round(100 + (spec.saturate - 100) * clampedAlpha)}%)`,
    cssFallbackBg,
    isSvgFilter: false,
    blurPx: spec.blurPx,
    brightness,
    saturate: spec.saturate,
    edgeColor: resolvedDark ? spec.edgeDark : spec.edgeLight,
  };
}

/**
 * Exact upstream directional bloom strokes from `GlassEdgeStrokes` in `EdgeStroke.kt`
 * and `EdgeStrokeShader.kt` (`EdgePeak.Vertical`, `bevel = 1.2dp`, `width = 0.8dp`).
 */
export function resolveGlassEdgeStroke(
  preset: "small" | "middle" | "big",
  isDark: boolean,
  alpha = 1,
): string {
  const a = Math.max(0, Math.min(1, alpha));
  if (a <= 0.001) return "none";
  const strokes = isDark
    ? { small: GlassEdgeStrokes.SmallDark, middle: GlassEdgeStrokes.MiddleDark, big: GlassEdgeStrokes.BigDark }
    : { small: GlassEdgeStrokes.SmallLight, middle: GlassEdgeStrokes.MiddleLight, big: GlassEdgeStrokes.BigLight };
  return resolveEdgeStrokeCss(strokes[preset], a);
}

/**
 * Scales `rgba(r, g, b, a)` and modern `rgb(r g b / a)` alpha channels of a CSS shadow string.
 */
export function scaleGlassShadow(
  shadow: string | undefined | null,
  alpha: number,
): string | undefined {
  if (!shadow || shadow === "none") return undefined;
  const a = Math.max(0, Math.min(1, alpha));
  if (a <= 0.001) return undefined;
  if (a >= 0.999) return shadow;
  return shadow
    .replace(
      /rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*([0-9.]+)\s*\)/gi,
      (_, r: string, g: string, b: string, baseAlpha: string) =>
        `rgba(${r}, ${g}, ${b}, ${(Number.parseFloat(baseAlpha) * a).toFixed(4)})`,
    )
    .replace(
      /rgb\(\s*([0-9.]+)\s+([0-9.]+)\s+([0-9.]+)\s*\/\s*([0-9.]+)(%?)\s*\)/gi,
      (_, r: string, g: string, b: string, baseAlpha: string, pct: string) => {
        const scaled = Number.parseFloat(baseAlpha) * (pct === "%" ? 0.01 : 1) * a;
        return `rgb(${r} ${g} ${b} / ${scaled.toFixed(4)})`;
      },
    );
}

/**
 * Upstream `GlassShadows` from `GlassShadow.kt` (`Black = rgba(0, 0, 0, 0.05)` divided by
 * `GlassDefaults.SourceDensity = 3`).
 */
export const GlassShadowsCss = {
  Float: glassShadowToCss(GlassShadows.Float)!,
  Low: glassShadowToCss(GlassShadows.Low)!,
  Regular: glassShadowToCss(GlassShadows.Regular)!,
  High: glassShadowToCss(GlassShadows.High)!,
  ExtraHigh: glassShadowToCss(GlassShadows.ExtraHigh)!,
} as const;

export const GlassDefaults = {
  CornerRadius: 24,
  Smoothing: 1,
  SourceDensity: 3,
  NoiseCoefficient: 0.0045,
  Overspill: 3,
  Style: GlassStyles.CommonMediumRegularLowLight,
  style: (isDark: boolean) =>
    isDark ? GlassStyles.CommonMediumRegularDark : GlassStyles.CommonMediumRegularLowLight,
} as const;

/**
 * DOM/CSS React has no AGSL/SkSL `RuntimeShader` runtime (unlike Skiko CanvasKit WASM).
 */
export function isRuntimeShaderSupported(): boolean {
  return false;
}

/**
 * DOM/CSS React has no Skia/Android `RenderEffect` graph runtime.
 */
export function isRenderEffectSupported(): boolean {
  return false;
}
