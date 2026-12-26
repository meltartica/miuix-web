import React from "react";
import { DialogDefaults } from "../basic/Dialog";
import { GlassDialogDefaults } from "./GlassDialog";
import { GlassSurface, type GlassSurfaceProps } from "./GlassSurface";

export { GlassDialogDefaults };

export interface GlassDialogSurfaceProps extends GlassSurfaceProps {
  cornerRadius?: number;
}

/**
 * Glass surface wrapper for dialogs (mirrors `GlassDialogSurface.kt`).
 */
export function GlassDialogSurface({
  cornerRadius = DialogDefaults.CornerRadius,
  shadow = null,
  style,
  ...props
}: GlassDialogSurfaceProps) {
  return (
    <GlassSurface
      dataAttr="dialog"
      shadow={shadow}
      containerColor={GlassDialogDefaults.containerColor()}
      {...props}
      cornerRadius={cornerRadius}
      style={{
        borderRadius: cornerRadius,
        ...style,
      }}
    />
  );
}
