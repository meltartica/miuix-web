import React from "react";
import { cn } from "../utils/cn";
import { GlassNavigationBarDefaults } from "./GlassNavigationBar";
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
  height = GlassNavigationBarDefaults.Height - GlassNavigationBarDefaults.IndicatorPaddingVertical * 2,
  color = "var(--miuix-nav-indicator)",
  pressedColor = "var(--miuix-nav-indicator-pressed, var(--miuix-nav-indicator))",
  scaleOnPress = true,
  className,
  style,
}: GlassNavigationIndicatorProps) {
  const scale = pressed && scaleOnPress ? glassPressScale(height) : 1;

  return (
    <div
      aria-hidden="true"
      className={cn("rounded-full transition-transform duration-150", className)}
      style={{
        backgroundColor: pressed ? pressedColor : color,
        transform: scale !== 1 ? `scale(${scale})` : undefined,
        ...style,
      }}
    />
  );
}
