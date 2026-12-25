/** Cache key of the glass refraction shader (mirrors `GlassShader.kt`). */
export const GLASS_SHADER_KEY = "MiuixGlass";

/** Cache key of the colour-blend shader (mirrors `GlassShader.kt`). */
export const GLASS_COLOR_BLEND_SHADER_KEY = "MiuixGlassColorBlend";

/**
 * Web luminance curve weights matching `kCurveWeights` in `GlassShader.kt`.
 */
export const GLASS_LUMA_WEIGHTS = [0.2125, 0.7153, 0.0721] as const;

/**
 * Shadow tint matching `kShadowTint` in `GlassShader.kt`.
 */
export const GLASS_SHADOW_TINT = [0.07874, 0.02848, 0.09278] as const;

/**
 * Computes relative luma matching `luma()` in `GlassShader.kt`.
 */
export function glassLuma(r: number, g: number, b: number): number {
  return (
    r * GLASS_LUMA_WEIGHTS[0] +
    g * GLASS_LUMA_WEIGHTS[1] +
    b * GLASS_LUMA_WEIGHTS[2]
  );
}
