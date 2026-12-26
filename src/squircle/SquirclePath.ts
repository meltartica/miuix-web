// Copyright 2026, compose-miuix-ui contributors
// SPDX-License-Identifier: Apache-2.0
// 1:1 port of D:\Dev\Projects\miuix\miuix-squircle\...\SquirclePath.kt

/** Shared default constants for every squircle API in this module. */
export const SquircleDefaults = {
  /** Maximum corner span relative to `cornerRadius`. 1.0 = circular arc, 1.1 = continuous corner. */
  Extension: 1.1,
  /** Inclusive lower bound for {@link Extension}. */
  ExtensionMin: 1.0,
  /** Inclusive upper bound for {@link Extension}. */
  ExtensionMax: 2.0,
} as const;

// Distance from either rectangle edge to the 45° point on a unit-radius circular corner.
const CIRCULAR_DIAGONAL_INSET = 0.29289323;
const LN_HALF = -0.6931472;
const HALF_CORNER_SEGMENTS = 3;
const HALF_CORNER_POINT_COUNT = HALF_CORNER_SEGMENTS * 3 + 1;
const CORNER_POINT_COUNT = HALF_CORNER_SEGMENTS * 2 * 3 + 1;
const UNIT_CORNER_CACHE_LIMIT = 64;

export interface SquircleCorner {
  readonly width: number;
  readonly height: number;
  readonly smoothingX: number;
  readonly smoothingY: number;
}

export interface SquircleLogicalRadii {
  topStart: number;
  topEnd: number;
  bottomEnd: number;
  bottomStart: number;
}

export interface SquirclePhysicalRadii {
  topLeft: number;
  topRight: number;
  bottomRight: number;
  bottomLeft: number;
}

export type SquircleRadii = SquircleLogicalRadii | SquirclePhysicalRadii;

const EMPTY_CORNER: SquircleCorner = Object.freeze({
  width: 0,
  height: 0,
  smoothingX: 0,
  smoothingY: 0,
});

interface UnitCornerContour {
  readonly unitX: Float64Array;
  readonly unitY: Float64Array;
}

const unitCornerCache = new Map<string, UnitCornerContour>();

/** Clamps `extension` into `[SquircleDefaults.ExtensionMin, SquircleDefaults.ExtensionMax]`. */
export function sanitizeExtension(extension: number): number {
  if (!Number.isFinite(extension)) {
    return SquircleDefaults.Extension;
  }
  if (extension < SquircleDefaults.ExtensionMin) return SquircleDefaults.ExtensionMin;
  if (extension > SquircleDefaults.ExtensionMax) return SquircleDefaults.ExtensionMax;
  return extension;
}

/**
 * Sanitizes a corner radius in pixels against `limit`.
 * Returns `0` for `NaN`, non-positive, or non-finite values; caps `+Infinity` to `limit`.
 */
export function sanitizeCornerPx(px: number, limit: number): number {
  if (!(limit > 0) || !Number.isFinite(limit)) return 0;
  if (Number.isNaN(px) || !(px > 0)) return 0;
  if (!Number.isFinite(px)) return limit;
  return px < limit ? px : limit;
}

/** Maps logical corners (`start`/`end`) to physical corners (`left`/`right`) for LTR or RTL. */
export function resolveLogicalCorners(
  topStart: number,
  topEnd: number,
  bottomEnd: number,
  bottomStart: number,
  isRtl: boolean,
): SquirclePhysicalRadii {
  return isRtl
    ? {
        topLeft: topEnd,
        topRight: topStart,
        bottomRight: bottomStart,
        bottomLeft: bottomEnd,
      }
    : {
        topLeft: topStart,
        topRight: topEnd,
        bottomRight: bottomEnd,
        bottomLeft: bottomStart,
      };
}

/** Set each term of the implicit contour to 1/2 at the circular corner's 45° point. */
export function smoothingForScale(scale: number): number {
  if (!(scale > 1)) return 0;
  const raw = LN_HALF / Math.log1p(-CIRCULAR_DIAGONAL_INSET / scale) - 2;
  return raw > 0 ? raw : 0;
}

// The shared contour is qx^ex + qy^ey = 1. Using expm1/log1p preserves precision near q = 0.
function cornerInset(q: number, exponent: number, otherExponent: number): number {
  if (q <= 0) return 0;
  return -Math.expm1(Math.log1p(-Math.pow(q, exponent)) / otherExponent);
}

