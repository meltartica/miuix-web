import React from "react";
import type { EdgeStrokeBoxProps } from "../material/EdgeStroke";
import type { GlassMaterialSpec } from "../material/GlassMaterials";
import type { GlassShadow } from "../material/GlassShadow";
import type { GlassStyle } from "../material/GlassStyle";
import { GlassPopupDefaults } from "./GlassPopup";
import { GlassSurface, type GlassSurfaceProps } from "./GlassSurface";

/** Size limits and window margin for a glass popup (mirrors `GlassPopupSizing` in `GlassPopupSurface.kt`). */
export interface GlassPopupSizing {
  minWidth?: number;
  maxWidth?: number;
  maxHeight?: number;
  safeMargin?: number;
}

/** Surface appearance of a glass popup (mirrors `GlassPopupVisuals` in `GlassPopupSurface.kt`). */
export interface GlassPopupVisuals {
  style?: GlassStyle;
  alpha?: number;
  stroke?: EdgeStrokeBoxProps | null;
  shadow?: GlassShadow | null;
  material?: GlassMaterialSpec;
  containerColor?: string;
}

export interface GlassPopupSurfaceProps extends GlassSurfaceProps {
  sizing?: GlassPopupSizing;
  cornerRadius?: number;
}

/**
 * Glass popup panel surface container (mirrors `GlassPopupSurface.kt`).
 */
export function GlassPopupSurface({
  sizing,
  cornerRadius = GlassPopupDefaults.CornerRadius,
  style,
  children,
  ...props
}: GlassPopupSurfaceProps) {
  return (
    <GlassSurface
      dataAttr="popup"
      cornerRadius={cornerRadius}
      {...props}
      style={{
        borderRadius: cornerRadius,
        minWidth: sizing?.minWidth,
        maxWidth: sizing?.maxWidth,
        maxHeight: sizing?.maxHeight,
        ...style,
      }}
    >
      {children}
    </GlassSurface>
  );
}
