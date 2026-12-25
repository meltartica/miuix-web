import { monetColorScheme } from "./MonetMapping";
import type { ThemeColorSpec, ThemePaletteStyle } from "./MiuixTheme";

export interface MiuixColors {
  primary: string;
  onPrimary: string;
  primaryVariant: string;
  onPrimaryVariant: string;
  error: string;
  onError: string;
  errorContainer: string;
  onErrorContainer: string;
  disabledPrimary: string;
  disabledOnPrimary: string;
  disabledPrimaryButton: string;
  disabledOnPrimaryButton: string;
  disabledPrimarySlider: string;
  primaryContainer: string;
  onPrimaryContainer: string;
  secondary: string;
  onSecondary: string;
  secondaryVariant: string;
  onSecondaryVariant: string;
  disabledSecondary: string;
  disabledOnSecondary: string;
  disabledSecondaryVariant: string;
  disabledOnSecondaryVariant: string;
  secondaryContainer: string;
  onSecondaryContainer: string;
  secondaryContainerVariant: string;
  onSecondaryContainerVariant: string;
  tertiaryContainer: string;
  onTertiaryContainer: string;
  tertiaryContainerVariant: string;
  background: string;
  onBackground: string;
  onBackgroundVariant: string;
  surface: string;
  onSurface: string;
  surfaceVariant: string;
  onSurfaceSecondary: string;
  onSurfaceVariantSummary: string;
  onSurfaceVariantActions: string;
  disabledOnSurface: string;
  surfaceContainer: string;
  onSurfaceContainer: string;
  onSurfaceContainerVariant: string;
  surfaceContainerHigh: string;
  onSurfaceContainerHigh: string;
  surfaceContainerHighest: string;
  onSurfaceContainerHighest: string;
  outline: string;
  dividerLine: string;
  windowDimming: string;
  sliderKeyPoint: string;
  sliderKeyPointForeground: string;
  sliderBackground: string;
}

export function lightColorScheme(overrides?: Partial<MiuixColors>): MiuixColors {
  return {
    primary: "#3482FF",
    onPrimary: "#FFFFFF",
    primaryVariant: "#3482FF",
    onPrimaryVariant: "#AECDFF",
    error: "#E94634",
    onError: "#FFFFFF",
    errorContainer: "#FDF6F4",
    onErrorContainer: "#410002",
    disabledPrimary: "#C2D9FF",
    disabledOnPrimary: "#F3F8FF",
    disabledPrimaryButton: "#C2D9FF",
    disabledOnPrimaryButton: "#FFFFFF",
    disabledPrimarySlider: "#B8CFF5",
    primaryContainer: "#5D9BFF",
    onPrimaryContainer: "#FFFFFF",
    secondary: "#E6E6E6",
    onSecondary: "#FFFFFF",
    secondaryVariant: "#F0F0F0",
    onSecondaryVariant: "#303030",
    disabledSecondary: "#F0F0F0",
    disabledOnSecondary: "#FCFCFC",
    disabledSecondaryVariant: "#F2F2F2",
    disabledOnSecondaryVariant: "#B2B2B2",
    secondaryContainer: "#F0F0F0",
    onSecondaryContainer: "#A9A9A9",
    secondaryContainerVariant: "#F0F0F0",
    onSecondaryContainerVariant: "#A8A8A8",
    tertiaryContainer: "#EAF2FF",
    onTertiaryContainer: "#3482FF",
    tertiaryContainerVariant: "#EAF2FF",
    background: "#FFFFFF",
    onBackground: "#000000",
    onBackgroundVariant: "#8C93B0",
    surface: "#F7F7F7",
    onSurface: "#000000",
    surfaceVariant: "#FFFFFF",
    onSurfaceSecondary: "rgba(0, 0, 0, 0.8)",
    onSurfaceVariantSummary: "rgba(0, 0, 0, 0.6)",
    onSurfaceVariantActions: "rgba(0, 0, 0, 0.4)",
    disabledOnSurface: "#B2B2B2",
    surfaceContainer: "#FFFFFF",
    onSurfaceContainer: "#000000",
    onSurfaceContainerVariant: "#959595",
    surfaceContainerHigh: "#F0F0F0",
    onSurfaceContainerHigh: "#A2A2A2",
    surfaceContainerHighest: "#E8E8E8",
    onSurfaceContainerHighest: "#000000",
    outline: "#D9D9D9",
    dividerLine: "#E0E0E0",
    windowDimming: "rgba(0, 0, 0, 0.3)",
    sliderKeyPoint: "rgba(163, 179, 205, 0.3)",
    sliderKeyPointForeground: "#6EB5FF",
    sliderBackground: "rgba(0, 0, 0, 0.06)",
    ...overrides,
  };
}

