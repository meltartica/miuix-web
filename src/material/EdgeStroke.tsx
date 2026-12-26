// Copyright 2026, compose-miuix-ui contributors
// SPDX-License-Identifier: Apache-2.0
// 1:1 port of D:\Dev\Projects\miuix\miuix-material\...\EdgeStroke.kt & internal\EdgeStrokeShader.kt

import React, { useEffect, useRef } from "react";
import { addSquircleRectToContext, SquircleDefaults } from "../squircle/SquirclePath";
import { cn } from "../utils/cn";

/**
 * How each light's rim contribution is gated — deciding which arc of the silhouette a light can reach.
 */
export type EdgePeak = "Vertical" | "Axial" | "Dual";

export const EdgePeak = {
  /** Fixed vertical gate: the primary owns the upper half of the rim, the secondary the lower. */
  Vertical: "Vertical" as const,
  /** Gate follows each light's own XY direction, so the lit arc moves with the light. */
  Axial: "Axial" as const,
  /** `dot(n.xy, L.xy)²`: one light produces two peaks 180° apart. */
  Dual: "Dual" as const,
};

/**
 * Directional light contributing to an `EdgeStroke`.
 * The shader normalizes `(x - 0.5, y - 0.7, z)` into the light direction.
 */
export interface EdgeLightSource {
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly color?: string;
  readonly alpha?: number;
  readonly intensity?: number;
}

/**
 * Configures the lit edge drawn along a shape's silhouette: a flat stroke band plus a hemispheric
 * rim normal lit by two directional `EdgeLightSource`s.
 */
export interface EdgeStroke {
  readonly width: number;
  readonly bevel: number;
  readonly color: string;
  readonly colorAlpha: number;
  readonly primary: EdgeLightSource;
  readonly secondary: EdgeLightSource;
  readonly blendMode?: "plus" | "src-over";
  readonly peak?: EdgePeak;
}

const EdgeStrokeMiddleLight: EdgeStroke = {
  width: 0.8,
  bevel: 2.8,
  color: "#ffffff",
  colorAlpha: 0.05,
  primary: { x: 0.5, y: 0.5, z: -0.5, color: "#ffffff", alpha: 1, intensity: 0.4 },
  secondary: { x: 0.5, y: 0.8, z: -0.5, color: "#ffffff", alpha: 1, intensity: 0.25 },
  blendMode: "plus",
  peak: EdgePeak.Axial,
};

/**
 * Edge strokes tuned for the bloom-style (OS3) material (`EdgePeak.Axial`).
 * Exact values from `EdgeStroke.kt` lines 76–138.
 */
export const EdgeStrokes = {
  BigLight: {
    width: 0.8,
    bevel: 3.5,
    color: "#ffffff",
    colorAlpha: 0.05,
    primary: { x: 0.5, y: 0.5, z: -0.5, color: "#ffffff", alpha: 1, intensity: 0.3 },
    secondary: { x: 0.5, y: 0.6, z: -0.5, color: "#ffffff", alpha: 1, intensity: 0.2 },
    blendMode: "plus",
    peak: EdgePeak.Axial,
  } satisfies EdgeStroke,
  MiddleLight: EdgeStrokeMiddleLight,
  SmallLight: {
    width: 0.8,
    bevel: 2.6,
    color: "#ffffff",
    colorAlpha: 0.05,
    primary: { x: 0.5, y: 0.5, z: -0.5, color: "#ffffff", alpha: 1, intensity: 0.6 },
    secondary: { x: 0.5, y: 0.95, z: -0.5, color: "#ffffff", alpha: 1, intensity: 0.35 },
    blendMode: "plus",
    peak: EdgePeak.Axial,
  } satisfies EdgeStroke,
  BigDark: {
    width: 0.8,
    bevel: 1.7,
    color: "#ffffff",
    colorAlpha: 0.05,
    primary: { x: 0.5, y: 0.5, z: -0.5, color: "#ffffff", alpha: 1, intensity: 0.4 },
    secondary: { x: 0.5, y: 0.6, z: -0.5, color: "#ffffff", alpha: 1, intensity: 0.25 },
    blendMode: "plus",
    peak: EdgePeak.Axial,
  } satisfies EdgeStroke,
  MiddleDark: {
    width: 0.8,
    bevel: 2.0,
    color: "#ffffff",
    colorAlpha: 0.06,
    primary: { x: 0.5, y: 0.5, z: -0.5, color: "#ffffff", alpha: 1, intensity: 0.5 },
    secondary: { x: 0.5, y: 0.8, z: -0.5, color: "#ffffff", alpha: 1, intensity: 0.25 },
    blendMode: "plus",
    peak: EdgePeak.Axial,
  } satisfies EdgeStroke,
  SmallDark: {
    width: 0.8,
    bevel: 2.3,
    color: "#ffffff",
    colorAlpha: 0.08,
    primary: { x: 0.5, y: 0.5, z: -0.5, color: "#ffffff", alpha: 1, intensity: 0.6 },
    secondary: { x: 0.5, y: 0.95, z: -0.36, color: "#ffffff", alpha: 1, intensity: 0.25 },
    blendMode: "plus",
    peak: EdgePeak.Axial,
  } satisfies EdgeStroke,
  Default: EdgeStrokeMiddleLight,
} as const;

