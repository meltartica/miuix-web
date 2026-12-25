import { useEffect, useState } from "react";

/**
 * Predictive-back progress state for glass popups (mirrors `GlassPopupBackProgress.kt`).
 */
export function useGlassPopupBackProgress(
  show: boolean,
  active: boolean,
  retainWhenInactive: boolean,
): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (show || (!active && !retainWhenInactive)) {
      setProgress(0);
    }
  }, [show, active, retainWhenInactive]);

  return progress;
}

/** Preserve normal spring overshoot; only the external gesture fraction is clamped. */
export function popupFractionWithBack(fraction: number, backProgress: number): number {
  return fraction * (1 - Math.min(Math.max(backProgress, 0), 1));
}

/**
 * Scale for the close-rebound momentum handed to the anchor after a predictive back.
 */
export function backReboundMomentum(backProgress: number): number {
  return Math.sqrt(1 - Math.min(Math.max(backProgress, 0), 1));
}
