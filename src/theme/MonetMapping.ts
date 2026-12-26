import {
  Hct,
  SchemeContent,
  SchemeExpressive,
  SchemeFidelity,
  SchemeFruitSalad,
  SchemeMonochrome,
  SchemeNeutral,
  SchemeRainbow,
  SchemeTonalSpot,
  SchemeVibrant,
  TonalPalette,
} from "@material/material-color-utilities";
import { parseCssColorToRgb01, rgb01ToCss } from "../color/core/Transforms";
import type { MiuixColors } from "./Colors";
import type { ThemeColorSpec, ThemePaletteStyle } from "./MiuixTheme";

type MaterialScheme = {
  primaryPalette: TonalPalette;
  secondaryPalette: TonalPalette;
  tertiaryPalette: TonalPalette;
  neutralPalette: TonalPalette;
  neutralVariantPalette: TonalPalette;
  errorPalette: TonalPalette;
};

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function cssColorToArgb(keyColor: string): number {
  const [r, g, b] = parseCssColorToRgb01(keyColor);
  return (0xff000000 | (Math.round(r * 255) << 16) | (Math.round(g * 255) << 8) | Math.round(b * 255)) >>> 0;
}

function argbToCss(argb: number): string {
  return rgb01ToCss(
    ((argb >>> 16) & 0xff) / 255,
    ((argb >>> 8) & 0xff) / 255,
    (argb & 0xff) / 255,
  );
}

function cmfErrorHue(primaryHue: number, tertiaryHue: number): number {
  if (primaryHue <= 8) return tertiaryHue <= 24 ? 28 : tertiaryHue <= 32 ? 16 : 20;
  if (primaryHue <= 16) return tertiaryHue <= 24 ? 32 : tertiaryHue <= 32 ? 20 : 24;
  if (primaryHue <= 20) return tertiaryHue <= 28 ? 32 : tertiaryHue <= 32 ? 24 : 28;
  if (primaryHue <= 28) return tertiaryHue <= 24 ? 32 : 16;
  if (primaryHue <= 32) return tertiaryHue <= 20 ? 24 : tertiaryHue <= 28 ? 16 : 20;
  if (primaryHue <= 40) return tertiaryHue > 20 && tertiaryHue <= 28 ? 16 : 24;
  if (primaryHue <= 152) return tertiaryHue > 24 && tertiaryHue <= 36 ? 20 : 32;
  if (primaryHue <= 272) return tertiaryHue > 20 && tertiaryHue <= 28 ? 16 : 24;
  return tertiaryHue > 12 && tertiaryHue <= 28 ? 32 : 16;
}

function buildCmfScheme(source: Hct): MaterialScheme {
  const primary = TonalPalette.fromHueAndChroma(source.hue, source.chroma);
  const tertiary = TonalPalette.fromHueAndChroma(source.hue, source.chroma * 0.75);

  return {
    primaryPalette: primary,
    secondaryPalette: TonalPalette.fromHueAndChroma(source.hue, source.chroma * 0.5),
    tertiaryPalette: tertiary,
    neutralPalette: TonalPalette.fromHueAndChroma(source.hue, source.chroma * 0.2),
    neutralVariantPalette: TonalPalette.fromHueAndChroma(source.hue, source.chroma * 0.2),
    errorPalette: TonalPalette.fromHueAndChroma(
      cmfErrorHue(source.hue, tertiary.hue),
      Math.max(source.chroma, 50),
    ),
  };
}

function buildScheme(
  keyColor: string,
  paletteStyle: ThemePaletteStyle,
  colorSpec: ThemeColorSpec,
  dark: boolean,
): MaterialScheme {
  const source = Hct.fromInt(cssColorToArgb(keyColor));
  if (paletteStyle === "Cmf") return buildCmfScheme(source);

  // MaterialKolor downgrades unsupported 2025 variants to the 2021 spec.
  const spec =
    colorSpec === "Spec2025" &&
    (paletteStyle === "TonalSpot" ||
      paletteStyle === "Neutral" ||
      paletteStyle === "Vibrant" ||
      paletteStyle === "Expressive")
      ? "2025"
      : "2021";
  const args = [source, dark, 0, spec, "phone"] as const;

  switch (paletteStyle) {
    case "Neutral":
      return new SchemeNeutral(...args);
    case "Vibrant":
      return new SchemeVibrant(...args);
    case "Expressive":
      return new SchemeExpressive(...args);
    case "Rainbow":
      return new SchemeRainbow(...args);
    case "FruitSalad":
      return new SchemeFruitSalad(...args);
    case "Monochrome":
      return new SchemeMonochrome(...args);
    case "Fidelity":
      return new SchemeFidelity(...args);
    case "Content":
      return new SchemeContent(...args);
    case "TonalSpot":
    default:
      return new SchemeTonalSpot(...args);
  }
}

function withAlpha(cssColor: string, alpha: number): string {
  const [r, g, b] = parseCssColorToRgb01(cssColor);
  return rgb01ToCss(r, g, b, clamp01(alpha));
}

/**
 * Resolves Material Design dynamic color palettes into Miuix roles,
 * matching upstream `MonetMapping.kt` (`monetColors`).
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
    primaryPalette,
    secondaryPalette,
    tertiaryPalette,
    neutralPalette,
    neutralVariantPalette,
    errorPalette,
  } = buildScheme(keyColor, paletteStyle, colorSpec, dark);

  const pick = (palette: TonalPalette, lightTone: number, darkTone: number) =>
    argbToCss(palette.tone(dark ? darkTone : lightTone));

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
