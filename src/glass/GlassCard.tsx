import React, { createContext, useContext, type CSSProperties } from "react";
import { Card, CardDefaults, type CardColors, type PressFeedbackType } from "../basic/Card";
import { useMiuixTheme } from "../theme/MiuixTheme";

/** Mirrors upstream `LocalGlassSheetOpaqueCards` for non-blurred light/dynamic sheets. */
export const GlassSheetOpaqueCardsContext = createContext(false);

export const GlassCardDefaults = {
  CornerRadius: 20,
  InsideMargin: CardDefaults.InsideMargin,
  /**
   * Translucent fill, mirrors GlassCardDefaults.color() upstream:
   * dark -> onSurfaceContainer @ 0x14/255; light -> surfaceContainer @ 0x8C/255;
   * dynamic dark -> lerp(onSurfaceContainer, secondaryContainer, .30) @ .12;
   * dynamic light -> lerp(background, secondaryContainer, .32) @ .62.
   */
  color: (isDark = true, isDynamic = false, opaqueInSheet = false) => {
    if (opaqueInSheet) return "var(--miuix-surface-container)";
    if (isDynamic) {
      return isDark
        ? "color-mix(in srgb, color-mix(in srgb, var(--miuix-on-surface-container) 70%, var(--miuix-secondary-container)) 12%, transparent)"
        : "color-mix(in srgb, color-mix(in srgb, var(--miuix-background) 68%, var(--miuix-secondary-container)) 62%, transparent)";
    }
    return isDark
      ? "rgba(255, 255, 255, 0.0784)"
      : "color-mix(in srgb, var(--miuix-surface-container) 54.9%, transparent)";
  },
  colors: (
    overrides?: Partial<CardColors>,
    isDark = true,
    isDynamic = false,
    opaqueInSheet = false,
  ): CardColors => ({
    color: overrides?.color ?? GlassCardDefaults.color(isDark, isDynamic, opaqueInSheet),
    contentColor: overrides?.contentColor ?? "var(--miuix-on-surface-container)",
  }),
};

export interface GlassCardProps {
  children: React.ReactNode;
  cornerRadius?: number;
  insideMargin?: CSSProperties["padding"];
  colors?: CardColors;
  pressFeedbackType?: PressFeedbackType;
  showIndication?: boolean;
  holdDownState?: boolean;
  onClick?: () => void;
  onLongPress?: () => void;
  className?: string;
  style?: CSSProperties;
}

export function GlassCard({
  children,
  cornerRadius = GlassCardDefaults.CornerRadius,
  insideMargin,
  colors,
  pressFeedbackType = "none",
  holdDownState = false,
  onClick,
  onLongPress,
  className,
  style,
}: GlassCardProps) {
  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  const opaqueInSheet = useContext(GlassSheetOpaqueCardsContext);
  const resolved =
    colors ??
    GlassCardDefaults.colors(undefined, resolvedDark, Boolean(isDynamicColor), opaqueInSheet);
  return (
    <Card
      cornerRadius={cornerRadius}
      insideMargin={insideMargin}
      colors={resolved}
      pressFeedbackType={pressFeedbackType}
      holdDownState={holdDownState}
      onClick={onClick}
      onLongPress={onLongPress}
      className={className}
      style={style}
    >
      {children}
    </Card>
  );
}
