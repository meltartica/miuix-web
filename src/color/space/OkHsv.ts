import { Transforms } from "../core/Transforms";

/**
 * OkHSV representation with normalized, user-friendly ranges.
 * - `h`: hue in degrees [0, 360]
 * - `s`: saturation in percent [0, 100]
 * - `v`: value/brightness in percent [0, 100]
 */
export class OkHsv {
  constructor(
    public readonly h: number,
    public readonly s: number,
    public readonly v: number,
  ) {}

  toColor(alpha = 1): string {
    const hueNorm = (((this.h % 360) + 360) % 360) / 360;
    const sN = Math.min(1, Math.max(0, this.s / 100));
    const vN = Math.min(1, Math.max(0, this.v / 100));
    return Transforms.okhsvToColor(hueNorm, sN, vN, alpha);
  }
}
