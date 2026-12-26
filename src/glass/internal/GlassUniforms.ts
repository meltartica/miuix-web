import type { GlassStyle } from "../../material/GlassStyle";

const SOURCE_DENSITY = 3;

export interface GlassUniforms {
  cornerRadius: number;
  alpha: number;
  edgeFullPx: number;
  thickness: number;
  reflectOffset: number;
  ior: number;
  reflectStrength: number;
  reflectLighten: number;
  colorPow: number;
  tint?: string;
  tintStrength: number;
  colorWhite: number;
  colorMix: number;
  bgSaturation: number;
  bgBrightness: number;
  wideRadiusX: number;
  wideRadiusY: number;
  wideCollapse: number;
}

function parseTintAlpha(color: string | undefined): number | undefined {
  if (!color) return undefined;
  const rgba = color.match(/rgba\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*([0-9.]+)\s*\)/i);
  if (rgba) return Number.parseFloat(rgba[1]);
  const slash = color.match(/rgb\([^/]+\/\s*([0-9.]+)(%?)\s*\)/i);
  if (slash) return Number.parseFloat(slash[1]) * (slash[2] === "%" ? 0.01 : 1);
  return undefined;
}

/**
 * Computes normalized glass shader uniforms from a `GlassStyle` and surface dimensions
 * (mirrors `glassEffect` in `GlassUniforms.kt`).
 */
export function computeGlassUniforms(
  style: GlassStyle,
  cornerRadius: number,
  width: number,
  height: number,
  alpha: number = 1,
  tint?: string,
  density: number = 1,
  downscaleFactor: number = 1,
  tintAlpha?: number,
): GlassUniforms | null {
  if (width <= 0 || height <= 0) return null;

  const safeDownscale = downscaleFactor > 0 ? downscaleFactor : 1;
  const sourceScale = density / SOURCE_DENSITY;
  const edgeFullPx = Math.max(style.edge.width * sourceScale, 1);
  const wideReach = (style.blur.big * sourceScale) / safeDownscale;
  const textureHalfW = (width * 0.5) / safeDownscale;
  const textureHalfH = (height * 0.5) / safeDownscale;
  const wideRadiusX = Math.min(wideReach, textureHalfW);
  const wideRadiusY = Math.min(wideReach, textureHalfH);
  const halfMax = Math.max(Math.max(textureHalfW, textureHalfH), 1);
  const wideCollapse = Math.min(Math.max(wideReach / halfMax, 0), 1);
  const resolvedTintAlpha =
    tint !== undefined ? (tintAlpha ?? parseTintAlpha(tint) ?? style.inner.tintStrength) : style.inner.tintStrength;

  return {
    cornerRadius,
    alpha: Math.min(Math.max(style.inner.alpha * alpha, 0), 1),
    edgeFullPx: edgeFullPx / safeDownscale,
    thickness: (style.edge.thickness * sourceScale) / safeDownscale,
    reflectOffset: (style.edge.reflectOffset * sourceScale) / safeDownscale,
    ior: style.refract.ior,
    reflectStrength: style.reflect.strength,
    reflectLighten: style.reflect.lighten,
    colorPow: style.inner.colorPow,
    tint: tint ?? style.inner.tint,
    tintStrength: resolvedTintAlpha,
    colorWhite: style.inner.colorWhite,
    colorMix: style.inner.colorMix,
    bgSaturation: style.background.saturation,
    bgBrightness: style.background.brightness,
    wideRadiusX,
    wideRadiusY,
    wideCollapse,
  };
}
