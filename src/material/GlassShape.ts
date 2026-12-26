// Copyright 2026, compose-miuix-ui contributors
// SPDX-License-Identifier: Apache-2.0
// 1:1 port of D:\Dev\Projects\miuix\miuix-material\...\GlassShape.kt

import {
  createSquircleRectSvgPath,
  resolveLogicalCorners,
  SquircleDefaults,
} from "../squircle/SquirclePath";

/**
 * Defines the silhouette of a glass surface with optional per-corner radii and continuous
 * corner smoothing (`0` = circular arc, `1` = continuous squircle profile).
 */
export class GlassShape {
  readonly topStart: number;
  readonly topEnd: number;
  readonly bottomEnd: number;
  readonly bottomStart: number;
  readonly smoothing: number;

  constructor(
    topStart: number,
    topEnd: number,
    bottomEnd: number,
    bottomStart: number,
    smoothing: number = 1,
  ) {
    this.topStart = topStart;
    this.topEnd = topEnd;
    this.bottomEnd = bottomEnd;
    this.bottomStart = bottomStart;
    this.smoothing = smoothing;
  }

  /**
   * Whether the SDF silhouette diverges from a plain rounded rectangle at `[width, height]`.
   * Capsules, circles, rectangles, and shapes with zero smoothing match plain rounded rects,
   * so hardware `border-radius` clipping suffices without a continuous mask path.
   */
  requiresContinuousMask(width: number, height: number): boolean {
    if (this.smoothing <= 0.001 || width <= 0 || height <= 0) return false;
    const minHalf = Math.min(width, height) * 0.5;
    return (
      this.cornerDiverges(this.topStart, minHalf) ||
      this.cornerDiverges(this.topEnd, minHalf) ||
      this.cornerDiverges(this.bottomEnd, minHalf) ||
      this.cornerDiverges(this.bottomStart, minHalf)
    );
  }

  private cornerDiverges(corner: number, minHalf: number): boolean {
    const r = Math.max(0, Math.min(corner, minHalf));
    return r >= 0.5 && minHalf - r > 1.0;
  }

  /**
   * Returns the continuous squircle SVG path for this shape at `[width, height]`.
   */
  toSquirclePath(width: number, height: number, isRtl = false): string {
    const phys = resolveLogicalCorners(
      this.topStart,
      this.topEnd,
      this.bottomEnd,
      this.bottomStart,
      isRtl,
    );
    const ext =
      this.smoothing <= 0
        ? SquircleDefaults.ExtensionMin
        : 1 + (SquircleDefaults.Extension - 1) * Math.max(0, Math.min(1, this.smoothing));
    return createSquircleRectSvgPath(
      width,
      height,
      phys.topLeft,
      phys.topRight,
      phys.bottomRight,
      phys.bottomLeft,
      ext,
      this.smoothing > 0.001,
    );
  }

  copy(overrides?: {
    topStart?: number;
    topEnd?: number;
    bottomEnd?: number;
    bottomStart?: number;
    smoothing?: number;
  }): GlassShape {
    return new GlassShape(
      overrides?.topStart ?? this.topStart,
      overrides?.topEnd ?? this.topEnd,
      overrides?.bottomEnd ?? this.bottomEnd,
      overrides?.bottomStart ?? this.bottomStart,
      overrides?.smoothing ?? this.smoothing,
    );
  }

  equals(other: unknown): boolean {
    if (this === other) return true;
    if (!(other instanceof GlassShape)) return false;
    return (
      this.topStart === other.topStart &&
      this.topEnd === other.topEnd &&
      this.bottomEnd === other.bottomEnd &&
      this.bottomStart === other.bottomStart &&
      this.smoothing === other.smoothing
    );
  }

  toString(): string {
    return `GlassShape(topStart=${this.topStart}, topEnd=${this.topEnd}, bottomEnd=${this.bottomEnd}, bottomStart=${this.bottomStart}, smoothing=${this.smoothing})`;
  }
}

export interface GlassShapeCorners {
  topStart: number;
  topEnd: number;
  bottomEnd: number;
  bottomStart: number;
}

/**
 * Creates a `GlassShape` from a uniform radius or individual corner radii.
 */
export function createGlassShape(
  corners: number | GlassShapeCorners,
  smoothing: number = 1,
): GlassShape {
  if (typeof corners === "number") {
    return new GlassShape(corners, corners, corners, corners, smoothing);
  }
  return new GlassShape(
    corners.topStart,
    corners.topEnd,
    corners.bottomEnd,
    corners.bottomStart,
    smoothing,
  );
}
