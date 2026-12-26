// Copyright 2026, compose-miuix-ui contributors
// SPDX-License-Identifier: Apache-2.0
// Mirrors `miuix-blur` (`BlurDefaults.kt`, `BackdropEffects.kt`, `ProgressiveBlur.kt`, `TextureEffect.kt`).

import React, { useMemo } from "react";
import { cn } from "../utils/cn";
import { ensureBlurSvgFilter, fallbackBlend } from "./BlurSvgFilters";

/** Upstream `BLUR_RADIUS_TO_SIGMA` from `BlurEffect.kt` line 24. */
export const BLUR_RADIUS_TO_SIGMA = 0.45;

/** Upstream `MAX_BLEND_LAYERS` from `BackdropEffects.kt` line 34. */
export const MAX_BLEND_LAYERS = 8;

export type BlurBlendMode =
  | "Clear"
  | "Src"
  | "Dst"
  | "SrcOver"
  | "DstOver"
  | "SrcIn"
  | "DstIn"
  | "SrcOut"
  | "DstOut"
  | "SrcAtop"
  | "DstAtop"
  | "Xor"
  | "Plus"
  | "Modulate"
  | "Screen"
  | "Overlay"
  | "Darken"
  | "Lighten"
  | "ColorDodge"
  | "ColorBurn"
  | "HardLight"
  | "SoftLight"
  | "Difference"
  | "Exclusion"
  | "Multiply"
  | "Hue"
  | "Saturation"
  | "Color"
  | "Luminosity"
  | "Lab"
  | "LinearLight"
  | "MiDifference"
  | "MiColorDodge"
  | "MiColorBurn"
  | "PlusDarker"
  | "PlusLighter"
  | "MiSaturation"
  | "MiBrightness";

export interface BlendColorEntry {
  color: string;
  /** Upstream property name (`BlurDefaults.kt`). */
  mode?: BlurBlendMode;
  /** @deprecated Legacy alias for `mode`. */
  blendMode?: BlurBlendMode;
}

export interface BlurColors {
  blendColors?: BlendColorEntry[];
  /** Additive brightness offset (-1..1, default 0). */
  brightness?: number;
  /** Multiplicative contrast factor (default 1). */
  contrast?: number;
  /** Saturation multiplier (default 1 = 100%). */
  saturation?: number;
}

export const BlurDefaults = {
  BlurRadius: 20,
  NoiseCoefficient: 0.0045,
  ProgressiveNoiseCoefficient: 0,
  MaxBlurRadius: 100,
  blurColors: (overrides?: Partial<BlurColors>): BlurColors => ({
    blendColors: overrides?.blendColors ?? [],
    brightness: overrides?.brightness ?? 0,
    contrast: overrides?.contrast ?? 1,
    saturation: overrides?.saturation ?? 1,
  }),
} as const;

export function isBlurSupported(): boolean {
  if (typeof CSS === "undefined" || typeof CSS.supports !== "function") return false;
  return (
    CSS.supports("backdrop-filter", "blur(1px)") ||
    CSS.supports("-webkit-backdrop-filter", "blur(1px)")
  );
}

function clampRadius(radius: number): number {
  if (!Number.isFinite(radius) || radius <= 0) return 0;
  return Math.min(BlurDefaults.MaxBlurRadius, radius);
}

