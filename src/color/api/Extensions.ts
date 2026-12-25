import { Transforms } from "../core/Transforms";
import { Hsv } from "../space/Hsv";
import { OkLab } from "../space/OkLab";
import { OkLch } from "../space/OkLch";

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

/** Convert CSS color string to user-friendly OkLab. */
export function toOkLab(color: string): OkLab {
  const lab = Transforms.colorToOkLab(color);
  const l = clamp(lab[0] * 100, 0, 100);
  const a = clamp((lab[1] / 0.4) * 100, -100, 100);
  const b = clamp((lab[2] / 0.4) * 100, -100, 100);
  return new OkLab(l, a, b);
}

/** Convert CSS color string to Hsv. */
export function toHsv(color: string): Hsv {
  const hsvArr = Transforms.colorToHsv(color);
  const h = hsvArr[0];
  const s = clamp(hsvArr[1] * 100, 0, 100);
  const v = clamp(hsvArr[2] * 100, 0, 100);
  return new Hsv(h, s, v);
}

/** Convert CSS color string to user-friendly OkLch. */
export function toOkLch(color: string): OkLch {
  const lch = Transforms.colorToOklch(color);
  const l = clamp(lch[0] * 100, 0, 100);
  const c = clamp((lch[1] / 0.4) * 100, 0, 100);
  const h = lch[2];
  return new OkLch(l, c, h);
}