const GlassEdgeStrokeMiddleLight: EdgeStroke = {
  width: 0.8,
  bevel: 1.2,
  color: "#ffffff",
  colorAlpha: 0.1,
  primary: { x: 0.2, y: 0.5, z: 0, color: "#ffffff", alpha: 0.5, intensity: 1 },
  secondary: { x: 0.7, y: 0.8, z: 0, color: "#ffffff", alpha: 0.3, intensity: 1 },
  blendMode: "plus",
  peak: EdgePeak.Vertical,
};

const GlassEdgeStrokeMiddleDark: EdgeStroke = {
  width: 0.8,
  bevel: 1.2,
  color: "#ffffff",
  colorAlpha: 0.1,
  primary: { x: 0.2, y: 0.5, z: 0, color: "#ffffff", alpha: 0.4, intensity: 1 },
  secondary: { x: 0.7, y: 0.8, z: 0, color: "#ffffff", alpha: 0.2, intensity: 1 },
  blendMode: "plus",
  peak: EdgePeak.Vertical,
};

/**
 * Edge strokes tuned for the glass (OS4) material (`EdgePeak.Vertical`, `bevel = 1.2`).
 * Exact values from `EdgeStroke.kt` lines 142–207. Deliberately has no `Default`.
 */
export const GlassEdgeStrokes = {
  BigLight: {
    width: 0.8,
    bevel: 1.2,
    color: "#ffffff",
    colorAlpha: 0.1,
    primary: { x: 0.2, y: 0.5, z: 0, color: "#ffffff", alpha: 0.6, intensity: 1 },
    secondary: { x: 0.5, y: 0.9, z: -0.5, color: "#ffffff", alpha: 0.05, intensity: 1 },
    blendMode: "plus",
    peak: EdgePeak.Vertical,
  } satisfies EdgeStroke,
  MiddleLight: GlassEdgeStrokeMiddleLight,
  SmallLight: {
    width: 0.8,
    bevel: 1.2,
    color: "#ffffff",
    colorAlpha: 0.05,
    primary: { x: 0.2, y: 0.5, z: 0, color: "#ffffff", alpha: 0.6, intensity: 1 },
    secondary: { x: 0.5, y: 0.95, z: -0.5, color: "#ffffff", alpha: 0.35, intensity: 1 },
    blendMode: "plus",
    peak: EdgePeak.Vertical,
  } satisfies EdgeStroke,
  BigDark: {
    width: 0.8,
    bevel: 1.2,
    color: "#ffffff",
    colorAlpha: 0.1,
    primary: { x: 0.2, y: 0.5, z: 0, color: "#ffffff", alpha: 0.4, intensity: 1 },
    secondary: { x: 0.5, y: 0.9, z: -0.5, color: "#ffffff", alpha: 0.01, intensity: 1 },
    blendMode: "plus",
    peak: EdgePeak.Vertical,
  } satisfies EdgeStroke,
  MiddleDark: GlassEdgeStrokeMiddleDark,
  SmallDark: {
    width: 0.8,
    bevel: 1.2,
    color: "#ffffff",
    colorAlpha: 0.05,
    primary: { x: 0.2, y: 0.5, z: 0, color: "#ffffff", alpha: 0.6, intensity: 1 },
    secondary: { x: 0.5, y: 0.95, z: -0.36, color: "#ffffff", alpha: 0.25, intensity: 1 },
    blendMode: "plus",
    peak: EdgePeak.Vertical,
  } satisfies EdgeStroke,
  forTheme(
    isDark: boolean,
    light: EdgeStroke = GlassEdgeStrokeMiddleLight,
    dark: EdgeStroke = GlassEdgeStrokeMiddleDark,
  ): EdgeStroke {
    return isDark ? dark : light;
  },
} as const;

