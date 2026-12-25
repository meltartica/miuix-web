import { parseCssColorToRgb01, rgb01ToCss, Transforms } from "../color/core/Transforms";
import type { MiuixColors } from "./Colors";
import type { ThemeColorSpec, ThemePaletteStyle } from "./MiuixTheme";

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

/**
 * Approximates Material 3 HCT `tone(0..100)` using perceptual OkLab/OkLCH
 * lightness (Y/L* calibrated so tone 0 = #000000 and tone 100 = #FFFFFF).
 */
class TonalPalette {
  constructor(
    public readonly hueDeg: number,
    public readonly chroma: number,
  ) {}

  tone(t: number, alpha = 1): string {
    const toneClamped = Math.min(100, Math.max(0, t));
    if (toneClamped <= 0) return rgb01ToCss(0, 0, 0, alpha);
    if (toneClamped >= 100) return rgb01ToCss(1, 1, 1, alpha);

    // Map CIE L* tone (0..100) to OkLab L (0..1) via relative luminance Y
    const fy = (toneClamped + 16) / 116;
    const y = fy > 6 / 29 ? fy * fy * fy : (toneClamped / 903.2962962962963);
    const okL = Math.cbrt(y);

    // Scale HCT-like chroma (0..120) to OkLCH chroma (0..0.32) and binary-search
    // within sRGB gamut so lightness/tone is preserved without channel clipping.
    const maxTargetC = Math.min(0.32, (this.chroma / 120) * 0.28);
    const hRad = ((((this.hueDeg % 360) + 360) % 360) * Math.PI) / 180;
    const cosH = Math.cos(hRad);
    const sinH = Math.sin(hRad);

    const inGamut = (c: number) => {
      const l1 = okL + 0.3963377774 * (c * cosH) + 0.2158037573 * (c * sinH);
      const m1 = okL - 0.1055613458 * (c * cosH) - 0.0638541728 * (c * sinH);
      const s1 = okL - 0.0894841775 * (c * cosH) - 1.291485548 * (c * sinH);
      const l = l1 * l1 * l1;
      const m = m1 * m1 * m1;
      const s = s1 * s1 * s1;
      const r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
      const g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
      const b = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;
      return r >= -0.001 && r <= 1.001 && g >= -0.001 && g <= 1.001 && b >= -0.001 && b <= 1.001;
    };

    let lo = 0;
    let hi = maxTargetC;
    if (!inGamut(hi)) {
      for (let i = 0; i < 14; i++) {
        const mid = (lo + hi) * 0.5;
        if (inGamut(mid)) lo = mid;
        else hi = mid;
      }
    } else {
      lo = hi;
    }

    return Transforms.oklchToColor(okL, lo, ((this.hueDeg % 360) + 360) % 360, alpha);
  }
}

function sourceHueAndChroma(keyColor: string): { hue: number; chroma: number } {
  const [r, g, b] = parseCssColorToRgb01(keyColor);
  const lab = Transforms.rgbToOkLab([r, g, b]);
  const [, c, h] = Transforms.okLabToOklch(lab);
  return {
    hue: h,
    chroma: Math.min(120, Math.max(0, (c / 0.32) * 120)),
  };
}

