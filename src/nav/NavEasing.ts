// Copyright 2026, compose-miuix-ui contributors
// SPDX-License-Identifier: Apache-2.0
// Exact easing math from `NavSettleEasing.kt`, `CrossActivityTransition.kt`, and `NavExpandTransition.kt`.

/**
 * Exact closed-form damped spring easing from rest (`NavSettleEasing.kt:34-66`),
 * normalized so `f(0) = 0` and `f(1) = 1`.
 */
export function navSettleEasing(t: number, response = 0.8, damping = 0.95): number {
  const x = Math.max(0, Math.min(1, t));
  if (x === 0 || x === 1) return x;

  const omega = (2 * Math.PI) / Math.max(0.001, response);
  const evalRaw = (u: number): number => {
    const time = u;
    if (damping >= 0.9999) {
      return 1 - Math.exp(-omega * time) * (1 + omega * time);
    }
    const r = -damping * omega;
    const w = omega * Math.sqrt(Math.max(1e-6, 1 - damping * damping));
    return Math.exp(r * time) * (-Math.cos(w * time) + (r / w) * Math.sin(w * time)) + 1;
  };

  const end = evalRaw(1);
  return end !== 0 ? evalRaw(x) / end : x;
}

export function cubicBezierY(x1: number, y1: number, x2: number, y2: number, x: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  let u = x;
  for (let i = 0; i < 8; i++) {
    const inv = 1 - u;
    const bx = 3 * inv * inv * u * x1 + 3 * inv * u * u * x2 + u * u * u - x;
    const dbx = 3 * inv * inv * x1 + 6 * inv * u * (x2 - x1) + 3 * u * u * (1 - x2);
    if (Math.abs(dbx) < 1e-6) break;
    u = Math.max(0, Math.min(1, u - bx / dbx));
  }
  const inv = 1 - u;
  return 3 * inv * inv * u * y1 + 3 * inv * u * u * y2 + u * u * u;
}

/**
 * Exact two-segment `FastOutExtraSlowIn` from `CrossActivityTransition.kt:35-51`:
 * `M 0,0 C 0.05,0 0.133333,0.06 0.166666,0.4 C 0.208333,0.82 0.25,1 1,1`.
 */
export function fastOutExtraSlowIn(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  if (x === 0 || x === 1) return x;
  const splitX = 0.166666;
  const splitY = 0.4;
  if (x <= splitX) {
    const localX = x / splitX;
    const y = cubicBezierY(0.05 / splitX, 0, 0.133333 / splitX, 0.06 / splitY, localX);
    return y * splitY;
  }
  const rx = 1 - splitX;
  const ry = 1 - splitY;
  const localX = (x - splitX) / rx;
  const y = cubicBezierY(
    (0.208333 - splitX) / rx,
    (0.82 - splitY) / ry,
    (0.25 - splitX) / rx,
    (1 - splitY) / ry,
    localX,
  );
  return splitY + y * ry;
}

/** `ClassicActivityOpen` alpha track: 50ms delay, then 83ms linear ramp (450ms total). */
export function aospOpenAlpha(t: number): number {
  const delay = 50 / 450;
  const end = 133 / 450;
  if (t <= delay) return 0;
  if (t >= end) return 1;
  return (t - delay) / (end - delay);
}

/** `ClassicActivityClose` alpha track: 35ms delay, then 83ms linear ramp (450ms total). */
export function aospCloseAlpha(t: number): number {
  const delay = 35 / 450;
  const end = 118 / 450;
  if (t <= delay) return 1;
  if (t >= end) return 0;
  return 1 - (t - delay) / (end - delay);
}

/** Smoothstep ramp matching `navExpandFraction`. */
export function navExpandFraction(progress: number, start: number, end: number): number {
  if (end <= start) return progress >= end ? 1 : 0;
  const t = Math.max(0, Math.min(1, (progress - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

function quinticJoin(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x * x * x * (x * (x * 6 - 15) + 10);
}

/**
 * C2 quintic endpoint hold matching `navExpandProgress` (`NavExpandTransition.kt:215-228`).
 */
export function navExpandProgress(progress: number): number {
  const p = Math.max(0, Math.min(1, progress));
  const rest = 0.005;
  const approach = 0.08;
  if (p <= rest) return 0;
  if (p >= 1 - rest) return 1;
  if (p < rest + approach) {
    const t = (p - rest) / approach;
    return quinticJoin(t) * (rest + approach);
  }
  if (p > 1 - rest - approach) {
    const t = (1 - rest - p) / approach;
    return 1 - quinticJoin(t) * (rest + approach);
  }
  return p;
}
