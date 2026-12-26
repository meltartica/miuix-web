import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { darkColorScheme, lightColorScheme, type MiuixColors } from "./Colors";
import { monetColorScheme } from "./MonetMapping";
import { defaultTextStyles, type MiuixTextStyles } from "./TextStyles";

export type ColorSchemeMode =
  | "System"
  | "Light"
  | "Dark"
  | "MonetSystem"
  | "MonetLight"
  | "MonetDark"
  | "system"
  | "light"
  | "dark";

export const ColorSchemeMode = {
  System: "System" as const,
  Light: "Light" as const,
  Dark: "Dark" as const,
  MonetSystem: "MonetSystem" as const,
  MonetLight: "MonetLight" as const,
  MonetDark: "MonetDark" as const,
};

export type ThemePaletteStyle =
  | "TonalSpot"
  | "Neutral"
  | "Vibrant"
  | "Expressive"
  | "Rainbow"
  | "FruitSalad"
  | "Monochrome"
  | "Fidelity"
  | "Content"
  | "Cmf";

export const ThemePaletteStyle = {
  TonalSpot: "TonalSpot" as const,
  Neutral: "Neutral" as const,
  Vibrant: "Vibrant" as const,
  Expressive: "Expressive" as const,
  Rainbow: "Rainbow" as const,
  FruitSalad: "FruitSalad" as const,
  Monochrome: "Monochrome" as const,
  Fidelity: "Fidelity" as const,
  Content: "Content" as const,
  Cmf: "Cmf" as const,
};

export type ThemeColorSpec = "Spec2021" | "Spec2025";

export const ThemeColorSpec = {
  Spec2021: "Spec2021" as const,
  Spec2025: "Spec2025" as const,
};

export interface ThemeController {
  colorSchemeMode: ColorSchemeMode;
  setColorSchemeMode: (mode: ColorSchemeMode) => void;
  lightColors: MiuixColors;
  darkColors: MiuixColors;
  keyColor?: string | null;
  colorSpec: ThemeColorSpec;
  paletteStyle: ThemePaletteStyle;
  isDark?: boolean | null;
}

export function rememberThemeController(
  initialMode: ColorSchemeMode = ColorSchemeMode.System,
  options?: {
    lightColors?: MiuixColors;
    darkColors?: MiuixColors;
    keyColor?: string | null;
    colorSpec?: ThemeColorSpec;
    paletteStyle?: ThemePaletteStyle;
    isDark?: boolean | null;
  },
): ThemeController {
  const [colorSchemeMode, setColorSchemeMode] = useState<ColorSchemeMode>(initialMode);
  const lightColors = useMemo(
    () => options?.lightColors ?? lightColorScheme(),
    [options?.lightColors],
  );
  const darkColors = useMemo(
    () => options?.darkColors ?? darkColorScheme(),
    [options?.darkColors],
  );

  return useMemo(
    () => ({
      colorSchemeMode,
      setColorSchemeMode,
      lightColors,
      darkColors,
      keyColor: options?.keyColor ?? null,
      colorSpec: options?.colorSpec ?? ThemeColorSpec.Spec2021,
      paletteStyle: options?.paletteStyle ?? ThemePaletteStyle.TonalSpot,
      isDark: options?.isDark ?? null,
    }),
    [
      colorSchemeMode,
      lightColors,
      darkColors,
      options?.keyColor,
      options?.colorSpec,
      options?.paletteStyle,
      options?.isDark,
    ],
  );
}

export const useThemeController = rememberThemeController;

export interface MiuixThemeContextValue {
  mode: ColorSchemeMode;
  colorSchemeMode: ColorSchemeMode | null;
  resolvedDark: boolean;
  isDynamicColor: boolean;
  colorScheme: MiuixColors;
  textStyles: MiuixTextStyles;
  paletteStyle: ThemePaletteStyle;
  colorSpec: ThemeColorSpec;
  setMode: (mode: ColorSchemeMode) => void;
  toggleTheme: () => void;
  keyColor?: string;
}

const defaultLight = lightColorScheme();
const defaultStyles = defaultTextStyles();

const MiuixThemeContext = createContext<MiuixThemeContextValue>({
  mode: "system",
  colorSchemeMode: "System",
  resolvedDark: false,
  isDynamicColor: false,
  colorScheme: defaultLight,
  textStyles: defaultStyles,
  paletteStyle: "TonalSpot",
  colorSpec: "Spec2021",
  setMode: () => {},
  toggleTheme: () => {},
});

