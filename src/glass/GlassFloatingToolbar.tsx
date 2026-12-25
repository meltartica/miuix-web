import React, { type CSSProperties } from "react";
import { cn } from "../utils/cn";

export const GlassFloatingToolbarDefaults = {
  CornerRadius: 50,
  OutSidePadding: "8px 12px",
  fill: () => "var(--miuix-surface-container)",
  stroke: () => "1px solid rgba(255, 255, 255, 0.25)",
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
  return (
    <div style={{ padding: outSidePadding }}>
      <div
        style={{
          borderRadius: cornerRadius,
          opacity: surfaceAlpha < 1 ? surfaceAlpha : undefined,
          ...(fill ? { backgroundColor: fill } : undefined),
          ...(stroke === null ? { border: "none" } : stroke ? { border: stroke } : undefined),
          ...(shadow === null ? { boxShadow: "none" } : shadow ? { boxShadow: shadow } : undefined),
          ...style,
        }}
        className={cn(
          "miuix-glass inline-flex items-center gap-1.5",
          orientation === "vertical" ? "flex-col px-2 py-3" : "flex-row px-3 py-2",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}
