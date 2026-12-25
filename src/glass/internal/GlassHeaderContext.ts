import { createContext, useContext } from "react";
import type { EdgeStrokeBoxProps } from "../../material/EdgeStroke";
import type { GlassMaterialSpec } from "../../material/GlassMaterials";
import type { GlassShadow } from "../../material/GlassShadow";
import type { GlassStyle } from "../../material/GlassStyle";

/**
 * Header-level glass configuration shared with nested header controls
 * (mirrors `GlassHeaderContext.kt`).
 */
export interface GlassHeaderContextValue {
  backdrop?: unknown;
  buttonBackdrop?: unknown;
  material: GlassMaterialSpec;
  underlayMaterial?: GlassMaterialSpec | null;
  buttonUnderlayMaterial?: GlassMaterialSpec | null;
  floating: boolean;
  alpha: number;
  materialProgress: number;
  keepMaterial: boolean;
  style: GlassStyle;
  size: number;
  cornerRadius: number;
  fill: string;
  stroke?: EdgeStrokeBoxProps | null;
  shadow?: GlassShadow | null;
  onButtonBackdropConsumerChange?: ((delta: number) => void) | null;
}

export const GlassHeaderContext = createContext<GlassHeaderContextValue | null>(null);

export function useGlassHeaderContext(): GlassHeaderContextValue | null {
  return useContext(GlassHeaderContext);
}
