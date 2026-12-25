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