// A small repeated, monochrome dither tile avoids regenerating noise on every frame.
function noiseTile(coefficient: number) {
  if (!(coefficient > 0)) return undefined;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".8" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#n)" opacity="${Math.min(1, coefficient*4)}"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export interface BlurSurfaceProps {
  blurRadius?: number;
  blurRadiusX?: number;
  blurRadiusY?: number;
  /** Legacy CSS saturation percentage (`100` = unchanged). */
  saturation?: number;
  tintColor?: string;
  colors?: BlurColors;
  noiseCoefficient?: number;
  cornerRadius?: number;
  enabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export function BlurSurface({
  blurRadius = BlurDefaults.BlurRadius,
  blurRadiusX,
  blurRadiusY,
  saturation,
  tintColor,
  noiseCoefficient = BlurDefaults.NoiseCoefficient,
  colors,
  cornerRadius = 0,
  enabled = true,
  className,
  style,
  children,
}: BlurSurfaceProps) {
  const rx = clampRadius(blurRadiusX ?? blurRadius);
  const ry = clampRadius(blurRadiusY ?? blurRadius);
  const sigmaX = rx * BLUR_RADIUS_TO_SIGMA;
  const sigmaY = ry * BLUR_RADIUS_TO_SIGMA;

  const brightness = colors?.brightness ?? 0;
  const contrast = colors?.contrast ?? 1;
  const satMultiplier =
    colors?.saturation !== undefined
      ? colors.saturation
      : saturation !== undefined
        ? saturation / 100
        : 1;
  const blendLayers = useMemo(
    () =>
      (colors?.blendColors ?? []).slice(0, MAX_BLEND_LAYERS).map((entry) => ({
        color: entry.color,
        mode: entry.mode ?? entry.blendMode ?? "SrcOver",
      })),
    [colors?.blendColors],
  );

  const hasColorAdjust =
    Math.abs(brightness) > 0.001 ||
    Math.abs(contrast - 1) > 0.001 ||
    Math.abs(satMultiplier - 1) > 0.001;
  const hasBlur = sigmaX > 0.01 || sigmaY > 0.01;
  const isActive = enabled && (hasBlur || hasColorAdjust || blendLayers.length > 0);

  const svgFilter = useMemo(() => {
    if (!isActive) return null;
    const needsSvg =
      blendLayers.length > 0 ||
      Math.abs(sigmaX - sigmaY) > 0.05 ||
      Math.abs(brightness) > 0.001 ||
      Math.abs(contrast - 1) > 0.001;
    if (!needsSvg) return null;
    return ensureBlurSvgFilter({
      sigmaX,
      sigmaY,
      brightness,
      contrast,
      saturation: satMultiplier,
      blendColors: blendLayers,
    });
  }, [isActive, blendLayers, sigmaX, sigmaY, brightness, contrast, satMultiplier]);

  const cssFilter = useMemo(() => {
    if (!isActive || svgFilter) return undefined;
    const parts: string[] = [];
    const maxSigma = Math.max(sigmaX, sigmaY);
    if (maxSigma > 0.01) parts.push(`blur(${maxSigma.toFixed(2)}px)`);
    if (Math.abs(brightness) > 0.001) {
      parts.push(`brightness(${Math.max(0, 1 + brightness).toFixed(3)})`);
    }
    if (Math.abs(contrast - 1) > 0.001) {
      parts.push(`contrast(${Math.max(0, contrast).toFixed(3)})`);
    }
    if (Math.abs(satMultiplier - 1) > 0.001) {
      parts.push(`saturate(${Math.round(Math.max(0, satMultiplier) * 100)}%)`);
    }
    return parts.length > 0 ? parts.join(" ") : undefined;
  }, [isActive, svgFilter, sigmaX, sigmaY, brightness, contrast, satMultiplier]);

  // A backdrop filter on the parent isolates its children from the sampled pixels.
  // Paint the CSS blur and blend layers as siblings below the foreground instead.
  const layered = isActive && !svgFilter && blendLayers.length > 0 &&
    !(blendLayers.length === 1 && blendLayers[0].mode === "SrcOver" && !tintColor);
  const resolvedFilter = layered ? undefined : svgFilter ?? cssFilter;
  const fallbackBg =
    tintColor ??
    (!svgFilter && blendLayers.length === 1 && blendLayers[0].mode === "SrcOver"
      ? blendLayers[0].color
      : undefined);

  return (
    <div
      data-miuix-glass-blur={isActive ? "true" : undefined}
      style={{
        backgroundImage: isActive ? noiseTile(noiseCoefficient) : undefined,
        ...style,
        backgroundColor: fallbackBg ?? style?.backgroundColor,
        backdropFilter: resolvedFilter,
        WebkitBackdropFilter: resolvedFilter,
        borderRadius: cornerRadius > 0 ? cornerRadius : style?.borderRadius,
      }}
      className={cn(layered && "miuix-blur-layers", cornerRadius > 0 && "overflow-hidden", className)}
    >
      {layered && cssFilter && (
        <div
          aria-hidden="true"
          data-miuix-glass-blur="true"
          className="pointer-events-none absolute inset-0"
          style={{ backdropFilter: cssFilter, WebkitBackdropFilter: cssFilter, borderRadius: "inherit" }}
        />
      )}
      {layered
        ? blendLayers.map((layer, idx) => (
            <div
              key={idx}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                ...fallbackBlend(layer.mode, layer.color),
                borderRadius: "inherit",
              }}
            />
          ))
        : null}
      {children}
    </div>
  );
}

export type ProgressiveBlurDirection =
  | "top"
  | "bottom"
  | "left"
  | "right"
  | "topToBottom"
  | "bottomToTop"
  | "leftToRight"
  | "rightToLeft";

export interface ProgressiveBlurSpec {
  readonly angle: number;
  readonly startFraction: number;
  readonly endFraction: number;
  readonly curve: number;
}

export const ProgressiveBlurPresets = {
  Top: { angle: 90, startFraction: 0, endFraction: 1, curve: 1 } satisfies ProgressiveBlurSpec,
  Bottom: { angle: 270, startFraction: 0, endFraction: 1, curve: 1 } satisfies ProgressiveBlurSpec,
  Left: { angle: 0, startFraction: 0, endFraction: 1, curve: 1 } satisfies ProgressiveBlurSpec,
  Right: { angle: 180, startFraction: 0, endFraction: 1, curve: 1 } satisfies ProgressiveBlurSpec,
} as const;

