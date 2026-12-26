// Copyright 2026, compose-miuix-ui contributors
// SPDX-License-Identifier: Apache-2.0
// 1:1 port of D:\Dev\Projects\miuix\miuix-material\...\GlassShadow.kt

export interface GlassShadow {
  color: string;
  offsetX: number;
  offsetY: number;
  radius: number;
  dispersion: number;
}

const Black = "rgba(0, 0, 0, 0.05)";

export const GlassShadows = {
  Low: { color: Black, offsetX: 0, offsetY: 0, radius: 44, dispersion: 0.5 } satisfies GlassShadow,
  Regular: { color: Black, offsetX: 0, offsetY: 2, radius: 64, dispersion: 0.5 } satisfies GlassShadow,
  High: { color: Black, offsetX: 0, offsetY: 4, radius: 80, dispersion: 0.5 } satisfies GlassShadow,
  ExtraHigh: { color: Black, offsetX: 0, offsetY: 70, radius: 96, dispersion: 0.5 } satisfies GlassShadow,
  Float: { color: Black, offsetX: 0, offsetY: 0, radius: 24, dispersion: 0.5 } satisfies GlassShadow,
} as const;

function scaleColorAlpha(color: string, alpha: number): string {
  if (alpha >= 0.999) return color;
  // Legacy rgba(r, g, b, a)
  if (/rgba\(/i.test(color)) {
    return color.replace(
      /rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*([0-9.]+)\s*\)/gi,
      (_, r: string, g: string, b: string, baseAlpha: string) =>
        `rgba(${r}, ${g}, ${b}, ${(Number.parseFloat(baseAlpha) * alpha).toFixed(4)})`,
    );
  }
  // Modern CSS rgb(r g b / a)
  if (/rgb\([^/]+\/[^)]+\)/i.test(color)) {
    return color.replace(
      /rgb\(\s*([0-9.]+)\s+([0-9.]+)\s+([0-9.]+)\s*\/\s*([0-9.]+)(%?)\s*\)/gi,
      (_, r: string, g: string, b: string, baseAlpha: string, pct: string) => {
        const a = Number.parseFloat(baseAlpha) * (pct === "%" ? 0.01 : 1) * alpha;
        return `rgb(${r} ${g} ${b} / ${a.toFixed(4)})`;
      },
    );
  }
  return `color-mix(in srgb, ${color} ${(alpha * 100).toFixed(1)}%, transparent)`;
}

function fmtPx(value: number): string {
  return `${Number(value.toFixed(2))}px`;
}

/**
 * Converts a `GlassShadow` (defined in `GlassDefaults.SourceDensity = 3` reference px) into a
 * CSS `box-shadow` value, scaled by `alpha`.
 */
export function glassShadowToCss(
  shadow: GlassShadow,
  alpha = 1,
  sourceDensity = 3,
): string | undefined {
  const a = Math.max(0, Math.min(1, alpha));
  if (a <= 0.001) return undefined;
  const scale = sourceDensity > 0 ? 1 / sourceDensity : 1;
  const ox = shadow.offsetX * scale;
  const oy = shadow.offsetY * scale;
  // The shader starts at full alpha outside the silhouette and falls off
  // quadratically. CSS convolves the edge, halving alpha at the boundary.
  const blur = Math.max(0, shadow.radius * scale * 0.8);
  const edgeColor = shadow.color === Black ? "rgba(0, 0, 0, 0.1)" : shadow.color;
  return `${ox === 0 ? "0" : fmtPx(ox)} ${oy === 0 ? "0" : fmtPx(oy)} ${blur === 0 ? "0" : fmtPx(blur)} ${scaleColorAlpha(edgeColor, a)}`;
}