function cornerInsetSlope(
  q: number,
  inset: number,
  exponent: number,
  otherExponent: number,
): number {
  if (q <= 0) return 0;
  return (
    (exponent * Math.pow(q, exponent - 1)) /
    (otherExponent * Math.pow(1 - inset, otherExponent - 1))
  );
}

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function writeUnitCornerHalf(
  smoothing: number,
  exponent: number,
  otherExponent: number,
  end: number,
  midInset: number,
  otherMidInset: number,
  forward: boolean,
  unitX: Float64Array,
  unitY: Float64Array,
): void {
  const setUnit = (halfIndex: number, alongInset: number, edgeInset: number) => {
    if (forward) {
      unitX[halfIndex] = alongInset;
      unitY[halfIndex] = edgeInset;
    } else {
      const target = CORNER_POINT_COUNT - 1 - halfIndex;
      unitX[target] = edgeInset;
      unitY[target] = alongInset;
    }
  };

  setUnit(0, 1, 0);
  let q = 0;
  let inset = 0;
  let slope = 0;

  for (let step = 1; step <= HALF_CORNER_SEGMENTS; step++) {
    const isMid = step === HALF_CORNER_SEGMENTS;
    const nextQ = isMid ? end : end * (step / HALF_CORNER_SEGMENTS);
    const nextInset = isMid ? otherMidInset : cornerInset(nextQ, exponent, otherExponent);
    const nextSlope = cornerInsetSlope(nextQ, nextInset, exponent, otherExponent);
    let u1: number;
    let d1: number;
    let u2: number;
    let d2: number;

    if (step === 1 && smoothing > 0) {
      const joinU = nextSlope > 0 ? clamp(nextQ - nextInset / nextSlope, 0, nextQ) : nextQ * (2 / 3);
      const midD = nextInset * 0.125;
      const exactMidU =
        midD > 0 ? Math.pow(-Math.expm1(otherExponent * Math.log1p(-midD)), 1 / exponent) : 0;
      u1 = clamp((8 * exactMidU - nextQ) / 3 - joinU, 0, joinU);
      d1 = 0;
      u2 = joinU;
      d2 = 0;
    } else {
      const handle = (nextQ - q) / 3;
      const apexU =
        nextSlope > slope
          ? clamp((nextInset - inset + slope * q - nextSlope * nextQ) / (slope - nextSlope), q, nextQ)
          : (q + nextQ) * 0.5;
      const h1 = Math.min(handle, apexU - q);
      const h2 = Math.min(handle, nextQ - apexU);
      u1 = q + h1;
      d1 = clamp(inset + h1 * slope, inset, nextInset);
      u2 = nextQ - h2;
      d2 = clamp(nextInset - h2 * nextSlope, inset, nextInset);
    }

    const base = (step - 1) * 3;
    setUnit(base + 1, 1 - u1, d1);
    setUnit(base + 2, 1 - u2, d2);
    if (!isMid) {
      setUnit(base + 3, 1 - nextQ, nextInset);
    } else if (forward) {
      setUnit(base + 3, midInset, nextInset);
    }

    q = nextQ;
    inset = nextInset;
    slope = nextSlope;
  }
}

function getUnitCornerContour(smoothingX: number, smoothingY: number): UnitCornerContour {
  const key = `${smoothingX.toFixed(6)}:${smoothingY.toFixed(6)}`;
  const cached = unitCornerCache.get(key);
  if (cached) {
    // Refresh LRU order.
    unitCornerCache.delete(key);
    unitCornerCache.set(key, cached);
    return cached;
  }

  const unitX = new Float64Array(CORNER_POINT_COUNT);
  const unitY = new Float64Array(CORNER_POINT_COUNT);
  const ex = 2 + smoothingX;
  const ey = 2 + smoothingY;
  const midInsetX = -Math.expm1(LN_HALF / ex);
  const midInsetY = smoothingX === smoothingY ? midInsetX : -Math.expm1(LN_HALF / ey);

  writeUnitCornerHalf(
    smoothingX,
    ex,
    ey,
    1 - midInsetX,
    midInsetX,
    midInsetY,
    true,
    unitX,
    unitY,
  );
  if (smoothingX === smoothingY) {
    for (let i = 0; i < HALF_CORNER_POINT_COUNT - 1; i++) {
      const mirror = CORNER_POINT_COUNT - 1 - i;
      unitX[mirror] = unitY[i];
      unitY[mirror] = unitX[i];
    }
  } else {
    writeUnitCornerHalf(
      smoothingY,
      ey,
      ex,
      1 - midInsetY,
      midInsetY,
      midInsetX,
      false,
      unitX,
      unitY,
    );
  }

  const contour: UnitCornerContour = { unitX, unitY };
  if (unitCornerCache.size >= UNIT_CORNER_CACHE_LIMIT) {
    const oldest = unitCornerCache.keys().next().value;
    if (oldest !== undefined) unitCornerCache.delete(oldest);
  }
  unitCornerCache.set(key, contour);
  return contour;
}

