import { Transforms } from "../core/Transforms";

/**
 * OkLCH representation with normalized, user-friendly ranges.
 * - `l`: 0..100 (lightness percent)
 * - `c`: 0..100 (chroma percent, mapped to internal [0.0, 0.4])
 * - `h`: hue in degrees [0, 360]
 */
export class OkLch {
  constructor(
    public readonly l: number,
    public readonly c: number,
    public readonly h: number,
  ) {}

  toColor(alpha = 1): string {
    const lN = Math.min(1, Math.max(0, this.l / 100));
    const cN = Math.min(0.4, Math.max(0, (this.c / 100) * 0.4));
    const hDeg = ((this.h % 360) + 360) % 360;
    return Transforms.oklchToColor(lN, cN, hDeg, alpha);
  }
}