function normalizeLight(src: EdgeLightSource): {
  lx: number;
  ly: number;
  lz: number;
  ax: number;
  ay: number;
  strength: number;
} {
  const rx = src.x - 0.5;
  const ry = src.y - 0.7;
  const rz = src.z;
  const len = Math.hypot(rx, ry, rz) || 1;
  const axLen = Math.hypot(rx, ry) || 1;
  return {
    lx: rx / len,
    ly: ry / len,
    lz: rz / len,
    ax: rx / axLen,
    ay: ry / axLen,
    strength: (src.alpha ?? 1) * (src.intensity ?? 1),
  };
}

function evalLightContribution(
  nx: number,
  ny: number,
  nz: number,
  peak: EdgePeak,
  l1: ReturnType<typeof normalizeLight>,
  l2: ReturnType<typeof normalizeLight>,
): number {
  if (peak === "Vertical") {
    const dot1 = nx * l1.lx + ny * l1.ly + nz * l1.lz;
    const lit1 = Math.max(0, Math.min(1, dot1 * -ny));
    const dot2 = nx * l2.lx + ny * l2.ly + nz * l2.lz;
    const lit2 = Math.max(0, Math.min(1, dot2 * ny));
    return lit1 * lit1 * l1.strength + lit2 * lit2 * l2.strength;
  }
  if (peak === "Axial") {
    const gate1 = Math.max(0, l1.ax * nx + l1.ay * ny);
    const dot1 = nx * l1.lx + ny * l1.ly + nz * l1.lz;
    const lit1 = Math.max(0, Math.min(1, dot1 * gate1));
    const gate2 = Math.max(0, l2.ax * nx + l2.ay * ny);
    const dot2 = nx * l2.lx + ny * l2.ly + nz * l2.lz;
    const lit2 = Math.max(0, Math.min(1, dot2 * gate2));
    return lit1 * lit1 * l1.strength + lit2 * lit2 * l2.strength;
  }
  const peak1 = nx * l1.lx + ny * l1.ly;
  const peak2 = nx * l2.lx + ny * l2.ly;
  return peak1 * peak1 * l1.strength + peak2 * peak2 * l2.strength;
}

/**
 * Evaluates an `EdgeStroke` (`Vertical` / `Axial` / `Dual`) at top & bottom rim normals
 * matching `EdgeStrokeShader.kt` and returns calibrated CSS inset `box-shadow` layers.
 */
