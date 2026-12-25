import React, { type CSSProperties } from "react";
import { useMiuixTheme } from "../theme/MiuixTheme";
import { cn } from "../utils/cn";

export const GlassFloatingToolbarDefaults = {
  CornerRadius: 50,
  OutSidePadding: "8px 12px",
  fill: () => "var(--miuix-surface-container)",
  stroke: (isDark = true) =>
    isDark
      ? "inset 0 0 0 0.8px rgba(255, 255, 255, 0.07), inset 0.5px 0.5px 0.5px rgba(255, 255, 255, 0.14), inset -0.5px -0.5px 0.5px rgba(255, 255, 255, 0.06)"
      : "inset 0 0 0 0.8px rgba(255, 255, 255, 0.45), inset 0.5px 0.5px 0.5px rgba(255, 255, 255, 0.75), inset -0.5px -0.5px 0.5px rgba(255, 255, 255, 0.35)",
  shadow: () => "0 2px 32px rgba(0, 0, 0, 0.05)",
};

export interface GlassFloatingToolbarProps {
  children: React.ReactNode;
  cornerRadius?: number;
  outSidePadding?: string;
  surfaceAlpha?: number;
  fill?: string;
  stroke?: string | null;
  shadow?: string | null;
  orientation?: "horizontal" | "vertical";
  className?: string;
  style?: CSSProperties;
}

export function GlassFloatingToolbar({
  children,
  cornerRadius = GlassFloatingToolbarDefaults.CornerRadius,
  outSidePadding = GlassFloatingToolbarDefaults.OutSidePadding,
  surfaceAlpha = 1,
  fill,
  stroke,
  shadow,
  orientation = "horizontal",
  className,
  style,
}: GlassFloatingToolbarProps) {
  const { resolvedDark } = useMiuixTheme();
  const resolvedStroke =
    stroke === null ? undefined : (stroke ?? GlassFloatingToolbarDefaults.stroke(resolvedDark));
  const resolvedShadow =
    shadow === null ? undefined : (shadow ?? GlassFloatingToolbarDefaults.shadow());
  const combinedShadow = [resolvedStroke, resolvedShadow].filter(Boolean).join(", ");

  return (
    <div style={{ padding: outSidePadding }} className="pointer-events-none">
      <div
        style={{
          borderRadius: cornerRadius,
          opacity: surfaceAlpha < 1 ? surfaceAlpha : undefined,
          backgroundColor: fill ?? "var(--miuix-glass-toolbar-bg, var(--miuix-glass-thin-bg))",
          backdropFilter: "blur(16px) saturate(160%)",
          WebkitBackdropFilter: "blur(16px) saturate(160%)",
          ...(combinedShadow ? { boxShadow: combinedShadow } : { boxShadow: "none" }),
          ...style,
        }}
        className={cn(
          "pointer-events-auto miuix-glass inline-flex items-center gap-2 p-2",
          orientation === "vertical" ? "flex-col" : "flex-row",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}