export function darkColorScheme(overrides?: Partial<MiuixColors>): MiuixColors {
  return {
    primary: "#277AF7",
    onPrimary: "#FFFFFF",
    primaryVariant: "#0073DD",
    onPrimaryVariant: "#99C7F1",
    error: "#F12522",
    onError: "#690005",
    errorContainer: "#2E0603",
    onErrorContainer: "#FFDAD6",
    disabledPrimary: "#253E64",
    disabledOnPrimary: "#677993",
    disabledPrimaryButton: "#253E64",
    disabledOnPrimaryButton: "#677893",
    disabledPrimarySlider: "#44587C",
    primaryContainer: "#338FE4",
    onPrimaryContainer: "#FFFFFF",
    secondary: "#505050",
    onSecondary: "#FFFFFF",
    secondaryVariant: "#434343",
    onSecondaryVariant: "#D9D9D9",
    disabledSecondary: "#3F3F3F",
    disabledOnSecondary: "#797979",
    disabledSecondaryVariant: "#404040",
    disabledOnSecondaryVariant: "#707170",
    secondaryContainer: "#434343",
    onSecondaryContainer: "#7C7C7C",
    secondaryContainerVariant: "#4F4F4F",
    onSecondaryContainerVariant: "#959595",
    tertiaryContainer: "#2B3B54",
    onTertiaryContainer: "#4788FF",
    tertiaryContainerVariant: "#505050",
    background: "#242424",
    onBackground: "rgba(255, 255, 255, 0.9)",
    onBackgroundVariant: "#787E96",
    surface: "#000000",
    onSurface: "#F2F2F2",
    surfaceVariant: "#242424",
    onSurfaceSecondary: "rgba(255, 255, 255, 0.8)",
    onSurfaceVariantSummary: "rgba(255, 255, 255, 0.5)",
    onSurfaceVariantActions: "rgba(255, 255, 255, 0.4)",
    disabledOnSurface: "#666666",
    surfaceContainer: "#242424",
    onSurfaceContainer: "rgba(255, 255, 255, 0.9)",
    onSurfaceContainerVariant: "#737373",
    surfaceContainerHigh: "#292929",
    onSurfaceContainerHigh: "#666666",
    surfaceContainerHighest: "#2D2D2D",
    onSurfaceContainerHighest: "#E9E9E9",
    outline: "#404040",
    dividerLine: "#393939",
    windowDimming: "rgba(0, 0, 0, 0.6)",
    sliderKeyPoint: "rgba(122, 138, 166, 0.3)",
    sliderKeyPointForeground: "#5DAAFF",
    sliderBackground: "rgba(255, 255, 255, 0.15)",
    ...overrides,
  };
}

/**
 * Generates a Material Design dynamic Monet color scheme seeded from `keyColor`
 * with the specified `paletteStyle` and `colorSpec` (`Spec2021` / `Spec2025`),
 * matching upstream `platformDynamicColors(dark)`.
 */
export function platformDynamicColors(
  dark = false,
  keyColor = "#6750A4",
  paletteStyle: ThemePaletteStyle = "TonalSpot",
  colorSpec: ThemeColorSpec = "Spec2021",
): MiuixColors {
  return monetColorScheme({ keyColor, dark, paletteStyle, colorSpec });
}