function resolveCorner(
  radius: number,
  scale: number,
  smoothing: number,
  halfWidth: number,
  halfHeight: number,
): SquircleCorner {
  if (radius === 0) return EMPTY_CORNER;
  const desiredSpan = radius * scale;
  // Keep half the room between each circular tangent and the middle of its edge.
  // At a capsule tip the short-axis span reaches the midpoint with a quadratic term.
  const x = Math.min(desiredSpan, radius + (halfWidth - radius) * 0.5);
  const y = Math.min(desiredSpan, radius + (halfHeight - radius) * 0.5);
  const smoothingX = x === desiredSpan ? smoothing : smoothingForScale(x / radius);
  const smoothingY =
    y === x ? smoothingX : y === desiredSpan ? smoothing : smoothingForScale(y / radius);
  return {
    width: x,
    height: y,
    smoothingX,
    smoothingY,
  };
}

function fmt(n: number): string {
  // Trim trailing zeros while preserving sub-pixel precision.
  return Number(n.toFixed(4)).toString();
}

function buildRoundedRectSvgPath(
  w: number,
  h: number,
  tl: number,
  tr: number,
  br: number,
  bl: number,
): string {
  const parts: string[] = [`M${fmt(tl)},0`, `H${fmt(w - tr)}`];
  if (tr > 0) parts.push(`A${fmt(tr)},${fmt(tr)} 0 0 1 ${fmt(w)},${fmt(tr)}`);
  parts.push(`V${fmt(h - br)}`);
  if (br > 0) parts.push(`A${fmt(br)},${fmt(br)} 0 0 1 ${fmt(w - br)},${fmt(h)}`);
  parts.push(`H${fmt(bl)}`);
  if (bl > 0) parts.push(`A${fmt(bl)},${fmt(bl)} 0 0 1 0,${fmt(h - bl)}`);
  parts.push(`V${fmt(tl)}`);
  if (tl > 0) parts.push(`A${fmt(tl)},${fmt(tl)} 0 0 1 ${fmt(tl)},0`);
  parts.push("Z");
  return parts.join(" ");
}

function pushCornerSvg(
  parts: string[],
  corner: SquircleCorner,
  ox: number,
  oy: number,
  sx: number,
  sy: number,
  horizontalFirst: boolean,
): void {
  if (corner.width === 0) return;
  const { unitX, unitY } = getUnitCornerContour(corner.smoothingX, corner.smoothingY);
  if (horizontalFirst) {
    for (let i = 1; i < CORNER_POINT_COUNT; i += 3) {
      parts.push(
        `C${fmt(ox + sx * unitX[i])},${fmt(oy + sy * unitY[i])} ${fmt(ox + sx * unitX[i + 1])},${fmt(oy + sy * unitY[i + 1])} ${fmt(ox + sx * unitX[i + 2])},${fmt(oy + sy * unitY[i + 2])}`,
      );
    }
  } else {
    for (let i = 1; i < CORNER_POINT_COUNT; i += 3) {
      const i0 = CORNER_POINT_COUNT - 1 - i;
      const i1 = CORNER_POINT_COUNT - 1 - (i + 1);
      const i2 = CORNER_POINT_COUNT - 1 - (i + 2);
      parts.push(
        `C${fmt(ox + sx * unitX[i0])},${fmt(oy + sy * unitY[i0])} ${fmt(ox + sx * unitX[i1])},${fmt(oy + sy * unitY[i1])} ${fmt(ox + sx * unitX[i2])},${fmt(oy + sy * unitY[i2])}`,
      );
    }
  }
}

/**
 * Physical-corner continuous squircle SVG path matching upstream `Path.addSquircleRect`.
 * Generates 6 G1-continuous cubic Béziers per non-zero corner (24 total for uniform rounded rects)
 * with exact diagonal-preserving smoothing and axis-independent capsule clamping.
 */