function buildPalettes(
  keyColor: string,
  paletteStyle: ThemePaletteStyle,
  colorSpec: ThemeColorSpec,
): {
  primary: TonalPalette;
  secondary: TonalPalette;
  tertiary: TonalPalette;
  neutral: TonalPalette;
  neutralVariant: TonalPalette;
  error: TonalPalette;
} {
  const { hue, chroma } = sourceHueAndChroma(keyColor);
  const is2025 = colorSpec === "Spec2025";
  const error = new TonalPalette(25, 84);

  switch (paletteStyle) {
    case "Neutral":
      return {
        primary: new TonalPalette(hue, is2025 ? 16 : 12),
        secondary: new TonalPalette(hue, is2025 ? 10 : 8),
        tertiary: new TonalPalette(hue, 16),
        neutral: new TonalPalette(hue, 2),
        neutralVariant: new TonalPalette(hue, 2),
        error,
      };
    case "Vibrant":
      return {
        primary: new TonalPalette(hue, is2025 ? 110 : 96),
        secondary: new TonalPalette(hue + 15, is2025 ? 32 : 24),
        tertiary: new TonalPalette(hue + 45, is2025 ? 40 : 32),
        neutral: new TonalPalette(hue, 10),
        neutralVariant: new TonalPalette(hue, 12),
        error,
      };
    case "Expressive":
      return {
        primary: new TonalPalette(hue + 240, is2025 ? 48 : 40),
        secondary: new TonalPalette(hue + 120, 24),
        tertiary: new TonalPalette(hue + 45, 32),
        neutral: new TonalPalette(hue + 15, 8),
        neutralVariant: new TonalPalette(hue + 15, 12),
        error,
      };
    case "Rainbow":
      return {
        primary: new TonalPalette(hue, 48),
        secondary: new TonalPalette(hue, 16),
        tertiary: new TonalPalette(hue + 60, 24),
        neutral: new TonalPalette(hue, 0),
        neutralVariant: new TonalPalette(hue, 0),
        error,
      };
    case "FruitSalad":
      return {
        primary: new TonalPalette(hue - 50, 48),
        secondary: new TonalPalette(hue - 50, 36),
        tertiary: new TonalPalette(hue, 36),
        neutral: new TonalPalette(hue, 10),
        neutralVariant: new TonalPalette(hue, 16),
        error,
      };
    case "Monochrome":
      return {
        primary: new TonalPalette(hue, 0),
        secondary: new TonalPalette(hue, 0),
        tertiary: new TonalPalette(hue, 0),
        neutral: new TonalPalette(hue, 0),
        neutralVariant: new TonalPalette(hue, 0),
        error: new TonalPalette(25, 0),
      };
    case "Fidelity":
    case "Content":
      return {
        primary: new TonalPalette(hue, Math.max(24, chroma)),
        secondary: new TonalPalette(hue, Math.max(chroma - 32, chroma * 0.5)),
        tertiary: new TonalPalette(hue + 60, Math.max(24, chroma)),
        neutral: new TonalPalette(hue, chroma / 8),
        neutralVariant: new TonalPalette(hue, chroma / 8 + 4),
        error,
      };
    case "Cmf":
      return {
        primary: new TonalPalette(hue, Math.max(36, chroma)),
        secondary: new TonalPalette(hue, Math.max(16, chroma * 0.5)),
        tertiary: new TonalPalette(hue + 60, Math.max(24, chroma * 0.75)),
        neutral: new TonalPalette(hue, 4),
        neutralVariant: new TonalPalette(hue, 8),
        error,
      };
    case "TonalSpot":
    default:
      return {
        primary: new TonalPalette(hue, is2025 ? Math.max(36, chroma * 0.85) : 36),
        secondary: new TonalPalette(hue, 16),
        tertiary: new TonalPalette(hue + 60, 24),
        neutral: new TonalPalette(hue, is2025 ? 4 : 6),
        neutralVariant: new TonalPalette(hue, 8),
        error,
      };
  }
}

function withAlpha(cssColor: string, alpha: number): string {
  const [r, g, b] = parseCssColorToRgb01(cssColor);
  return rgb01ToCss(r, g, b, clamp01(alpha));
}

/**
 * Resolves Material Design dynamic color palettes into Miuix roles,
 * matching upstream `MonetMapping.kt` (`monetColors`) + `ThemePaletteStyle` + `ThemeColorSpec`.
 */
