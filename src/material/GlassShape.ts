// Copyright 2026, compose-miuix-ui contributors
// SPDX-License-Identifier: Apache-2.0
// 1:1 port of D:\Dev\Projects\miuix\miuix-material\...\GlassShape.kt

import {
  createSquircleRectSvgPath,
  resolveLogicalCorners,
} from "../squircle/SquirclePath";

/** Default continuous corner extension (`1` = circular arcs, `1.1` = default smooth profile). */
export const GLASS_DEFAULT_EXTENSION = 1.1;

/** Clamps a corner extension ratio to `[1, 2]`, falling back to `GLASS_DEFAULT_EXTENSION` on NaN. */
export function sanitizeSquircleExtension(value: number): number {
  if (Number.isNaN(value)) return GLASS_DEFAULT_EXTENSION;
  return Math.max(1, Math.min(2, value));
}

function hasRoomToExtend(radius: number, halfMax: number): boolean {
  return radius > 0 && radius < halfMax;
}

/**
 * Defines the silhouette of a glass surface with optional per-corner radii and continuous
 * corner extension (`1` = circular arc, `1.1` = default smooth profile, clamped to `1..2`).
 */
export class GlassShape {
  readonly topStart: number;
  readonly topEnd: number;
  readonly bottomEnd: number;
  readonly bottomStart: number;
  readonly extension: number;
  readonly absolute: boolean;

  constructor(
    topStart: number,
    topEnd: number,
    bottomEnd: number,
    bottomStart: number,
    extension: number = GLASS_DEFAULT_EXTENSION,
    absolute: boolean = false,
  ) {
    this.topStart = topStart;
    this.topEnd = topEnd;
    this.bottomEnd = bottomEnd;
    this.bottomStart = bottomStart;
    this.extension = sanitizeSquircleExtension(extension);
    this.absolute = absolute;
  }

  /** Returns a copy whose start/end corners are resolved physically (ignoring RTL mirroring). */
  withAbsoluteCorners(): GlassShape {
    return new GlassShape(
      this.topStart,
      this.topEnd,
      this.bottomEnd,
      this.bottomStart,
      this.extension,
      true,
    );
  }

  /** Returns a copy with circular arcs (`extension = 1`). */
  withCircularCorners(): GlassShape {
    return new GlassShape(
      this.topStart,
      this.topEnd,
      this.bottomEnd,
      this.bottomStart,
      1,
      this.absolute,
    );
  }

  /**
   * Whether the resolved outline has extended corners at `[width, height]`.
   */
  requiresContinuousMask(width: number, height: number): boolean {
    if (this.extension <= 1 || !(width > 0 && height > 0)) return false;
    const halfMin = Math.min(width, height) * 0.5;
    const halfMax = Math.max(width, height) * 0.5;
    const r0 = Math.max(0, Math.min(this.topStart, halfMin));
    const r1 = Math.max(0, Math.min(this.topEnd, halfMin));
    const r2 = Math.max(0, Math.min(this.bottomEnd, halfMin));
    const r3 = Math.max(0, Math.min(this.bottomStart, halfMin));
    return (
      hasRoomToExtend(r0, halfMax) ||
      hasRoomToExtend(r1, halfMax) ||
      hasRoomToExtend(r2, halfMax) ||
      hasRoomToExtend(r3, halfMax)
    );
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
      isRtl && !this.absolute,
    );
    return createSquircleRectSvgPath(
      width,
      height,
      phys.topLeft,
      phys.topRight,
      phys.bottomRight,
      phys.bottomLeft,
      this.extension,
      this.extension > 1,
    );
  }

  copy(overrides?: {
    topStart?: number;
    topEnd?: number;
    bottomEnd?: number;
    bottomStart?: number;
    extension?: number;
  }): GlassShape {
    return new GlassShape(
      overrides?.topStart ?? this.topStart,
      overrides?.topEnd ?? this.topEnd,
      overrides?.bottomEnd ?? this.bottomEnd,
      overrides?.bottomStart ?? this.bottomStart,
      overrides?.extension ?? this.extension,
      this.absolute,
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
      this.extension === other.extension &&
      this.absolute === other.absolute
    );
  }

  toString(): string {
    return `GlassShape(topStart=${this.topStart}, topEnd=${this.topEnd}, bottomEnd=${this.bottomEnd}, bottomStart=${this.bottomStart}, extension=${this.extension})`;
  }
}

export interface GlassShapeCorners {
  topStart: number;
  topEnd: number;
  bottomEnd: number;
  bottomStart: number;
}

/**
 * Creates a capsule with half the shorter side as its radius.
 */
export function createGlassCapsule(
  extension: number = GLASS_DEFAULT_EXTENSION,
): GlassShape {
  return new GlassShape(Infinity, Infinity, Infinity, Infinity, extension);
}

/** A capsule with `GLASS_DEFAULT_EXTENSION` (`1.1`). */
export const GlassCapsule: GlassShape = createGlassCapsule(GLASS_DEFAULT_EXTENSION);

/**
 * Creates a `GlassShape` from a uniform radius or individual corner radii.
 */
export function createGlassShape(
  corners: number | GlassShapeCorners,
  extension: number = GLASS_DEFAULT_EXTENSION,
): GlassShape {
  if (typeof corners === "number") {
    return new GlassShape(corners, corners, corners, corners, extension);
  }
  return new GlassShape(
    corners.topStart,
    corners.topEnd,
    corners.bottomEnd,
    corners.bottomStart,
    extension,
  );
}