export function useMiuixTheme(): MiuixThemeContextValue {
  return useContext(MiuixThemeContext);
}

export interface MiuixThemeProps {
  controller?: ThemeController;
  colors?: MiuixColors;
  textStyles?: MiuixTextStyles;
  mode?: ColorSchemeMode;
  defaultMode?: ColorSchemeMode;
  onModeChange?: (mode: ColorSchemeMode) => void;
  keyColor?: string;
  paletteStyle?: ThemePaletteStyle;
  colorSpec?: ThemeColorSpec;
  isDark?: boolean;
  applyToDocument?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function MiuixTheme({
  controller,
  colors,
  textStyles: textStylesProp,
  mode: controlledMode,
  defaultMode = "system",
  onModeChange,
  keyColor: keyColorProp,
  paletteStyle: paletteStyleProp,
  colorSpec: colorSpecProp,
  isDark: isDarkProp,
  applyToDocument = true,
  className = "",
  children,
}: MiuixThemeProps) {
  const [uncontrolledMode, setUncontrolledMode] = useState<ColorSchemeMode>(defaultMode);
  const [systemDark, setSystemDark] = useState(false);

  const mode = controller?.colorSchemeMode ?? controlledMode ?? uncontrolledMode;
  const keyColor = keyColorProp ?? controller?.keyColor ?? undefined;
  const paletteStyle = paletteStyleProp ?? controller?.paletteStyle ?? ThemePaletteStyle.TonalSpot;
  const colorSpec = colorSpecProp ?? controller?.colorSpec ?? ThemeColorSpec.Spec2021;
  const explicitIsDark = isDarkProp ?? controller?.isDark ?? undefined;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    setSystemDark(mql.matches);
    const handler = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  const lowerMode = mode.toLowerCase();
  const isDynamicColor = lowerMode.startsWith("monet");
  const resolvedDark =
    explicitIsDark ??
    (lowerMode === "dark" ||
      lowerMode === "monetdark" ||
      ((lowerMode === "system" || lowerMode === "monetsystem") && systemDark));

  const colorScheme = useMemo(() => {
    if (colors) return colors;
    if (isDynamicColor) {
      return monetColorScheme({
        keyColor: keyColor ?? "#6750A4",
        dark: resolvedDark,
        paletteStyle: keyColor == null ? "TonalSpot" : paletteStyle,
        colorSpec: keyColor == null ? "Spec2021" : colorSpec,
      });
    }
    return resolvedDark
      ? (controller?.darkColors ?? darkColorScheme())
      : (controller?.lightColors ?? lightColorScheme());
  }, [
    colors,
    isDynamicColor,
    keyColor,
    resolvedDark,
    paletteStyle,
    colorSpec,
    controller?.darkColors,
    controller?.lightColors,
  ]);

  const textStyles = useMemo(
    () => textStylesProp ?? defaultTextStyles(),
    [textStylesProp],
  );

  // All 53 upstream `Colors` tokens mapped to `--miuix-*` CSS custom properties.
  const cssVarEntries = useMemo<Array<[string, keyof MiuixColors]>>(
    () => [
      ["--miuix-primary", "primary"],
      ["--miuix-on-primary", "onPrimary"],
      ["--miuix-primary-variant", "primaryVariant"],
      ["--miuix-on-primary-variant", "onPrimaryVariant"],
      ["--miuix-error", "error"],
      ["--miuix-on-error", "onError"],
      ["--miuix-error-container", "errorContainer"],
      ["--miuix-on-error-container", "onErrorContainer"],
      ["--miuix-disabled-primary", "disabledPrimary"],
      ["--miuix-disabled-on-primary", "disabledOnPrimary"],
      ["--miuix-disabled-primary-button", "disabledPrimaryButton"],
      ["--miuix-disabled-on-primary-button", "disabledOnPrimaryButton"],
      ["--miuix-disabled-primary-slider", "disabledPrimarySlider"],
      ["--miuix-primary-container", "primaryContainer"],
      ["--miuix-on-primary-container", "onPrimaryContainer"],
      ["--miuix-secondary", "secondary"],
      ["--miuix-on-secondary", "onSecondary"],
      ["--miuix-secondary-variant", "secondaryVariant"],
      ["--miuix-on-secondary-variant", "onSecondaryVariant"],
      ["--miuix-disabled-secondary", "disabledSecondary"],
      ["--miuix-disabled-on-secondary", "disabledOnSecondary"],
      ["--miuix-disabled-secondary-variant", "disabledSecondaryVariant"],
      ["--miuix-disabled-on-secondary-variant", "disabledOnSecondaryVariant"],
      ["--miuix-secondary-container", "secondaryContainer"],
      ["--miuix-on-secondary-container", "onSecondaryContainer"],
      ["--miuix-secondary-container-variant", "secondaryContainerVariant"],
      ["--miuix-on-secondary-container-variant", "onSecondaryContainerVariant"],
      ["--miuix-tertiary-container", "tertiaryContainer"],
      ["--miuix-on-tertiary-container", "onTertiaryContainer"],
      ["--miuix-tertiary-container-variant", "tertiaryContainerVariant"],
      ["--miuix-background", "background"],
      ["--miuix-on-background", "onBackground"],
      ["--miuix-on-background-variant", "onBackgroundVariant"],
      ["--miuix-surface", "surface"],
      ["--miuix-on-surface", "onSurface"],
      ["--miuix-surface-variant", "surfaceVariant"],
      ["--miuix-on-surface-secondary", "onSurfaceSecondary"],
      ["--miuix-on-surface-variant-summary", "onSurfaceVariantSummary"],
      ["--miuix-on-surface-variant-actions", "onSurfaceVariantActions"],
      ["--miuix-disabled-on-surface", "disabledOnSurface"],
      ["--miuix-surface-container", "surfaceContainer"],
      ["--miuix-on-surface-container", "onSurfaceContainer"],
      ["--miuix-on-surface-container-variant", "onSurfaceContainerVariant"],
      ["--miuix-surface-container-high", "surfaceContainerHigh"],
      ["--miuix-on-surface-container-high", "onSurfaceContainerHigh"],
      ["--miuix-surface-container-highest", "surfaceContainerHighest"],
      ["--miuix-on-surface-container-highest", "onSurfaceContainerHighest"],
      ["--miuix-outline", "outline"],
      ["--miuix-divider-line", "dividerLine"],
      ["--miuix-window-dimming", "windowDimming"],
      ["--miuix-slider-key-point", "sliderKeyPoint"],
      ["--miuix-slider-key-point-fg", "sliderKeyPointForeground"],
      ["--miuix-slider-bg", "sliderBackground"],
    ],
    [],
  );

  useEffect(() => {
    if (!applyToDocument || typeof document === "undefined") return;
    document.documentElement.classList.toggle("dark", resolvedDark);
    const rootStyle = document.documentElement.style;
    if (isDynamicColor || colors) {
      for (const [cssVar, token] of cssVarEntries) {
        const val = colorScheme[token];
        if (val !== undefined) rootStyle.setProperty(cssVar, String(val));
      }
    } else {
      for (const [cssVar] of cssVarEntries) {
        rootStyle.removeProperty(cssVar);
      }
    }
  }, [applyToDocument, resolvedDark, isDynamicColor, colors, colorScheme, cssVarEntries]);

  const scopedStyle = useMemo<React.CSSProperties | undefined>(() => {
    // The scoped dark selector declares its own defaults over inherited document tokens.
    if (!(isDynamicColor || colors)) return undefined;
    const vars: Record<string, string> = {};
    for (const [cssVar, token] of cssVarEntries) {
      const val = colorScheme[token];
      if (val !== undefined) vars[cssVar] = String(val);
    }
    return vars as React.CSSProperties;
  }, [isDynamicColor, colors, colorScheme, cssVarEntries]);

  const setMode = (next: ColorSchemeMode) => {
    if (controller) {
      controller.setColorSchemeMode(next);
    } else if (controlledMode === undefined) {
      setUncontrolledMode(next);
    }
    onModeChange?.(next);
  };

  const toggleTheme = () => {
    setMode(isDynamicColor ? (resolvedDark ? "MonetLight" : "MonetDark") : (resolvedDark ? "light" : "dark"));
  };

  const value = useMemo<MiuixThemeContextValue>(
    () => ({
      mode,
      colorSchemeMode: colors ? null : mode,
      resolvedDark,
      isDynamicColor,
      colorScheme,
      textStyles,
      paletteStyle,
      colorSpec,
      setMode,
      toggleTheme,
      keyColor,
    }),
    [mode, colors, resolvedDark, isDynamicColor, colorScheme, textStyles, paletteStyle, colorSpec, keyColor],
  );

  return (
    <MiuixThemeContext.Provider value={value}>
      <div
        data-miuix-theme={resolvedDark ? "dark" : "light"}
        style={scopedStyle}
        className={`miuix-root ${resolvedDark ? "dark" : ""} ${className}`.trim()}
      >
        {children}
      </div>
    </MiuixThemeContext.Provider>
  );
}
