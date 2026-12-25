import { rgb01ToCss } from "../core/Transforms";

/**
 * HSV representation with normalized, user-friendly ranges.
 * - `h`: hue in degrees [0, 360]
 * - `s`: saturation in percent [0, 100]
 * - `v`: value/brightness in percent [0, 100]
 */
export class Hsv {
  constructor(
    public readonly h: number,
    public readonly s: number,
    public readonly v: number,
  ) {}

  toColor(alpha = 1): string {
    const hue = ((this.h % 360) + 360) % 360;
    const sN = Math.min(1, Math.max(0, this.s / 100));
    const vN = Math.min(1, Math.max(0, this.v / 100));
    const c = vN * sN;
    const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
    const m = vN - c;
    let r = 0, g = 0, b = 0;
    if (hue < 60) [r, g, b] = [c, x, 0];
    else if (hue < 120) [r, g, b] = [x, c, 0];
    else if (hue < 180) [r, g, b] = [0, c, x];
    else if (hue < 240) [r, g, b] = [0, x, c];
    else if (hue < 300) [r, g, b] = [x, 0, c];
    else [r, g, b] = [c, 0, x];
    return rgb01ToCss(r + m, g + m, b + m, alpha);
  }
}
