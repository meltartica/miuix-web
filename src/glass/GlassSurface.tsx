import React from "react";
import { GlassRimOverlay } from "../material/EdgeStroke";
import {
  GlassShadowsCss,
  resolveGlassEdgeStroke,
  resolveGlassMaterialStyle,
  scaleGlassShadow,
  type GlassMaterialVariant,
} from "../material/GlassMaterials";
import { useSquircleClip } from "../squircle/useSquircle";
import { useMiuixTheme } from "../theme/MiuixTheme";
import { cn } from "../utils/cn";

export interface GlassSurfaceProps {
  material?: GlassMaterialVariant;
  cornerRadius?: number;
  alpha?: number;
  stroke?: string | null;
  shadow?: string | null;
  containerColor?: string;
  dataAttr?: "toolbar" | "dialog" | "sheet" | "popup";
  enabled?: boolean;
  shading?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export function GlassSurface({
  material,
  cornerRadius = 24,
  alpha = 1,
  stroke,
  shadow,
  containerColor,
  dataAttr = "toolbar",
  enabled = true,
  shading = false,
  className,
  style,
  children,
}: GlassSurfaceProps) {
  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  const squircle = useSquircleClip({ cornerRadius });
  if (!enabled) {
    return (
      <div
        ref={squircle.ref}
        className={cn(cornerRadius > 0 && "overflow-hidden", className)}
        style={{
          ...squircle.style,
          borderRadius: cornerRadius > 0 ? cornerRadius : undefined,
          backgroundColor: containerColor,
          ...style,
        }}
      >
        {children}
      </div>
    );
  }

  const mat = resolveGlassMaterialStyle(material, {
    resolvedDark,
    isDynamicColor,
    alpha,
    defaultPreset:
      dataAttr === "dialog" || dataAttr === "sheet"
        ? "dialog"
        : dataAttr === "popup"
          ? "popupView"
          : "puredThin",
    dynamicTintVar:
      dataAttr === "dialog"
        ? "var(--miuix-surface-container-high)"
        : dataAttr === "sheet" || dataAttr === "popup"
          ? "var(--miuix-surface-container)"
          : "var(--miuix-surface-container-high)",
    dynamicTintAlpha: dataAttr === "toolbar" ? 0.6 : 0.72,
  });
  const resolvedStroke =
    stroke === null
      ? undefined
      : (stroke ??
        resolveGlassEdgeStroke(
          dataAttr === "dialog" || dataAttr === "popup" ? "small" : "middle",
          resolvedDark,
          alpha,
        ));
  const resolvedShadow =
    shadow === null ? undefined : scaleGlassShadow(shadow ?? GlassShadowsCss.Regular, alpha);
  const combinedShadow = [resolvedStroke !== "none" ? resolvedStroke : undefined, resolvedShadow]
    .filter(Boolean)
    .join(", ");

  const dataProps =
    dataAttr === "dialog"
      ? { "data-miuix-glass-dialog": "true" }
      : dataAttr === "sheet"
        ? { "data-miuix-glass-sheet": "true" }
        : dataAttr === "popup"
          ? { "data-miuix-glass-popup": "true" }
          : { "data-miuix-glass-toolbar": "true" };

  return (
    <div
      ref={squircle.ref}
      data-miuix-glass-blur="true"
      {...dataProps}
      style={{
        ...squircle.style,
        borderRadius: cornerRadius,
        backgroundColor: mat.backgroundColor,
        backdropFilter: mat.backdropFilter,
        WebkitBackdropFilter: mat.backdropFilter,
        boxShadow: combinedShadow || "none",
        ...style,
      }}
      className={cn(cornerRadius > 0 && "overflow-hidden", className)}
    >
      {children}
      {shading ? <GlassRimOverlay cornerRadius={cornerRadius} alpha={alpha} /> : null}
    </div>
  );
}

export const GlassPanel = GlassSurface;
