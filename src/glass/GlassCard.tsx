import React, { type CSSProperties } from "react";
import { CardDefaults, type CardColors } from "../basic/Card";
import { useMiuixTheme } from "../theme/MiuixTheme";
import { cn } from "../utils/cn";

export const GlassCardDefaults = {
  CornerRadius: 20,
  InsideMargin: CardDefaults.InsideMargin,
  /**
   * Translucent fill, mirrors GlassCardDefaults.color() upstream:
   * dark -> onSurfaceContainer @ 0x14/255; light -> surfaceContainer @ 0x8C/255;
   * dynamic dark -> lerp(onSurfaceContainer, secondaryContainer, .30) @ .12;
   * dynamic light -> lerp(background, secondaryContainer, .32) @ .62.
   */
  color: (isDark = true, isDynamic = false) => {
    if (isDynamic) {
      return isDark
        ? "color-mix(in srgb, color-mix(in srgb, var(--miuix-on-surface-container) 70%, var(--miuix-secondary-container)) 12%, transparent)"
        : "color-mix(in srgb, color-mix(in srgb, var(--miuix-background) 68%, var(--miuix-secondary-container)) 62%, transparent)";
    }
    return isDark
      ? "color-mix(in srgb, var(--miuix-on-surface-container) 7.84%, transparent)"
      : "color-mix(in srgb, var(--miuix-surface-container) 54.9%, transparent)";
  },
  colors: (overrides?: Partial<CardColors>, isDark = true, isDynamic = false): CardColors => ({
    color: overrides?.color ?? GlassCardDefaults.color(isDark, isDynamic),
    contentColor: overrides?.contentColor ?? "var(--miuix-on-surface-container)",
  }),
};

export interface GlassCardProps {
  children: React.ReactNode;
  cornerRadius?: number;
  insideMargin?: CSSProperties["padding"];
  colors?: CardColors;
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
  className,
  onClick,
  style,
}: GlassCardProps) {
  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  const resolved = colors ?? GlassCardDefaults.colors(undefined, resolvedDark, Boolean(isDynamicColor));
  return (
    <div
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      style={{
        borderRadius: cornerRadius,
        padding: insideMargin,
        backgroundColor: resolved.color,
        color: resolved.contentColor,
        ...style,
      }}
      className={cn("overflow-hidden", onClick && "miuix-sink cursor-pointer", className)}
    >
      {children}
    </div>
  );
}