export function resolveEdgeStrokeCss(stroke: EdgeStroke, alpha = 1): string {
  const a = Math.max(0, Math.min(1, alpha));
  if (a <= 0.001) return "none";

  const peak = stroke.peak ?? EdgePeak.Vertical;
  const l1 = normalizeLight(stroke.primary);
  const l2 = normalizeLight(stroke.secondary);

  // Representative bevel rim normals at top/bottom centers matching `rimNormal`.
  const topAmt = evalLightContribution(0, -0.718, -0.696, peak, l1, l2);
  const botAmt = evalLightContribution(0, 0.718, -0.696, peak, l1, l2);
  const blurPx = Math.max(0.4, stroke.bevel * 0.35);
  const rgba = (v: number) => `rgba(255, 255, 255, ${(Math.min(1, v) * a).toFixed(3)})`;

  const layers = [`inset 0 0 0 ${stroke.width}px ${rgba(stroke.colorAlpha)}`];
  if (topAmt > 0.002) {
    layers.push(`inset 0 ${stroke.width}px ${blurPx.toFixed(2)}px ${rgba(topAmt)}`);
  }
  if (botAmt > 0.002) {
    layers.push(`inset 0 -${stroke.width}px ${blurPx.toFixed(2)}px ${rgba(botAmt)}`);
  }
  return layers.join(", ");
}

export interface EdgeStrokeOverlayProps {
  stroke: EdgeStroke;
  cornerRadius?: number;
  extension?: number;
  alpha?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Directional perimeter highlight overlay matching `EdgeStrokeShader.kt` using an HTML5 Canvas
 * with `mix-blend-mode: plus-lighter` when `stroke.blendMode === "plus"`.
 * Completely backdrop-independent and zero layout shift.
 */
export function EdgeStrokeOverlay({
  stroke,
  cornerRadius = 20,
  extension = SquircleDefaults.Extension,
  alpha = 1,
  className,
  style,
}: EdgeStrokeOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || alpha <= 0.001) return;

    const draw = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const w = Math.max(1, parent.clientWidth || Math.round(rect.width));
      const h = Math.max(1, parent.clientHeight || Math.round(rect.height));
      const dpr = 2; // Supersample the subpixel rim even at 1x display density.
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const peak = stroke.peak ?? EdgePeak.Vertical;
      const l1 = normalizeLight(stroke.primary);
      const l2 = normalizeLight(stroke.secondary);

      ctx.save();
      ctx.beginPath();
      addSquircleRectToContext(
        ctx,
        w,
        h,
        cornerRadius,
        cornerRadius,
        cornerRadius,
        cornerRadius,
        extension,
      );
      // The normal along a flat side is constant. A conic gradient from
      // the panel center incorrectly dims the ends of wide horizontal rims.
      const inner = Math.max(0.5, stroke.bevel);
      const radius = Math.min(cornerRadius, w / 2, h / 2);
      const inset = Math.ceil(Math.max(inner, radius) * dpr);
      const pixels = ctx.createImageData(canvas.width, canvas.height);
      for (let y = 0; y < canvas.height; y++) {
        const dy = (y + 0.5) / dpr - h / 2;
        const qy = Math.abs(dy) - h / 2 + radius;
        for (let x = 0; x < canvas.width; x++) {
          if (y >= inset && y < canvas.height - inset && x >= inset && x < canvas.width - inset) {
            x = canvas.width - inset - 1;
            continue;
          }
          const dx = (x + 0.5) / dpr - w / 2;
          const qx = Math.abs(dx) - w / 2 + radius;
          const len = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
          const sdf = len + Math.min(0, Math.max(qx, qy)) - radius;
          if (sdf <= -inner || sdf > 0.5) continue;
          const nx = len ? Math.max(qx, 0) / len : Number(qx > qy);
          const ny = len ? Math.max(qy, 0) / len : Number(qx <= qy);
          const t = Math.min(1, 1 + sdf / inner);
          const depth = t * t * (3 - 2 * t);
          const z = -Math.sqrt(Math.max(0, inner * inner - depth * depth));
          const norm = Math.hypot(inner + sdf, z) || 1;
          const slope = (inner + sdf) / norm;
          const light = evalLightContribution(
            Math.sign(dx) * nx * slope, Math.sign(dy) * ny * slope, z / norm, peak, l1, l2,
          );
          const index = (y * canvas.width + x) * 4;
          pixels.data[index] = pixels.data[index + 1] = pixels.data[index + 2] = 255;
          pixels.data[index + 3] = 255 * light * alpha * Math.min(1, 0.5 - sdf);
        }
      }
      ctx.putImageData(pixels, 0, 0);
      ctx.globalCompositeOperation = "destination-in";
      ctx.fill();
      ctx.globalCompositeOperation = "source-over";
      ctx.clip();