export function monetColorScheme({
  keyColor = "#6750A4",
  dark = false,
  paletteStyle = "TonalSpot",
  colorSpec = "Spec2021",
}: {
  keyColor?: string;
  dark?: boolean;
  paletteStyle?: ThemePaletteStyle;
  colorSpec?: ThemeColorSpec;
}): MiuixColors {
  const {
    primary: primaryPalette,
    secondary: secondaryPalette,
    tertiary: tertiaryPalette,
    neutral: neutralPalette,
    neutralVariant: neutralVariantPalette,
    error: errorPalette,
  } = buildPalettes(keyColor, paletteStyle, colorSpec);

  const pick = (pal: TonalPalette, lightTone: number, darkTone: number) =>
    pal.tone(dark ? darkTone : lightTone);

  const primary = pick(primaryPalette, 42, 78);
  const onPrimary = pick(primaryPalette, 100, 14);
  const disabledPrimary = pick(neutralPalette, 90, 24);
  const disabledForeground = pick(neutralPalette, 72, 43);
  const onSurface = pick(neutralPalette, 10, 94);
  const surfaceContainer = pick(neutralPalette, 94, 15);
  const surfaceContainerHigh = pick(neutralPalette, 92, 17);
  const surfaceContainerHighest = pick(neutralPalette, 87, 22);
  const onSurfaceVariant = pick(neutralVariantPalette, 42, 77);

  return {
    primary,
    onPrimary,
    primaryVariant: pick(primaryPalette, 36, 85),
    onPrimaryVariant: onPrimary,
    error: pick(errorPalette, 40, 80),
    onError: pick(errorPalette, 100, 20),
    errorContainer: pick(errorPalette, 92, 28),
    onErrorContainer: pick(errorPalette, 15, 94),
    disabledPrimary,
    disabledOnPrimary: disabledForeground,
    disabledPrimaryButton: disabledPrimary,
    disabledOnPrimaryButton: disabledForeground,
    disabledPrimarySlider: pick(neutralPalette, 83, 32),
    primaryContainer: pick(primaryPalette, 90, 32),
    onPrimaryContainer: pick(primaryPalette, 15, 94),
    secondary: pick(neutralVariantPalette, 88, 32),
    onSecondary: pick(neutralVariantPalette, 47, 78),
    secondaryVariant: surfaceContainerHigh,
    onSecondaryVariant: onSurface,
    disabledSecondary: pick(neutralPalette, 91, 21),
    disabledOnSecondary: disabledForeground,
    disabledSecondaryVariant: pick(neutralPalette, 95, 14),
    disabledOnSecondaryVariant: disabledForeground,
    secondaryContainer: pick(neutralPalette, 90, 25),
    onSecondaryContainer: pick(neutralPalette, 68, 50),
    secondaryContainerVariant: pick(secondaryPalette, 86, 35),
    onSecondaryContainerVariant: pick(secondaryPalette, 25, 90),
    tertiaryContainer: pick(tertiaryPalette, 91, 29),
    onTertiaryContainer: pick(tertiaryPalette, 22, 91),
    tertiaryContainerVariant: pick(tertiaryPalette, 86, 35),
    background: pick(neutralPalette, 98, 6),
    onBackground: onSurface,
    onBackgroundVariant: primary,
    surface: pick(neutralPalette, 97, 7),
    onSurface,
    surfaceVariant: pick(neutralPalette, 89, 9),
    onSurfaceSecondary: withAlpha(onSurface, 0.8),
    onSurfaceVariantSummary: withAlpha(onSurface, 0.65),
    onSurfaceVariantActions: withAlpha(onSurface, 0.45),
    disabledOnSurface: disabledForeground,
    surfaceContainer,
    onSurfaceContainer: onSurface,
    onSurfaceContainerVariant: onSurfaceVariant,
    surfaceContainerHigh,
    onSurfaceContainerHigh: onSurfaceVariant,
    surfaceContainerHighest,
    onSurfaceContainerHighest: onSurface,
    outline: pick(neutralVariantPalette, 54, 57),
    dividerLine: pick(neutralPalette, 83, 25),
    windowDimming: `rgba(0, 0, 0, ${dark ? 0.6 : 0.3})`,
    sliderKeyPoint: withAlpha(pick(neutralVariantPalette, 65, 55), 0.3),
    sliderKeyPointForeground: pick(primaryPalette, 70, 62),
    sliderBackground: withAlpha(onSurface, dark ? 0.15 : 0.06),
  };
}
