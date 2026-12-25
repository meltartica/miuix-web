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
  const { resolvedDark } = useMiuixTheme();
  if (!enabled) {
    return (
      <div className={cn(cornerRadius > 0 && "overflow-hidden", className)} style={style}>
        {children}
      </div>
    );
  }

  const spec = GlassMaterials[material];
  const filter = `blur(${spec.blurPx}px) saturate(${spec.saturate}%)`;

  return (
    <div
      data-miuix-glass-blur="true"
      style={{
        borderRadius: cornerRadius,
        backgroundColor: resolvedDark ? spec.tintDark : spec.tintLight,
        border:
          stroke === null
            ? "none"
            : stroke ?? `1px solid ${resolvedDark ? spec.edgeDark : spec.edgeLight}`,
        backdropFilter: filter,
        WebkitBackdropFilter: filter,
        boxShadow: shadow === null ? "none" : shadow ?? "var(--miuix-glass-shadow)",
        opacity: alpha < 1 ? alpha : undefined,
        ...style,
      }}
      className={cn(cornerRadius > 0 && "overflow-hidden", className)}
    >
      {children}
    </div>
  );
}

export const GlassPanel = GlassSurface;