export function createSquircleRectSvgPath(
  width: number,
  height: number,
  topLeft: number,
  topRight: number,
  bottomRight: number,
  bottomLeft: number,
  extension: number = SquircleDefaults.Extension,
  squircleEnabled: boolean = true,
): string {
  if (!(Number.isFinite(width) && Number.isFinite(height) && width > 0 && height > 0)) {
    return "";
  }
  const halfWidth = width * 0.5;
  const halfHeight = height * 0.5;
  const halfMin = Math.min(halfWidth, halfHeight);
  const tlR = sanitizeCornerPx(topLeft, halfMin);
  const trR = sanitizeCornerPx(topRight, halfMin);
  const brR = sanitizeCornerPx(bottomRight, halfMin);
  const blR = sanitizeCornerPx(bottomLeft, halfMin);

  if (tlR === 0 && trR === 0 && brR === 0 && blR === 0) {
    return `M0,0 H${fmt(width)} V${fmt(height)} H0 Z`;
  }

  const scale = sanitizeExtension(extension);
  if (!squircleEnabled || scale === 1) {
    return buildRoundedRectSvgPath(width, height, tlR, trR, brR, blR);
  }

  const smoothing = smoothingForScale(scale);
  const tl = resolveCorner(tlR, scale, smoothing, halfWidth, halfHeight);
  const tr = trR === tlR ? tl : resolveCorner(trR, scale, smoothing, halfWidth, halfHeight);
  const br = brR === tlR ? tl : resolveCorner(brR, scale, smoothing, halfWidth, halfHeight);
  const bl = blR === tlR ? tl : resolveCorner(blR, scale, smoothing, halfWidth, halfHeight);

  const parts: string[] = [`M${fmt(tl.width)},0`, `H${fmt(width - tr.width)}`];
  pushCornerSvg(parts, tr, width, 0, -tr.width, tr.height, true);
  parts.push(`V${fmt(height - br.height)}`);
  pushCornerSvg(parts, br, width, height, -br.width, -br.height, false);
  parts.push(`H${fmt(bl.width)}`);
  pushCornerSvg(parts, bl, 0, height, bl.width, -bl.height, true);
  parts.push(`V${fmt(tl.height)}`);
  pushCornerSvg(parts, tl, 0, 0, tl.width, tl.height, false);
  parts.push("Z");
  return parts.join(" ");
}

/**
 * Uniform-radius continuous squircle SVG path matching upstream `Path.addSquircleRect`.
 */
export function createSquircleSvgPath(
  width: number,
  height: number,
  cornerRadius: number,
  extension: number = SquircleDefaults.Extension,
  squircleEnabled: boolean = true,
): string {
  return createSquircleRectSvgPath(
    width,
    height,
    cornerRadius,
    cornerRadius,
    cornerRadius,
    cornerRadius,
    extension,
    squircleEnabled,
  );
}

/**
 * Upstream-shaped helper returning an SVG path string. Accepts either:
 * - `(width, height, cornerRadius, extension?, squircleEnabled?)`
 * - `(width, height, topLeft, topRight, bottomRight, bottomLeft, extension?, squircleEnabled?)`
 */
export function addSquircleRect(
  width: number,
  height: number,
  cornerRadius: number,
  extension?: number,
  squircleEnabled?: boolean,
): string;
export function addSquircleRect(
  width: number,
  height: number,
  topLeft: number,
  topRight: number,
  bottomRight: number,
  bottomLeft: number,
  extension?: number,
  squircleEnabled?: boolean,
): string;
export function addSquircleRect(
  width: number,
  height: number,
  a: number,
  b?: number,
  c?: number | boolean,
  d?: number,
  e?: number,
  f?: boolean,
): string {
  if (typeof c === "number" && typeof d === "number") {
    return createSquircleRectSvgPath(
      width,
      height,
      a,
      b ?? a,
      c,
      d,
      e ?? SquircleDefaults.Extension,
      f ?? true,
    );
  }
  return createSquircleSvgPath(
    width,
    height,
    a,
    b ?? SquircleDefaults.Extension,
    typeof c === "boolean" ? c : true,
  );
}

