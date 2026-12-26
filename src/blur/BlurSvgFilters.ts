// Copyright 2026, compose-miuix-ui contributors
// SPDX-License-Identifier: Apache-2.0
// SVG filter graph builder for `miuix-blur` on Chromium browsers.

import { supportsSvgBackdropFilter } from "../material/GlassSvgFilters";

const SVG_NS = "http://www.w3.org/2000/svg";
const SVG_HOST_ID = "miuix-blur-svg-filters";
const MAX_REGISTERED_FILTERS = 128;
const MAX_BLEND_LAYERS = 8;
const registeredFilters = new Map<string, SVGElement>();

export interface BlurFilterLayer {
  color: string;
  mode: string;
}

export interface BlurSvgFilterOptions {
  sigmaX: number;
  sigmaY: number;
  /** Upstream additive brightness (-1..1, default 0). */
  brightness?: number;
  /** Upstream multiplicative contrast (default 1). */
  contrast?: number;
  /** Upstream saturation multiplier (default 1). */
  saturation?: number;
  blendColors?: readonly BlurFilterLayer[];
}

function getDefsElement(): SVGDefsElement | null {
  if (typeof document === "undefined") return null;
  let host = document.getElementById(SVG_HOST_ID) as SVGSVGElement | null;
  if (!host) {
    host = document.createElementNS(SVG_NS, "svg");
    host.id = SVG_HOST_ID;
    host.setAttribute("aria-hidden", "true");
    host.style.position = "fixed";
    host.style.width = "0";
    host.style.height = "0";
    host.style.pointerEvents = "none";
    host.style.overflow = "hidden";
    const defs = document.createElementNS(SVG_NS, "defs");
    host.appendChild(defs);
    document.body.appendChild(host);
  }
  return host.querySelector("defs");
}

function createEl(tag: string, attrs: Record<string, string>): SVGElement {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, v);
  }
  return el;
}

function parseColor(color: string): { hex: string; r: number; g: number; b: number; alpha: number } | null {
  const trimmed = color.trim();
  if (trimmed.startsWith("#")) {
    const clean = trimmed.slice(1);
    if (clean.length === 3 || clean.length === 4) {
      const r = Number.parseInt(clean[0] + clean[0], 16);
      const g = Number.parseInt(clean[1] + clean[1], 16);
      const b = Number.parseInt(clean[2] + clean[2], 16);
      const a = clean.length === 4 ? Number.parseInt(clean[3] + clean[3], 16) / 255 : 1;
      return {
        hex: `#${clean[0]}${clean[0]}${clean[1]}${clean[1]}${clean[2]}${clean[2]}`,
        r: r / 255,
        g: g / 255,
        b: b / 255,
        alpha: a,
      };
    }
    if (clean.length === 6 || clean.length === 8) {
      const r = Number.parseInt(clean.slice(0, 2), 16);
      const g = Number.parseInt(clean.slice(2, 4), 16);
      const b = Number.parseInt(clean.slice(4, 6), 16);
      const a = clean.length === 8 ? Number.parseInt(clean.slice(6, 8), 16) / 255 : 1;
      return {
        hex: `#${clean.slice(0, 6)}`,
        r: r / 255,
        g: g / 255,
        b: b / 255,
        alpha: a,
      };
    }
    return null;
  }

  const rgba = trimmed.match(/rgba?\(\s*([0-9.]+)\s*,\s*([0-9.]+)\s*,\s*([0-9.]+)(?:\s*,\s*([0-9.]+))?\s*\)/i);
  if (rgba) {
    const r = Math.max(0, Math.min(255, Math.round(Number.parseFloat(rgba[1]))));
    const g = Math.max(0, Math.min(255, Math.round(Number.parseFloat(rgba[2]))));
    const b = Math.max(0, Math.min(255, Math.round(Number.parseFloat(rgba[3]))));
    const a = rgba[4] !== undefined ? Number.parseFloat(rgba[4]) : 1;
    const hex = `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
    return { hex, r: r / 255, g: g / 255, b: b / 255, alpha: Math.max(0, Math.min(1, a)) };
  }

  const slash = trimmed.match(/rgb\(\s*([0-9.]+)\s+([0-9.]+)\s+([0-9.]+)\s*\/\s*([0-9.]+)(%?)\s*\)/i);
  if (slash) {
    const r = Math.max(0, Math.min(255, Math.round(Number.parseFloat(slash[1]))));
    const g = Math.max(0, Math.min(255, Math.round(Number.parseFloat(slash[2]))));
    const b = Math.max(0, Math.min(255, Math.round(Number.parseFloat(slash[3]))));
    const a = Number.parseFloat(slash[4]) * (slash[5] === "%" ? 0.01 : 1);
    const hex = `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
    return { hex, r: r / 255, g: g / 255, b: b / 255, alpha: Math.max(0, Math.min(1, a)) };
  }

  return null;
}

