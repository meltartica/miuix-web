import { useMemo } from "react";
export { GlassTransformPopup } from "./GlassPopup";

/**
 * Anchor state for `GlassTransformPopup` / `GlassDropdownPopup` (mirrors `GlassTransformPopup.kt`).
 */
export interface GlassPopupAnchor {
  secondaryBackProgress: number;
  dropdownRetainedValueAlpha: number;
  surfaceMaterialAlpha: number;
}

export function rememberGlassPopupAnchor(): GlassPopupAnchor {
  return {
    secondaryBackProgress: 0,
    dropdownRetainedValueAlpha: 0,
    surfaceMaterialAlpha: 1,
  };
}

export function useGlassPopupAnchor(): GlassPopupAnchor {
  return useMemo(() => rememberGlassPopupAnchor(), []);
}