function traceCornerToContext(
  ctx: CanvasRenderingContext2D | Path2D,
  corner: SquircleCorner,
  ox: number,
  oy: number,
  sx: number,
  sy: number,
  horizontalFirst: boolean,
): void {
  if (corner.width === 0) return;
  const { unitX, unitY } = getUnitCornerContour(corner.smoothingX, corner.smoothingY);
  if (horizontalFirst) {
    for (let i = 1; i < CORNER_POINT_COUNT; i += 3) {
      ctx.bezierCurveTo(
        ox + sx * unitX[i],
        oy + sy * unitY[i],
        ox + sx * unitX[i + 1],
        oy + sy * unitY[i + 1],
        ox + sx * unitX[i + 2],
        oy + sy * unitY[i + 2],
      );
    }
  } else {
    for (let i = 1; i < CORNER_POINT_COUNT; i += 3) {
      const i0 = CORNER_POINT_COUNT - 1 - i;
      const i1 = CORNER_POINT_COUNT - 1 - (i + 1);
      const i2 = CORNER_POINT_COUNT - 1 - (i + 2);
      ctx.bezierCurveTo(
        ox + sx * unitX[i0],
        oy + sy * unitY[i0],
        ox + sx * unitX[i1],
        oy + sy * unitY[i1],
        ox + sx * unitX[i2],
        oy + sy * unitY[i2],
      );
    }
  }
}

/**
 * Traces the exact continuous squircle contour onto a `CanvasRenderingContext2D` or `Path2D`.
 */
export function addSquircleRectToContext(
  ctx: CanvasRenderingContext2D | Path2D,
  width: number,
  height: number,
  topLeft: number,
  topRight: number,
  bottomRight: number,
  bottomLeft: number,
  extension: number = SquircleDefaults.Extension,
  squircleEnabled: boolean = true,
): void {
  if (!(Number.isFinite(width) && Number.isFinite(height) && width > 0 && height > 0)) {
    return;
  }
  const halfWidth = width * 0.5;
  const halfHeight = height * 0.5;
  const halfMin = Math.min(halfWidth, halfHeight);
  const tlR = sanitizeCornerPx(topLeft, halfMin);
  const trR = sanitizeCornerPx(topRight, halfMin);
  const brR = sanitizeCornerPx(bottomRight, halfMin);
  const blR = sanitizeCornerPx(bottomLeft, halfMin);

  if (tlR === 0 && trR === 0 && brR === 0 && blR === 0) {
    ctx.rect(0, 0, width, height);
    return;
  }

  const scale = sanitizeExtension(extension);
  if (!squircleEnabled || scale === 1) {
    if ("roundRect" in ctx && typeof ctx.roundRect === "function") {
      ctx.roundRect(0, 0, width, height, [tlR, trR, brR, blR]);
      return;
    }
    ctx.moveTo(tlR, 0);
    ctx.lineTo(width - trR, 0);
    if (trR > 0) ctx.arcTo(width, 0, width, trR, trR);
    ctx.lineTo(width, height - brR);
    if (brR > 0) ctx.arcTo(width, height, width - brR, height, brR);
    ctx.lineTo(blR, height);
    if (blR > 0) ctx.arcTo(0, height, 0, height - blR, blR);
    ctx.lineTo(0, tlR);
    if (tlR > 0) ctx.arcTo(0, 0, tlR, 0, tlR);
    ctx.closePath();
    return;
  }

  const smoothing = smoothingForScale(scale);
  const tl = resolveCorner(tlR, scale, smoothing, halfWidth, halfHeight);
  const tr = trR === tlR ? tl : resolveCorner(trR, scale, smoothing, halfWidth, halfHeight);
  const br = brR === tlR ? tl : resolveCorner(brR, scale, smoothing, halfWidth, halfHeight);
  const bl = blR === tlR ? tl : resolveCorner(blR, scale, smoothing, halfWidth, halfHeight);

  ctx.moveTo(tl.width, 0);
  ctx.lineTo(width - tr.width, 0);
  traceCornerToContext(ctx, tr, width, 0, -tr.width, tr.height, true);
  ctx.lineTo(width, height - br.height);
  traceCornerToContext(ctx, br, width, height, -br.width, -br.height, false);
  ctx.lineTo(bl.width, height);
  traceCornerToContext(ctx, bl, 0, height, bl.width, -bl.height, true);
  ctx.lineTo(0, tl.height);
  traceCornerToContext(ctx, tl, 0, 0, tl.width, tl.height, false);
  ctx.closePath();
}