      // Flat outer stroke band (2x clipped to outer silhouette -> exact inner stroke).
      if (stroke.colorAlpha > 0) {
        ctx.strokeStyle = `rgba(255, 255, 255, ${(stroke.colorAlpha * alpha).toFixed(4)})`;
        ctx.lineWidth = stroke.width * 2;
        ctx.stroke();
      }

      ctx.restore();
    };

    draw();
    if (typeof ResizeObserver === "undefined" || !canvas.parentElement) return;
    const ro = new ResizeObserver(draw);
    ro.observe(canvas.parentElement);
    return () => ro.disconnect();
  }, [stroke, cornerRadius, extension, alpha]);

  if (alpha <= 0.001) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
      style={{
        mixBlendMode: stroke.blendMode === "plus" ? "plus-lighter" : "normal",
        ...style,
      }}
    />
  );
}

export interface GlassRimOverlayProps {
  cornerRadius?: number;
  intensity?: number;
  alpha?: number;
  className?: string;
}

/**
 * Backdrop-independent subtle additive rim light approximating `drawGlassRim` (`GlassOverlays.kt`).
 */
export function GlassRimOverlay({
  cornerRadius = 24,
  intensity = 0.22,
  alpha = 1,
  className,
}: GlassRimOverlayProps) {
  const a = Math.max(0, Math.min(1, alpha)) * intensity;
  if (a <= 0.001) return null;

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{
        borderRadius: cornerRadius,
        mixBlendMode: "plus-lighter",
        background: `linear-gradient(155deg, rgba(255,255,255,${a.toFixed(3)}) 0%, rgba(255,255,255,0) 32%, rgba(255,255,255,0) 68%, rgba(255,255,255,${(a * 0.55).toFixed(3)}) 100%)`,
        WebkitMask:
          "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
        padding: 1.25,
      }}
    />
  );
}

export interface EdgeStrokeBoxProps {
  cornerRadius?: number;
  strokeWidth?: number;
  highlightColor?: string;
  shadowColor?: string;
  /** Upstream `EdgeStroke` preset (takes precedence over legacy color props). */
  edgeStroke?: EdgeStroke;
  alpha?: number;
  extension?: number;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/**
 * Renders Miuix's directional specular edge highlight over a surface with **zero layout shift**
 * (does not add padding).
 */
export function EdgeStrokeBox({
  cornerRadius = 20,
  strokeWidth = 0.8,
  highlightColor = "rgba(255, 255, 255, 0.45)",
  shadowColor = "rgba(255, 255, 255, 0.08)",
  edgeStroke,
  alpha = 1,
  extension = SquircleDefaults.Extension,
  className,
  style,
  children,
}: EdgeStrokeBoxProps) {
  const effectiveStroke: EdgeStroke = edgeStroke ?? {
    width: strokeWidth,
    bevel: 1.2,
    color: shadowColor,
    colorAlpha: 0.1,
    primary: { x: 0.2, y: 0.5, z: 0, color: highlightColor, alpha: 0.5, intensity: 1 },
    secondary: { x: 0.7, y: 0.8, z: 0, color: highlightColor, alpha: 0.25, intensity: 1 },
    blendMode: "plus",
    peak: EdgePeak.Vertical,
  };

  return (
    <div
      style={{
        borderRadius: cornerRadius,
        ...style,
      }}
      className={cn("relative overflow-hidden", className)}
    >
      {children}
      <EdgeStrokeOverlay
        stroke={effectiveStroke}
        cornerRadius={cornerRadius}
        extension={extension}
        alpha={alpha}
      />
    </div>
  );
}
