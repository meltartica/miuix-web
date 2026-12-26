export type GlassBlendMode =
  | "src-over"
  | "plus-darker"
  | "plus-lighter"
  | "soft-light"
  | "hard-light"
  | "overlay"
  | "luminosity"
  | "color-dodge"
  | "color-burn";

export interface GlassColorLayerDef {
  hex: string;
  alpha: number;
  mode: GlassBlendMode;
}

const SVG_NS = "http://www.w3.org/2000/svg";
const SVG_HOST_ID = "miuix-glass-svg-filters";
const MAX_REGISTERED_FILTERS = 128;
const ALPHA_STEPS = 50;
const registeredFilters = new Map<string, SVGElement>();

/**
 * Returns true only in Chromium-family browsers, where `backdrop-filter: url(#id)` executes
 * SVG filter graphs (`feGaussianBlur` + `feBlend` + `feComposite` + `feComponentTransfer`)
 * reliably against the backdrop.
 */
export function supportsSvgBackdropFilter(): boolean {
  if (typeof document === "undefined" || typeof navigator === "undefined") return false;
  // Desktop browsers can override their UA string independently of client hints.
  const hints = (navigator as Navigator & {
    userAgentData?: { brands?: { brand: string }[] };
  }).userAgentData;
  if (hints?.brands?.some(({ brand }) => brand === "Chromium")) return true;
  const ua = navigator.userAgent;
  return /Chrome|Chromium|Edg(?!iOS)|Vivaldi|OPR/i.test(ua) && !/Firefox|CriOS|FxiOS|EdgiOS/i.test(ua);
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

function parseHexRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = Number.parseInt(full, 16);
  return [((num >> 16) & 0xff) / 255, ((num >> 8) & 0xff) / 255, (num & 0xff) / 255];
}

function createEl(tag: string, attrs: Record<string, string>): SVGElement {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, v);
  }
  return el;
}

/**
 * Registers (or reuses) an SVG `<filter>` executing upstream `GLASS_COLOR_BLEND_SHADER`
 * (`GlassShader.kt` lines 250–318) in sRGB space and returns `url(#id)`, or `null` if
 * SVG backdrop filters are unsupported or `alpha <= 0.001`.
 */
export function ensureGlassSvgFilter(
  key: string,
  blurPx: number,
  layers: readonly GlassColorLayerDef[],
  alpha: number,
  cacheSuffix?: string,
): string | null {
  if (!supportsSvgBackdropFilter()) return null;
  const clampedAlpha = Math.max(0, Math.min(1, alpha));
  if (clampedAlpha <= 0.001) return null;

  const alphaStep = Math.round(clampedAlpha * ALPHA_STEPS);
  if (alphaStep <= 0) return null;

  const alphaMul = alphaStep / ALPHA_STEPS;
  const effectiveBlur = Number((blurPx * alphaMul).toFixed(2));
  const id = `miuix-gf-${key}-${alphaStep}${cacheSuffix ? `-${cacheSuffix}` : ""}`;
  const existing = registeredFilters.get(id);
  if (existing) {
    // Refresh LRU order.
    registeredFilters.delete(id);
    registeredFilters.set(id, existing);
    return `url(#${id})`;
  }

  const defs = getDefsElement();
  if (!defs) return null;

  // Adaptive filter region so small controls do not clip 3σ blur tails.
  const pad = blurPx <= 12 ? 100 : 80;
  const filter = createEl("filter", {
    id,
    "color-interpolation-filters": "sRGB",
    x: `-${pad}%`,
    y: `-${pad}%`,
    width: `${100 + pad * 2}%`,
    height: `${100 + pad * 2}%`,
  });

  let prev = "g0";
  filter.appendChild(
    createEl("feGaussianBlur", {
      in: "SourceGraphic",
      stdDeviation: String(effectiveBlur),
      edgeMode: "duplicate",
      result: prev,
    }),
  );

  for (let i = 0; i < layers.length; i++) {
    const layer = layers[i];
    const a = layer.alpha * alphaMul;
    if (a <= 0.001) continue;

    const next = `g${i + 1}`;
    if (layer.mode === "plus-darker") {
      const [r, g, b] = parseHexRgb(layer.hex);
      const transfer = createEl("feComponentTransfer", { in: prev, result: next });
      transfer.appendChild(
        createEl("feFuncR", {
          type: "linear",
          slope: "1",
          intercept: (-a * (1 - r)).toFixed(4),
        }),
      );
      transfer.appendChild(
        createEl("feFuncG", {
          type: "linear",
          slope: "1",
          intercept: (-a * (1 - g)).toFixed(4),
        }),
      );
      transfer.appendChild(
        createEl("feFuncB", {
          type: "linear",
          slope: "1",
          intercept: (-a * (1 - b)).toFixed(4),
        }),
      );
      filter.appendChild(transfer);
    } else if (layer.mode === "plus-lighter") {
      const [r, g, b] = parseHexRgb(layer.hex);
      const transfer = createEl("feComponentTransfer", { in: prev, result: next });
      transfer.appendChild(
        createEl("feFuncR", {
          type: "linear",
          slope: "1",
          intercept: (a * r).toFixed(4),
        }),
      );
      transfer.appendChild(
        createEl("feFuncG", {
          type: "linear",
          slope: "1",
          intercept: (a * g).toFixed(4),
        }),
      );
      transfer.appendChild(
        createEl("feFuncB", {
          type: "linear",
          slope: "1",
          intercept: (a * b).toFixed(4),
        }),
      );
      filter.appendChild(transfer);
    } else if (layer.mode === "src-over") {
      const floodId = `f${i}`;
      filter.appendChild(
        createEl("feFlood", {
          "flood-color": layer.hex,
          "flood-opacity": a.toFixed(4),
          result: floodId,
        }),
      );
      // `atop` matches `mix(d, s, a)` while preserving `prev.a` on semi-transparent backdrops.
      filter.appendChild(
        createEl("feComposite", {
          in: floodId,
          in2: prev,
          operator: "atop",
          result: next,
        }),
      );
    } else {
      const floodId = `f${i}`;
      const maskedId = `m${i}`;
      const blendId = `b${i}`;
      filter.appendChild(
        createEl("feFlood", {
          "flood-color": layer.hex,
          "flood-opacity": "1",
          result: floodId,
        }),
      );
      // Mask flood by `prev.a` so semi-transparent backdrop alpha is preserved.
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
          mode: layer.mode,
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
          result: next,
        }),
      );
    }
    prev = next;
  }

  // Evict least-recently-used filter node before appending beyond the cap.
  if (registeredFilters.size >= MAX_REGISTERED_FILTERS) {
    const oldestEntry = registeredFilters.entries().next().value;
    if (oldestEntry) {
      const [oldestId, oldestNode] = oldestEntry;
      oldestNode.remove();
      registeredFilters.delete(oldestId);
    }
  }

  defs.appendChild(filter);
  registeredFilters.set(id, filter);
  return `url(#${id})`;
}
