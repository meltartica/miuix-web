export interface GlassMaterialSpec {
  name: string;
  blurPx: number;
  saturate: number;
  tintLight: string;
  tintDark: string;
  edgeLight: string;
  edgeDark: string;
}

export const GlassMaterials = {
  Clear: {
    name: "Clear",
    blurPx: 14,
    saturate: 150,
    tintLight: "rgba(255, 255, 255, 0.55)",
    tintDark: "rgba(36, 36, 36, 0.55)",
    edgeLight: "rgba(255, 255, 255, 0.65)",
    edgeDark: "rgba(255, 255, 255, 0.14)",
  },
  Thin: {
    name: "Thin",
    blurPx: 18,
    saturate: 170,
    tintLight: "rgba(255, 255, 255, 0.68)",
    tintDark: "rgba(36, 36, 36, 0.68)",
    edgeLight: "rgba(255, 255, 255, 0.72)",
    edgeDark: "rgba(255, 255, 255, 0.14)",
  },
  Regular: {
    name: "Regular",
    blurPx: 24,
    saturate: 180,
    tintLight: "rgba(255, 255, 255, 0.78)",
    tintDark: "rgba(36, 36, 36, 0.78)",
    edgeLight: "rgba(255, 255, 255, 0.78)",
    edgeDark: "rgba(255, 255, 255, 0.12)",
  },
  Thick: {
    name: "Thick",
    blurPx: 34,
    saturate: 200,
    tintLight: "rgba(255, 255, 255, 0.88)",
    tintDark: "rgba(28, 28, 30, 0.88)",
    edgeLight: "rgba(255, 255, 255, 0.85)",
    edgeDark: "rgba(255, 255, 255, 0.16)",
  },
} as const satisfies Record<string, GlassMaterialSpec>;

export type GlassMaterialVariant = keyof typeof GlassMaterials;

export const GlassDefaults = {
  CornerRadius: 24,
  Smoothing: 1,
  SourceDensity: 3,
  NoiseCoefficient: 0.0045,
  Overspill: 3,
  Style: "CommonMediumRegularLowLight" as const,
  style: (isDark: boolean) =>
    isDark ? "CommonMediumRegularDark" : "CommonMediumRegularLowLight",
} as const;

export type EdgePeak = "Vertical" | "Axial" | "Dual";

export const EdgePeak = {
  Vertical: "Vertical" as const,
  Axial: "Axial" as const,
  Dual: "Dual" as const,
};

export const EdgeStrokes = {
  BigLight: "1px solid rgba(255, 255, 255, 0.72)",
  MiddleLight: "1px solid rgba(255, 255, 255, 0.56)",
  SmallLight: "1px solid rgba(255, 255, 255, 0.42)",
  BigDark: "1px solid rgba(255, 255, 255, 0.18)",
  MiddleDark: "1px solid rgba(255, 255, 255, 0.14)",
  SmallDark: "1px solid rgba(255, 255, 255, 0.10)",
  Default: "1px solid rgba(255, 255, 255, 0.56)",
} as const;

export const GlassEdgeStrokes = {
  ...EdgeStrokes,
  forTheme: (isDark: boolean) => (isDark ? EdgeStrokes.MiddleDark : EdgeStrokes.MiddleLight),
} as const;

export function isRuntimeShaderSupported(): boolean {
  return typeof window !== "undefined";
}

export function isRenderEffectSupported(): boolean {
  return typeof window !== "undefined";
}
