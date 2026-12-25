import { GlassMotion } from "./GlassMotion";

/**
 * Returns the scale applied to a pressed surface (mirrors `glassPressScale` in `GlassPress.kt`).
 *
 * The inset is a fixed pixel amount rather than a proportion, so smaller surfaces scale more,
 * subject to `GlassMotion.PRESS_SCALE_MIN`.
 *
 * @param shorterSidePx Shorter surface side, in CSS pixels.
 * @param density Pixels per dp (defaults to 1 on web).
 */
export function glassPressScale(shorterSidePx: number, density: number = 1): number {
  if (shorterSidePx <= 0) return 1;
  return Math.max(
    (shorterSidePx - GlassMotion.PRESS_INSET_DP * density) / shorterSidePx,
    GlassMotion.PRESS_SCALE_MIN,
  );
}
