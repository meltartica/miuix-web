import React, { type CSSProperties } from "react";
import {
  GlassShadowsCss,
  resolveGlassEdgeStroke,
  resolveGlassMaterialStyle,
  scaleGlassShadow,
  type GlassMaterialVariant,
} from "../material/GlassMaterials";
import { useMiuixTheme } from "../theme/MiuixTheme";
import { cn } from "../utils/cn";

export const GlassFloatingToolbarDefaults = {
  CornerRadius: 50,
  OutSidePadding: "8px 12px",
  fill: () => "var(--miuix-surface-container)",
  stroke: (isDark = true, alpha = 1) => resolveGlassEdgeStroke("middle", isDark, alpha),
  shadow: () => GlassShadowsCss.Regular,
};

export interface GlassFloatingToolbarProps {
  children: React.ReactNode;
  cornerRadius?: number;
  outSidePadding?: string;
  surfaceAlpha?: number;
  material?: GlassMaterialVariant;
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
  material,
  fill,
  stroke,
  shadow,
  orientation = "horizontal",
  className,
  style,
}: GlassFloatingToolbarProps) {
  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  const mat = resolveGlassMaterialStyle(material, {
    resolvedDark,
    isDynamicColor,
    alpha: surfaceAlpha,
    defaultPreset: "puredThin",
  });
  const resolvedStroke =
    stroke === null
      ? undefined
      : (stroke ?? GlassFloatingToolbarDefaults.stroke(resolvedDark, surfaceAlpha));
  const resolvedShadow =
    shadow === null
      ? undefined
      : scaleGlassShadow(shadow ?? GlassFloatingToolbarDefaults.shadow(), surfaceAlpha);
  const combinedShadow = [resolvedStroke !== "none" ? resolvedStroke : undefined, resolvedShadow]
    .filter(Boolean)
    .join(", ");

  return (
    <div style={{ padding: outSidePadding }} className="pointer-events-none">
      <div
        data-miuix-glass-blur="true"
        data-miuix-glass-toolbar="true"
        onClick={(e) => e.stopPropagation()}
        style={
          {
            borderRadius: cornerRadius,
            backgroundColor: mat.backgroundColor,
            backdropFilter: mat.backdropFilter,
            WebkitBackdropFilter: mat.backdropFilter,
            boxShadow: combinedShadow || "none",
            ...(fill ? { "--miuix-glass-toolbar-fallback": fill } : {}),
            ...style,
          } as CSSProperties
        }
        className={cn(
          "pointer-events-auto inline-flex items-center gap-2 p-2",
          orientation === "vertical" ? "flex-col" : "flex-row",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}
