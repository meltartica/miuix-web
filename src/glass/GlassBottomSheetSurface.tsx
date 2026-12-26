import React from "react";
import { BottomSheetDefaults } from "../basic/BottomSheet";
import { GlassBottomSheetDefaults } from "./GlassBottomSheet";
import { GlassSurface, type GlassSurfaceProps } from "./GlassSurface";

export { GlassBottomSheetDefaults };

export interface GlassBottomSheetSurfaceProps extends GlassSurfaceProps {
  cornerRadius?: number;
}

/**
 * Glass surface wrapper for bottom sheets with rounded top corners
 * (mirrors `GlassBottomSheetSurface.kt`).
 */
export function GlassBottomSheetSurface({
  cornerRadius = BottomSheetDefaults.cornerRadius,
  shadow = null,
  style,
  ...props
}: GlassBottomSheetSurfaceProps) {
  return (
    <GlassSurface
      dataAttr="sheet"
      shadow={shadow}
      containerColor={GlassBottomSheetDefaults.containerColor()}
      {...props}
      cornerRadius={cornerRadius}
      style={{
        borderTopLeftRadius: cornerRadius,
        borderTopRightRadius: cornerRadius,
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
        ...style,
      }}
    />
  );
}