// Shaders.kt labColor. In D65-normalized XYZ, changing L* while keeping
// a* and b* adds the same delta to f(X), f(Y), and f(Z).
function appendLabColor(filter: SVGElement, input: string, out: string, low: number, high: number, alpha: number) {
  let source = input;
  const linear = { "color-interpolation-filters": "linearRGB" };
  function matrix(result: string, rows: number[]) {
    filter.appendChild(createEl("feColorMatrix", {
      ...linear, in: source, result, type: "matrix", values: [...rows, 0, 0, 0, 1, 0].join(" "),
    }));
    source = result;
  }
  function transfer(result: string, fn: (value: number) => number) {
    const node = createEl("feComponentTransfer", { ...linear, in: source, result });
    const tableValues = Array.from({ length: 256 }, (_, i) => fn(i / 255).toFixed(6)).join(" ");
    for (const ch of ["feFuncR", "feFuncG", "feFuncB"]) {
      node.appendChild(createEl(ch, { type: "table", tableValues }));
    }
    filter.appendChild(node);
    source = result;
  }
  const x = 0.95047, z = 1.08883;
  matrix(out + "xyz", [
    0.4124/x, 0.3576/x, 0.1805/x, 0, 0,
    0.2126, 0.7152, 0.0722, 0, 0,
    0.0193/z, 0.1192/z, 0.9505/z, 0, 0,
  ]);
  transfer(out + "f", v => v > 0.008856 ? Math.cbrt(v) : 7.787 * v + 16/116);
  const scale = high - low;
  const bias = (100 * low + 16 * (1 - scale)) / 116;
  matrix(out + "shift", [
    1, scale - 1, 0, 0, bias,
    0, scale, 0, 0, bias,
    0, scale - 1, 1, 0, bias,
  ]);
  transfer(out + "inv", v => v ** 3 > 0.008856 ? v ** 3 : (v - 16/116) / 7.787);
  matrix(alpha < 1 ? out + "rgb" : out, [
    3.2406*x, -1.5372, -0.4986*z, 0, 0,
    -0.9689*x, 1.8758, 0.0415*z, 0, 0,
    0.0557*x, -0.2040, 1.057*z, 0, 0,
  ]);
  if (alpha < 1) filter.appendChild(createEl("feComposite", {
    in: source, in2: input, result: out, operator: "arithmetic", k2: String(alpha), k3: String(1-alpha),
  }));
}

const SVG_FE_BLEND_MODES: Record<string, string> = {
  multiply: "multiply",
  screen: "screen",
  overlay: "overlay",
  darken: "darken",
  lighten: "lighten",
  "color-dodge": "color-dodge",
  colordodge: "color-dodge",
  micolordodge: "color-dodge",
  "color-burn": "color-burn",
  colorburn: "color-burn",
  micolorburn: "color-burn",
  "hard-light": "hard-light",
  hardlight: "hard-light",
  "soft-light": "soft-light",
  softlight: "soft-light",
  difference: "difference",
  midifference: "difference",
  exclusion: "exclusion",
  hue: "hue",
  saturation: "saturation",
  misaturation: "saturation",
  color: "color",
  luminosity: "luminosity",
};

