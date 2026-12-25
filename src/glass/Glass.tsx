export {
  GlassSurface as Glass,
  type GlassSurfaceProps as GlassProps,
} from "./GlassSurface";

/** Default constants for glass surfaces (mirrors `GlassDefaults` in `GlassDefaults.kt`). */
export const GlassDefaults = {
  CornerRadius: 24,
  SourceDensity: 3,
  Overspill: 3,
  NoiseCoefficient: 0.0045,
} as const;
