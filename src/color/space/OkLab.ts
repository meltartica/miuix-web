import { Transforms } from "../core/Transforms";

/**
 * OkLAB representation with normalized, user-friendly ranges.
 * - `l`: 0..100 (lightness percent)
 * - `a`: -100..100 (green-red axis, mapped to internal [-0.4, 0.4])
 * - `b`: -100..100 (blue-yellow axis, mapped to internal [-0.4, 0.4])
 */
export class OkLab {
  constructor(
    public readonly l: number,
    public readonly a: number,
    public readonly b: number,
  ) {}

  toColor(alpha = 1): string {
    const lN = Math.min(1, Math.max(0, this.l / 100));
    const aN = Math.min(0.4, Math.max(-0.4, (this.a / 100) * 0.4));
    const bN = Math.min(0.4, Math.max(-0.4, (this.b / 100) * 0.4));
    return Transforms.okLabToColor([lN, aN, bN], alpha);
  }
}