// CSS has no Lab or LinearLight blend mode. Approximate their luminance
// transfer without ever painting the encoded Lab bounds as a tint.
export function fallbackBlend(mode: string, color: string) {
  if (mode === "Lab" || mode === "LinearLight") {
    const c = parseColor(color);
    if (!c) return {};
    const filter = mode === "Lab"
      ? "contrast(" + (1 + c.alpha * (c.g - c.r - 1)) + ")"
      : "brightness(" + Math.max(0, 1 + (2 * c.r - 1) * c.alpha) + ")";
    return { backdropFilter: filter, WebkitBackdropFilter: filter };
  }
  const blend = mode === "Plus" || mode === "PlusLighter" ? "plus-lighter"
    : mode === "PlusDarker" ? "multiply" : SVG_FE_BLEND_MODES[mode.toLowerCase()] ?? "normal";
  return { backgroundColor: color, mixBlendMode: blend as import("react").CSSProperties["mixBlendMode"] };
}

function hashKey(input: string): string {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

/**
 * Registers (or reuses) an SVG `<filter>` for `BlurSurface` executing independent X/Y
 * Gaussian blur, color controls, and up to `MAX_BLEND_LAYERS` blend layers in sRGB space.
 */
export function ensureBlurSvgFilter(options: BlurSvgFilterOptions): string | null {
  if (!supportsSvgBackdropFilter()) return null;

  const sx = Math.max(0, Number(options.sigmaX.toFixed(2)));
  const sy = Math.max(0, Number(options.sigmaY.toFixed(2)));
  const brightness = options.brightness ?? 0;
  const contrast = options.contrast ?? 1;
  const saturation = options.saturation ?? 1;
  const rawLayers = (options.blendColors ?? []).slice(0, MAX_BLEND_LAYERS);

  const parsedLayers = rawLayers
    .map((layer) => {
      const parsed = parseColor(layer.color);
      if (!parsed || parsed.alpha <= 0.001) return null;
      return { ...parsed, mode: layer.mode.toLowerCase() };
    })
    .filter((l): l is NonNullable<typeof l> => l !== null);

  if (
    sx <= 0.01 &&
    sy <= 0.01 &&
    Math.abs(brightness) <= 0.001 &&
    Math.abs(contrast - 1) <= 0.001 &&
    Math.abs(saturation - 1) <= 0.001 &&
    parsedLayers.length === 0
  ) {
    return null;
  }

  const keyRaw = JSON.stringify({
    sx,
    sy,
    b: brightness.toFixed(3),
    c: contrast.toFixed(3),
    s: saturation.toFixed(3),
    l: parsedLayers.map((l) => `${l.hex}:${l.alpha.toFixed(3)}:${l.mode}`),
  });
  const id = `miuix-bf-${hashKey(keyRaw)}`;
  const existing = registeredFilters.get(id);
  if (existing) {
    registeredFilters.delete(id);
    registeredFilters.set(id, existing);
    return `url(#${id})`;
  }

  const defs = getDefsElement();
  if (!defs) return null;

  const maxSigma = Math.max(sx, sy);
  const pad = maxSigma <= 12 ? 100 : 80;
  const filter = createEl("filter", {
    id,
    "color-interpolation-filters": "sRGB",
    x: `-${pad}%`,
    y: `-${pad}%`,
    width: `${100 + pad * 2}%`,
    height: `${100 + pad * 2}%`,
  });

  let prev = "SourceGraphic";
  let step = 0;

  if (sx > 0.01 || sy > 0.01) {
    const out = `b${step++}`;
    filter.appendChild(
      createEl("feGaussianBlur", {
        in: prev,
        stdDeviation: `${sx} ${sy}`,
        edgeMode: "duplicate",
        result: out,
      }),
    );
    prev = out;
  }

  if (Math.abs(brightness) > 0.001 || Math.abs(contrast - 1) > 0.001) {
    const out = `b${step++}`;
    const slope = contrast;
    const intercept = 0.5 * (1 - contrast) + brightness;
    const transfer = createEl("feComponentTransfer", { in: prev, result: out });
    for (const ch of ["feFuncR", "feFuncG", "feFuncB"]) {
      transfer.appendChild(
        createEl(ch, {
          type: "linear",
          slope: slope.toFixed(4),
          intercept: intercept.toFixed(4),
        }),
      );
    }
    filter.appendChild(transfer);
    prev = out;
  }

  if (Math.abs(saturation - 1) > 0.001) {
    const out = `b${step++}`;
    filter.appendChild(
      createEl("feColorMatrix", {
        in: prev,
        type: "saturate",
        values: Math.max(0, saturation).toFixed(4),
        result: out,
      }),
    );
    prev = out;
  }

  for (let i = 0; i < parsedLayers.length; i++) {
    const layer = parsedLayers[i];
    const a = layer.alpha;
    const out = `l${i}`;
    if (layer.mode === "plus-darker" || layer.mode === "plusdarker") {
      const transfer = createEl("feComponentTransfer", { in: prev, result: out });
      transfer.appendChild(
        createEl("feFuncR", { type: "linear", slope: "1", intercept: (-a * (1 - layer.r)).toFixed(4) }),
      );
      transfer.appendChild(
        createEl("feFuncG", { type: "linear", slope: "1", intercept: (-a * (1 - layer.g)).toFixed(4) }),
      );
      transfer.appendChild(
        createEl("feFuncB", { type: "linear", slope: "1", intercept: (-a * (1 - layer.b)).toFixed(4) }),
      );
      filter.appendChild(transfer);
    } else if (
      layer.mode === "plus" ||
      layer.mode === "plus-lighter" ||
      layer.mode === "pluslighter"
    ) {
      const transfer = createEl("feComponentTransfer", { in: prev, result: out });
      transfer.appendChild(
        createEl("feFuncR", { type: "linear", slope: "1", intercept: (a * layer.r).toFixed(4) }),
      );
      transfer.appendChild(
        createEl("feFuncG", { type: "linear", slope: "1", intercept: (a * layer.g).toFixed(4) }),
      );
      transfer.appendChild(
        createEl("feFuncB", { type: "linear", slope: "1", intercept: (a * layer.b).toFixed(4) }),
      );
      filter.appendChild(transfer);
    } else if (layer.mode === "lab") {
      appendLabColor(filter, prev, out, layer.r, layer.g, a);
    } else if (layer.mode === "linearlight") {
      const transfer = createEl("feComponentTransfer", { in: prev, result: out });
      for (const [channel, value] of [["R", layer.r], ["G", layer.g], ["B", layer.b]] as const) {
        // Clamp before mixing with the original channel, as in blendLinearLight.
        const shift = 2 * value - 1;
        const tableValues = Array.from({ length: 256 }, (_, i) => {
          const v = i / 255;
          return (v * (1 - a) + a * Math.min(1, Math.max(0, v + shift))).toFixed(6);
        }).join(" ");
        transfer.appendChild(createEl(`feFunc${channel}`, { type: "table", tableValues }));
      }
      filter.appendChild(transfer);
    } else if (SVG_FE_BLEND_MODES[layer.mode]) {
      const floodId = `f${i}`;
      const maskedId = `m${i}`;
      const blendId = `bl${i}`;
      filter.appendChild(
        createEl("feFlood", {
          "flood-color": layer.hex,
          "flood-opacity": "1",
          result: floodId,
        }),
      );
      filter.appendChild(
        createEl("feComposite", {
          in: floodId,
          in2: prev,
          operator: "in",
          result: maskedId,
        }),
      );
      filter.appendChild(
        createEl("feBlend", {
          in: maskedId,
          in2: prev,
          mode: SVG_FE_BLEND_MODES[layer.mode],
          result: blendId,
        }),
      );
      filter.appendChild(
        createEl("feComposite", {
          in: blendId,
          in2: prev,
          operator: "arithmetic",
          k1: "0",
          k2: a.toFixed(4),
          k3: (1 - a).toFixed(4),
          k4: "0",
          result: out,
        }),
      );
    } else {
      // SrcOver and unsupported extended modes fall back to alpha-preserving atop.
      const floodId = `f${i}`;
      filter.appendChild(
        createEl("feFlood", {
          "flood-color": layer.hex,
          "flood-opacity": a.toFixed(4),
          result: floodId,
        }),
      );
      filter.appendChild(
        createEl("feComposite", {
          in: floodId,
          in2: prev,
          operator: "atop",
          result: out,
        }),
      );
    }
    prev = out;
  }

  if (registeredFilters.size >= MAX_REGISTERED_FILTERS) {
    const oldest = registeredFilters.entries().next().value;
    if (oldest) {
      const [oldestId, oldestNode] = oldest;
      oldestNode.remove();
      registeredFilters.delete(oldestId);
    }
  }

  defs.appendChild(filter);
  registeredFilters.set(id, filter);
  return `url(#${id})`;
}
