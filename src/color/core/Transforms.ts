export type RgbTuple = [number, number, number];
export type OkLabTuple = [number, number, number];
export type OkLchTuple = [number, number, number];
export type HsvTuple = [number, number, number];
export type OkHsvTuple = [number, number, number];

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

function toDegrees(rad: number): number {
  return (rad * 180.0) / Math.PI;
}

function toRadians(deg: number): number {
  return (deg * Math.PI) / 180.0;
}

function srgbTransferFunction(a: number): number {
  return 0.0031308 >= a ? 12.92 * a : 1.055 * Math.pow(a, 0.4166666666666667) - 0.055;
}

function srgbTransferFunctionInv(a: number): number {
  return 0.04045 < a ? Math.pow((a + 0.055) / 1.055, 2.4) : a / 12.92;
}

function linearSrgbToOklab(r: number, g: number, b: number): OkLabTuple {
  const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
  const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
  const s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;

  const lCbrt = Math.cbrt(l);
  const mCbrt = Math.cbrt(m);
  const sCbrt = Math.cbrt(s);

  return [
    0.2104542553 * lCbrt + 0.793617785 * mCbrt - 0.0040720468 * sCbrt,
    1.9779984951 * lCbrt - 2.428592205 * mCbrt + 0.4505937099 * sCbrt,
    0.0259040371 * lCbrt + 0.7827717662 * mCbrt - 0.808675766 * sCbrt,
  ];
}

function oklabToLinearSrgb(l: number, a: number, b: number): RgbTuple {
  const lCbrt = l + 0.3963377774 * a + 0.2158037573 * b;
  const mCbrt = l - 0.1055613458 * a - 0.0638541728 * b;
  const sCbrt = l - 0.0894841775 * a - 1.291485548 * b;

  const lLin = lCbrt * lCbrt * lCbrt;
  const mLin = mCbrt * mCbrt * mCbrt;
  const sLin = sCbrt * sCbrt * sCbrt;

  return [
    4.0767416621 * lLin - 3.3077115913 * mLin + 0.2309699292 * sLin,
    -1.2684380046 * lLin + 2.6097574011 * mLin - 0.3413193965 * sLin,
    -0.0041960863 * lLin - 0.7034186147 * mLin + 1.707614701 * sLin,
  ];
}

function toe(x: number): number {
  const k1 = 0.206;
  const k2 = 0.03;
  const k3 = (1 + k1) / (1 + k2);
  return 0.5 * (k3 * x - k1 + Math.sqrt((k3 * x - k1) * (k3 * x - k1) + 4 * k2 * k3 * x));
}

function toeInv(x: number): number {
  const k1 = 0.206;
  const k2 = 0.03;
  const k3 = (1 + k1) / (1 + k2);
  return (x * x + k1 * x) / (k3 * (x + k2));
}

function computeMaxSaturation(a: number, b: number): number {
  let k0: number;
  let k1: number;
  let k2: number;
  let k3: number;
  let k4: number;
  let wl: number;
  let wm: number;
  let ws: number;

  if (-1.88170328 * a - 0.80936493 * b > 1) {
    k0 = 1.19086277;
    k1 = 1.76576728;
    k2 = 0.59662641;
    k3 = 0.75515197;
    k4 = 0.56771245;
    wl = 4.0767416621;
    wm = -3.3077115913;
    ws = 0.2309699292;
  } else if (1.81444104 * a - 1.19445276 * b > 1) {
    k0 = 0.73956515;
    k1 = -0.45954404;
    k2 = 0.08285427;
    k3 = 0.1254107;
    k4 = 0.14503204;
    wl = -1.2684380046;
    wm = 2.6097574011;
    ws = -0.3413193965;
  } else {
    k0 = 1.35733652;
    k1 = -0.00915799;
    k2 = -1.1513021;
    k3 = -0.50559606;
    k4 = 0.00692167;
    wl = -0.0041960863;
    wm = -0.7034186147;
    ws = 1.707614701;
  }

  let s = k0 + k1 * a + k2 * b + k3 * a * a + k4 * a * b;

  const kL = 0.3963377774 * a + 0.2158037573 * b;
  const kM = -0.1055613458 * a - 0.0638541728 * b;
  const kS = -0.0894841775 * a - 1.291485548 * b;

  const lCbrt = 1 + s * kL;
  const mCbrt = 1 + s * kM;
  const sCbrt = 1 + s * kS;

  const lLin = lCbrt * lCbrt * lCbrt;
  const mLin = mCbrt * mCbrt * mCbrt;
  const sLin = sCbrt * sCbrt * sCbrt;

  const lDs = 3 * kL * lCbrt * lCbrt;
  const mDs = 3 * kM * mCbrt * mCbrt;
  const sDs = 3 * kS * sCbrt * sCbrt;

  const lDs2 = 6 * kL * kL * lCbrt;
  const mDs2 = 6 * kM * kM * mCbrt;
  const sDs2 = 6 * kS * kS * sCbrt;

  const f = wl * lLin + wm * mLin + ws * sLin;
  const f1 = wl * lDs + wm * mDs + ws * sDs;
  const f2 = wl * lDs2 + wm * mDs2 + ws * sDs2;

  s -= (f * f1) / (f1 * f1 - 0.5 * f * f2);
  return s;
}

