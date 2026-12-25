import type { FolmeSpringConfig } from "../anim/folmeSpring";
import { GlassMotion } from "./GlassMotion";

/** Unscaled drag-target bounds, in pixels, before the indicator's press transform (mirrors `NavigationDragTarget.kt`). */
export interface NavigationDragTarget {
  left: number;
  right: number;
  following: boolean;
  movingRight: boolean;
}

export function getNavigationDragTargetSprings(target: NavigationDragTarget): {
  leftSpring: FolmeSpringConfig;
  rightSpring: FolmeSpringConfig;
} {
  return {
    leftSpring: target.following
      ? GlassMotion.navDragFollow()
      : GlassMotion.edgeSpring(!target.movingRight),
    rightSpring: target.following
      ? GlassMotion.navDragFollow()
      : GlassMotion.edgeSpring(target.movingRight),
  };
}

/**
 * Computes same-item drag-trail and cross-item edge-spring targets.
 */
export function navigationDragTarget(
  left: number,
  width: number,
  minLeft: number,
  maxRight: number,
  delta: number,
  changedItem: boolean,
): NavigationDragTarget {
  const maxStart = Math.max(maxRight - width, minLeft);
  const start = Math.min(Math.max(left, minLeft), maxStart);
  const end = start + width;
  const trail = changedItem ? 0 : Math.min(Math.abs(delta) * 4, 60);
  return {
    left: delta > 0 && end < maxRight ? start - trail : start,
    right: delta < 0 && start > minLeft ? end + trail : end,
    following: !changedItem,
    movingRight: delta > 0,
  };
}

/** Limits rendered edges to the outermost items without stopping the underlying spring. */
export function navigationIndicatorBounds(
  left: number,
  right: number,
  containerWidth: number,
  inset: number,
  endInset: number = inset,
): { start: number; end: number } {
  const halfWidth = Math.max(containerWidth, 0) / 2;
  const min = Math.min(Math.max(inset, 0), halfWidth);
  const max = Math.max(containerWidth - Math.max(endInset, 0), min);
  const start = Math.min(Math.max(left, min), max);
  return {
    start,
    end: Math.min(Math.max(right, start), max),
  };
}

/** Inverse mapping used by hit testing and drag spring targets for variable-width tabs. */
export function navigationSlotAt(position: number, widths: readonly number[]): number {
  let start = 0;
  for (let index = 0; index < widths.length; index++) {
    const width = widths[index]!;
    if (position < start + width || index === widths.length - 1) {
      return index + (position - start) / Math.max(width, 1);
    }
    start += width;
  }
  return 0;
}

/** Interpolates the held width between destination centres without a jump at hit boundaries. */
export function navigationDragWidth(position: number, widths: readonly number[]): number {
  if (widths.length === 0) return 0;
  let centre = widths[0]! / 2;
  if (position <= centre) return widths[0]!;
  for (let index = 1; index < widths.length; index++) {
    const nextCentre = centre + (widths[index - 1]! + widths[index]!) / 2;
    if (position <= nextCentre) {
      const fraction = Math.min(
        Math.max((position - centre) / Math.max(nextCentre - centre, 1), 0),
        1,
      );
      return widths[index - 1]! + (widths[index]! - widths[index - 1]!) * fraction;
    }
    centre = nextCentre;
  }
  return widths[widths.length - 1]!;
}
