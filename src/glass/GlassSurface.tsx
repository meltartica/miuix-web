import React from "react";
import { GlassMaterials, type GlassMaterialVariant } from "../material/GlassMaterials";
import { useMiuixTheme } from "../theme/MiuixTheme";
import { cn } from "../utils/cn";

export interface GlassSurfaceProps {
  material?: GlassMaterialVariant;
  cornerRadius?: number;
  alpha?: number;
  stroke?: string | null;
  shadow?: string | null;
  enabled?: boolean;
  shading?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export function GlassSurface({
  material = "Regular",
  cornerRadius = 20,
  alpha = 1,
  stroke,
  shadow,
  enabled = true,
  className,
  style,
  children,
}: GlassSurfaceProps) {
  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  if (!enabled) {
    return (
      <div className={cn(cornerRadius > 0 && "overflow-hidden", className)} style={style}>
        {children}
      </div>
    );
  }

  const spec = GlassMaterials[material];
  const filter = `blur(${spec.blurPx}px) saturate(${spec.saturate}%)`;
  const baseTint = resolvedDark ? spec.tintDark : spec.tintLight;
  const resolvedBg = isDynamicColor
    ? `color-mix(in srgb, ${baseTint} 55%, color-mix(in srgb, var(--miuix-surface-container-high) 60%, transparent))`
    : alpha < 1
      ? `color-mix(in srgb, ${baseTint} ${Math.round(alpha * 100)}%, transparent)`
      : baseTint;
  const resolvedStroke =
    stroke === null
      ? undefined
      : stroke ??
        (resolvedDark
          ? "inset 0 0 0 0.8px rgba(255, 255, 255, 0.08), inset 0.5px 0.5px 0.5px rgba(255, 255, 255, 0.16)"
          : "inset 0 0 0 0.8px rgba(255, 255, 255, 0.55), inset 0.5px 0.5px 0.5px rgba(255, 255, 255, 0.85)");
  const resolvedShadow =
    shadow === null ? undefined : shadow ?? "0 2px 32px rgba(0, 0, 0, 0.05)";
  const combinedShadow = [resolvedStroke, resolvedShadow].filter(Boolean).join(", ");

  return (
    <div
      data-miuix-glass-blur="true"
      style={{
        borderRadius: cornerRadius,
        backgroundColor: resolvedBg,
        backdropFilter: filter,
        WebkitBackdropFilter: filter,
        ...(combinedShadow ? { boxShadow: combinedShadow } : { boxShadow: "none" }),
        ...style,
      }}
      className={cn("miuix-glass", cornerRadius > 0 && "overflow-hidden", className)}
    >
      {children}
    </div>
  );
}

export const GlassPanel = GlassSurface;