function findCusp(a: number, b: number): [number, number] {
  const sCusp = computeMaxSaturation(a, b);
  const rgbAtMax = oklabToLinearSrgb(1, sCusp * a, sCusp * b);
  const lCusp = Math.cbrt(1 / Math.max(rgbAtMax[0], rgbAtMax[1], rgbAtMax[2]));
  const cCusp = lCusp * sCusp;
  return [lCusp, cCusp];
}

function getSTMax(a: number, b: number, cusp?: [number, number]): [number, number] {
  const [l, c] = cusp ?? findCusp(a, b);
  return [c / l, c / (1 - l)];
}

export function rgb01ToCss(r: number, g: number, b: number, alpha = 1): string {
  const ri = Math.round(clamp01(r) * 255);
  const gi = Math.round(clamp01(g) * 255);
  const bi = Math.round(clamp01(b) * 255);
  const a = clamp01(alpha);
  if (a >= 0.999) {
    return `#${ri.toString(16).padStart(2, "0")}${gi.toString(16).padStart(2, "0")}${bi.toString(16).padStart(2, "0")}`.toUpperCase();
  }
  return `rgba(${ri}, ${gi}, ${bi}, ${Number(a.toFixed(4))})`;
}

/** Alpha of the hex and comma-separated RGB formats supported by the picker. */
export function parseCssAlpha(color: string): number {
  const value = color.trim();
  if (/^#[\da-f]{4}$/i.test(value)) return parseInt(value[4], 16) / 15;
  if (/^#[\da-f]{8}$/i.test(value)) return parseInt(value.slice(7), 16) / 255;
  const alpha = value.match(/^rgba?\([^,]+,[^,]+,[^,]+,\s*([\d.]+)(%)?\s*\)$/i);
  return alpha ? clamp01(Number(alpha[1]) / (alpha[2] ? 100 : 1)) : 1;
}

export function parseCssColorToRgb01(color: string): RgbTuple {
  const trimmed = color.trim();
  if (trimmed.startsWith("#")) {
    let hex = trimmed.slice(1);
    if (hex.length === 3 || hex.length === 4) {
      hex = hex
        .split("")
        .map((c) => c + c)
        .join("");
    }
    const r = parseInt(hex.slice(0, 2), 16) / 255;
    const g = parseInt(hex.slice(2, 4), 16) / 255;
    const b = parseInt(hex.slice(4, 6), 16) / 255;
    return [Number.isFinite(r) ? r : 0, Number.isFinite(g) ? g : 0, Number.isFinite(b) ? b : 0];
  }
  const match = trimmed.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);
  if (match) {
    return [
      clamp01(Number(match[1]) / 255),
      clamp01(Number(match[2]) / 255),
      clamp01(Number(match[3]) / 255),
    ];
  }
  return [0, 0, 0];
}

const okLchHueCache = new Map<string, string[]>();

/**
 * Core color processing and transform implementations matching upstream `Transforms`.
 */
export const Transforms = {
  rgbToOkLab(color: RgbTuple): OkLabTuple {
    const l = Math.cbrt(0.4122214708 * color[0] + 0.5363325363 * color[1] + 0.0514459929 * color[2]);
    const m = Math.cbrt(0.2119034982 * color[0] + 0.6806995451 * color[1] + 0.1073969566 * color[2]);
    const s = Math.cbrt(0.0883024619 * color[0] + 0.2817188376 * color[1] + 0.6299787005 * color[2]);

    return [
      0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
      1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
      0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
    ];
  },

  okLabToRgb(color: OkLabTuple): RgbTuple {
    const l1 = color[0] + 0.3963377774 * color[1] + 0.2158037573 * color[2];
    const m1 = color[0] - 0.1055613458 * color[1] - 0.0638541728 * color[2];
    const s1 = color[0] - 0.0894841775 * color[1] - 1.291485548 * color[2];

    const l = l1 * l1 * l1;
    const m = m1 * m1 * m1;
    const s = s1 * s1 * s1;

    return [
      clamp01(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
      clamp01(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
      clamp01(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
    ];
  },

  okLabToOklch(lab: OkLabTuple): OkLchTuple {
    const [l, a, b] = lab;
    const c = Math.sqrt(a * a + b * b);
    let h = toDegrees(Math.atan2(b, a));
    if (h < 0) h += 360;
    return [l, c, h];
  },

  oklchToOkLab(lch: OkLchTuple): OkLabTuple {
    const [l, c] = lch;
    const hRad = toRadians(lch[2]);
    return [l, c * Math.cos(hRad), c * Math.sin(hRad)];
  },

  okLabToColor(okLab: OkLabTuple, alpha = 1): string {
    const rgb = Transforms.okLabToRgb(okLab);
    return rgb01ToCss(rgb[0], rgb[1], rgb[2], alpha);
  },

  oklchToColor(l: number, c: number, h: number, alpha = 1): string {
    const norm = Transforms.normalizeOklch(l, c, h);
    const lab = Transforms.oklchToOkLab(norm);
    return Transforms.okLabToColor(lab, alpha);
  },

  colorToOkLab(color: string): OkLabTuple {
    return Transforms.rgbToOkLab(parseCssColorToRgb01(color));
  },

  colorToOklch(color: string): OkLchTuple {
    const lab = Transforms.colorToOkLab(color);
    const lch = Transforms.okLabToOklch(lab);
    const c = clamp(lch[1], 0, 0.4);
    let h = lch[2] % 360;
    if (h < 0) h += 360;
    return [clamp01(lch[0]), c, h];
  },

  rgbToHsv(r: number, g: number, b: number): HsvTuple {
    const rf = r / 255;
    const gf = g / 255;
    const bf = b / 255;

    const max = Math.max(rf, gf, bf);
    const min = Math.min(rf, gf, bf);
    const delta = max - min;

    let hue = 0;
    if (delta !== 0) {
      if (max === rf) hue = (60 * ((gf - bf) / delta) + 360) % 360;
      else if (max === gf) hue = (60 * ((bf - rf) / delta) + 120) % 360;
      else hue = (60 * ((rf - gf) / delta) + 240) % 360;
    }

    return [
      clamp(hue, 0, 360),
      clamp01(max > 0 ? delta / max : 0),
      clamp01(max),
    ];
  },

  colorToHsv(color: string): HsvTuple {
    const [r, g, b] = parseCssColorToRgb01(color);
    return Transforms.rgbToHsv(Math.round(r * 255), Math.round(g * 255), Math.round(b * 255));
  },

  srgbToOkhsv(r: number, g: number, b: number): OkHsvTuple {
    if (r === 0 && g === 0 && b === 0) return [0, 0, 0];
    const lab = linearSrgbToOklab(
      srgbTransferFunctionInv(r),
      srgbTransferFunctionInv(g),
      srgbTransferFunctionInv(b),
    );

    const c = Math.sqrt(lab[1] * lab[1] + lab[2] * lab[2]);
    const a = c === 0 ? 0 : lab[1] / c;
    const bVal = c === 0 ? 0 : lab[2] / c;

    const l = lab[0];
    const h = 0.5 + (0.5 * Math.atan2(-lab[2], -lab[1])) / Math.PI;

    const [sMax, tMax] = getSTMax(a, bVal);
    const s0 = 0.5;
    const k = 1 - s0 / sMax;

    const t = tMax / (c + l * tMax);
    const lv = t * l;
    const cv = t * c;

    const lvt = toeInv(lv);
    const cvt = (cv * lvt) / lv;

    const rgbScale = oklabToLinearSrgb(lvt, a * cvt, bVal * cvt);
    const scaleL = Math.cbrt(1 / Math.max(rgbScale[0], rgbScale[1], rgbScale[2], 0));

    let l2 = l / scaleL;
    l2 = toe(l2);

    const v = l2 / lv;
    const s = ((s0 + tMax) * cv) / (tMax * s0 + tMax * k * cv);

    return [h, s, v];
  },

  okhsvToSrgb(h: number, s: number, v: number): RgbTuple {
    if (v === 0) return [0, 0, 0];
    const angle = 2 * Math.PI * h;
    const a = Math.cos(angle);
    const b = Math.sin(angle);

    const [sMax, tMax] = getSTMax(a, b);
    const s0 = 0.5;
    const k = 1 - s0 / sMax;

    const lv = 1 - (s * s0) / (s0 + tMax - tMax * k * s);
    const cv = (s * tMax * s0) / (s0 + tMax - tMax * k * s);

    let l = v * lv;
    let c = v * cv;

    const lvt = toeInv(lv);
    const cvt = (cv * lvt) / lv;

    const lNew = toeInv(l);
    c = (c * lNew) / l;
    l = lNew;

    const rgbScale = oklabToLinearSrgb(lvt, a * cvt, b * cvt);
    const scaleL = Math.cbrt(1 / Math.max(rgbScale[0], rgbScale[1], rgbScale[2], 0));

    l *= scaleL;
    c *= scaleL;

    const rgb = oklabToLinearSrgb(l, c * a, c * b);
    return [
      srgbTransferFunction(rgb[0]),
      srgbTransferFunction(rgb[1]),
      srgbTransferFunction(rgb[2]),
    ];
  },

  colorToOkhsv(color: string): OkHsvTuple {
    const [r, g, b] = parseCssColorToRgb01(color);
    return Transforms.srgbToOkhsv(r, g, b);
  },

  okhsvToColor(h: number, s: number, v: number, alpha = 1): string {
    const srgb = Transforms.okhsvToSrgb(h, s, v);
    return rgb01ToCss(srgb[0], srgb[1], srgb[2], alpha);
  },

  generateHsvHueColors(): string[] {
    const steps = 36;
    return Array.from({ length: steps }, (_, i) => {
      const h = (i / steps) * 360;
      const c = 1;
      const x = 1 - Math.abs(((h / 60) % 2) - 1);
      let r = 0, g = 0, b = 0;
      if (h < 60) [r, g, b] = [c, x, 0];
      else if (h < 120) [r, g, b] = [x, c, 0];
      else if (h < 180) [r, g, b] = [0, c, x];
      else if (h < 240) [r, g, b] = [0, x, c];
      else if (h < 300) [r, g, b] = [x, 0, c];
      else [r, g, b] = [c, 0, x];
      return rgb01ToCss(r, g, b, 1);
    });
  },

  generateOkHsvHueColors(): string[] {
    const steps = 36;
    return Array.from({ length: steps }, (_, i) =>
      Transforms.okhsvToColor(i / steps, 1, 1),
    );
  },

  generateOkLchHueColors(l: number, c: number, steps = 36): string[] {
    const lClamped = clamp01(l);
    const cClamped = clamp01(c);
    const key = `${Math.trunc(lClamped * 100)}:${Math.trunc(cClamped * 100)}:${steps}`;
    const cached = okLchHueCache.get(key);
    if (cached) return cached;
    const cInternal = cClamped * 0.4;
    const result = Array.from({ length: steps }, (_, i) => {
      const hDeg = (i / steps) * 360;
      return Transforms.oklchToColor(lClamped, cInternal, hDeg);
    });
    okLchHueCache.set(key, result);
    return result;
  },

  normalizeOklch(l: number, c: number, h: number): OkLchTuple {
    const ln = clamp01(l);
    const cn = clamp(c, 0, 0.4);
    let hn = h % 360;
    if (hn < 0) hn += 360;
    return [ln, cn, hn];
  },
};
