import React from "react";
import { TextField, TextFieldDefaults, type TextFieldColors, type TextFieldProps } from "../basic/TextField";
import { useMiuixTheme } from "../theme/MiuixTheme";

/** 1:1 with `GlassTextFieldDefaults` in `GlassTextField.kt`. */
export const GlassTextFieldDefaults = {
  CornerRadius: TextFieldDefaults.CornerRadius,
  InsideMargin: TextFieldDefaults.InsideMargin,
  defaultBackgroundColor: (isDark: boolean): string =>
    isDark ? "rgba(255, 255, 255, 0.102)" : "rgba(0, 0, 0, 0.094)",
  defaultLabelColor: (isDark: boolean): string =>
    isDark ? "rgba(255, 255, 255, 0.50)" : "rgba(0, 0, 0, 0.45)",
  textFieldColors: (
    isDarkOrOverrides?: boolean | Partial<TextFieldColors>,
    overrides?: Partial<TextFieldColors>,
  ): TextFieldColors => {
    const isDark = typeof isDarkOrOverrides === "boolean" ? isDarkOrOverrides : true;
    const opts = typeof isDarkOrOverrides === "object" ? isDarkOrOverrides : overrides;
    return TextFieldDefaults.textFieldColors({
      backgroundColor: opts?.backgroundColor ?? GlassTextFieldDefaults.defaultBackgroundColor(isDark),
      labelColor: opts?.labelColor ?? GlassTextFieldDefaults.defaultLabelColor(isDark),
      borderColor: opts?.borderColor ?? "var(--miuix-primary)",
    });
  },
};

export interface GlassTextFieldProps extends TextFieldProps {}

/**
 * A [TextField] styled for translucent glass surfaces such as [GlassDialog] and
 * [GlassBottomSheet] (1:1 with `GlassTextField.kt`: purely tonal fill, no backdrop blur).
 */
export function GlassTextField({
  colors,
  cornerRadius = GlassTextFieldDefaults.CornerRadius,
  insideMargin = GlassTextFieldDefaults.InsideMargin,
  ...rest
}: GlassTextFieldProps) {
  const { resolvedDark } = useMiuixTheme();
  const resolvedColors = colors ?? GlassTextFieldDefaults.textFieldColors(resolvedDark);

  return (
    <TextField
      colors={resolvedColors}
      cornerRadius={cornerRadius}
      insideMargin={insideMargin}
      {...rest}
    />
  );
}
