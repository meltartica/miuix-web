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
): GlassUniforms | null {
  if (width <= 0 || height <= 0) return null;

  const sourceScale = density / SOURCE_DENSITY;
  const edgeFullPx = Math.max(style.edge.width * sourceScale, 1);
  const wideReach = (style.blur.big * sourceScale) / downscaleFactor;
  const wideRadiusX = Math.min(wideReach, width * 0.5);
  const wideRadiusY = Math.min(wideReach, height * 0.5);
  const halfMax = Math.max((Math.max(width, height) * 0.5) / downscaleFactor, 1);
  const wideCollapse = Math.min(Math.max(wideReach / halfMax, 0), 1);

  return {
    cornerRadius,
    alpha: Math.min(Math.max(style.inner.alpha * alpha, 0), 1),
    edgeFullPx: edgeFullPx / downscaleFactor,
    thickness: (style.edge.thickness * sourceScale) / downscaleFactor,
    reflectOffset: (style.edge.reflectOffset * sourceScale) / downscaleFactor,
    ior: style.refract.ior,
    reflectStrength: style.reflect.strength,
    reflectLighten: style.reflect.lighten,
    colorPow: style.inner.colorPow,
    tint: tint ?? style.inner.tint,
    tintStrength: style.inner.tintStrength,
    colorWhite: style.inner.colorWhite,
    colorMix: style.inner.colorMix,
    bgSaturation: style.background.saturation,
    bgBrightness: style.background.brightness,
    wideRadiusX,
    wideRadiusY,
    wideCollapse,
  };
}