export interface ProgressiveBlurProps {
  direction?: ProgressiveBlurDirection;
  /** CSS gradient angle in degrees (overrides `direction` when provided). */
  angle?: number;
  startFraction?: number;
  endFraction?: number;
  curve?: number;
  blurRadius?: number;
  blurRadiusX?: number;
  blurRadiusY?: number;
  colors?: BlurColors;
  noiseCoefficient?: number;
  height?: number | string;
  enabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

function directionToCssGradientAngle(direction: ProgressiveBlurDirection): string {
  switch (direction) {
    case "bottom":
    case "bottomToTop":
      return "to top";
    case "left":
    case "leftToRight":
      return "to right";
    case "right":
    case "rightToLeft":
      return "to left";
    case "top":
    case "topToBottom":
    default:
      return "to bottom";
  }
}

const BAND_COUNT = 5;

/**
 * True multi-band incremental Gaussian progressive blur (`sigma = radius * 0.45`).
 * Bands add variance in quadrature so perceived blur smoothly ramps from `startFraction`
 * (full blur) to `endFraction` (sharp).
 */
export function ProgressiveBlur({
  direction = "top",
  angle,
  startFraction = 0,
  endFraction = 1,
  curve = 1,
  blurRadius = BlurDefaults.BlurRadius,
  blurRadiusX,
  blurRadiusY,
  colors,
  noiseCoefficient = BlurDefaults.ProgressiveNoiseCoefficient,
  height,
  enabled = true,
  className,
  style,
  children,
}: ProgressiveBlurProps) {
  const maxRadius = Math.max(clampRadius(blurRadiusX ?? blurRadius), clampRadius(blurRadiusY ?? blurRadius));
  const maxSigma = maxRadius * BLUR_RADIUS_TO_SIGMA;
  const safeCurve = curve > 0 ? curve : 1;
  const start = Math.max(0, Math.min(1, startFraction));
  const end = Math.max(start + 0.01, Math.min(1, endFraction));
  const span = end - start;
  const gradientDir =
    angle !== undefined ? `${angle}deg` : directionToCssGradientAngle(direction);

  const bands = useMemo(() => {
    if (!enabled || maxSigma <= 0.01) return [];
    const list: { deltaSigma: number; mask: string }[] = [];
    let prevSigma = 0;
    for (let i = 1; i <= BAND_COUNT; i++) {
      const targetFrac = i / BAND_COUNT;
      const targetSigma = maxSigma * Math.pow(targetFrac, safeCurve);
      const deltaSigma = Math.sqrt(Math.max(0, targetSigma * targetSigma - prevSigma * prevSigma));
      prevSigma = targetSigma;
      if (deltaSigma <= 0.05) continue;

      const opaqueStop = (start + span * ((BAND_COUNT - i) / BAND_COUNT)) * 100;
      const clearStop = (start + span * ((BAND_COUNT - i + 1.2) / BAND_COUNT)) * 100;
      const clampedClear = Math.min(100, clearStop);
      list.push({
        deltaSigma,
        mask: `linear-gradient(${gradientDir}, rgba(0,0,0,1) 0%, rgba(0,0,0,1) ${opaqueStop.toFixed(1)}%, rgba(0,0,0,0) ${clampedClear.toFixed(1)}%)`,
      });
    }
    return list;
  }, [enabled, maxSigma, safeCurve, start, span, gradientDir]);

  const resolvedHeight = height !== undefined ? height : !className && !children ? 80 : undefined;
  const overlayMask = `linear-gradient(${gradientDir}, black ${start*100}%, transparent ${end*100}%)`;

  return (
    <div
      style={{
        height: resolvedHeight,
        ...style,
      }}
      className={cn("relative overflow-hidden", !children && "pointer-events-none", className)}
    >
      {bands.map((band, idx) => {
        const filter = `blur(${band.deltaSigma.toFixed(2)}px)`;
        return (
          <div
            key={idx}
            aria-hidden="true"
            data-miuix-glass-blur="true"
            style={{
              backdropFilter: filter,
              WebkitBackdropFilter: filter,
              maskImage: band.mask,
              WebkitMaskImage: band.mask,
            }}
            className="pointer-events-none absolute inset-0"
          />
        );
      })}
      {enabled && (colors || noiseCoefficient > 0) ? (
        <BlurSurface
          blurRadius={0}
          colors={colors}
          noiseCoefficient={0}
          className="pointer-events-none absolute inset-0"
          style={{maskImage: overlayMask, WebkitMaskImage: overlayMask, backgroundImage: noiseTile(noiseCoefficient)}}
        />
      ) : null}
      {children != null ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
}
