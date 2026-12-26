import React from "react";
import { useFolmeSpring } from "../anim/folmeSpring";
import { useMiuixTheme } from "../theme/MiuixTheme";
import { cn } from "../utils/cn";
import { GlassMotion } from "./GlassMotion";
import { glassPressScale } from "./GlassPress";

export interface GlassNavigationIndicatorProps {
  pressed?: boolean;
  height?: number;
  color?: string;
  pressedColor?: string;
  scaleOnPress?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Selected destination pill surface shared by glass navigation bar and rail
 * (mirrors `GlassNavigationIndicator.kt`).
 */
export function GlassNavigationIndicator({
  pressed = false,
  height = 48,
  color,
  pressedColor,
  scaleOnPress = true,
  className,
  style,
}: GlassNavigationIndicatorProps) {
  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  const scale = useFolmeSpring(
    pressed && scaleOnPress ? glassPressScale(height) : 1,
    pressed ? GlassMotion.pressDown() : GlassMotion.pressUp(),
  );

  const defaultColor = isDynamicColor
    ? `color-mix(in srgb, var(--miuix-primary) ${resolvedDark ? "12%" : "6%"}, transparent)`
    : resolvedDark
      ? "rgba(255, 255, 255, 0.12)"
      : "rgba(0, 0, 0, 0.06)";
  const defaultPressedColor = isDynamicColor
    ? `color-mix(in srgb, var(--miuix-primary) ${resolvedDark ? "26%" : "16%"}, transparent)`
    : resolvedDark
      ? "rgba(255, 255, 255, 0.26)"
      : "rgba(0, 0, 0, 0.16)";

  return (
    <div
      aria-hidden="true"
      className={cn("rounded-full transition-colors duration-200", className)}
      style={{
        backgroundColor: pressed ? (pressedColor ?? defaultPressedColor) : (color ?? defaultColor),
        transform: scale !== 1 ? `scale(${scale.toFixed(4)})` : undefined,
        ...style,
      }}
    />
  );
}
