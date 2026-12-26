export const SymbolWeights = {
  Min: 150,
  Light: 250,
  Normal: 305,
  Regular: 330,
  Medium: 430,
  Demibold: 500,
  Max: 700,
} as const;

export const SymbolCategories = {
  Core: "Core",
  Content: "Content",
  Layout: "Layout",
} as const;

export type SymbolCategory = "Core" | "Content" | "Layout";

export interface VariableSymbol {
  readonly name: string;
  readonly category: SymbolCategory;
  readonly encodedData: string;
  readonly advanceWidth?: number;
  readonly advanceWidthDeltaMin?: number;
  readonly advanceWidthDeltaMax?: number;
  readonly ascent?: number;
  readonly descent?: number;
  readonly defaultColor?: string;
  readonly minWeight?: number;
  readonly defaultWeight?: number;
  readonly maxWeight?: number;
}

export const DEFAULT_ASCENT = 1040;
export const DEFAULT_DESCENT = -290;
export const DEFAULT_EM_HEIGHT = DEFAULT_ASCENT - DEFAULT_DESCENT; // 1330

export function emHeight(symbol: VariableSymbol): number {
  const ascent = symbol.ascent ?? DEFAULT_ASCENT;
  const descent = symbol.descent ?? DEFAULT_DESCENT;
  return ascent - descent;
}

export function widthRatio(symbol: VariableSymbol): number {
  const em = emHeight(symbol);
  if (em <= 0) return 1;
  return advanceWidthAt(symbol, symbol.defaultWeight ?? SymbolWeights.Regular) / em;
}

const BASE91_ALPHABET =
  "!#%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwxyz{|}~";

// Lazily initialized to avoid top-level imperative loop side effects during tree-shaking.
let cachedDecodeTable: Int16Array | null = null;

function getBase91DecodeTable(): Int16Array {
  if (cachedDecodeTable) return cachedDecodeTable;
  const table = new Int16Array(128).fill(-1);
  for (let i = 0; i < BASE91_ALPHABET.length; i++) {
    table[BASE91_ALPHABET.charCodeAt(i)] = i;
  }
  cachedDecodeTable = table;
  return table;
}

interface SymbolOutline {
  contourEnds: Int32Array;
  onCurveBits: Uint8Array;
  coords: Int16Array;
  pointCount: number;
}

const outlineCache = new WeakMap<VariableSymbol, SymbolOutline>();

function decodeBase91(encoded: string): Uint8Array {
  const table = getBase91DecodeTable();
  const out = new Uint8Array(((encoded.length * 14) >> 4) + 4);
  let outPos = 0;
  let v = -1;
  let b = 0;
  let n = 0;

  for (let i = 0; i < encoded.length; i++) {
    const code = encoded.charCodeAt(i);
    if (code >= 128) continue;
    const d = table[code];
    if (d === -1) continue;
    if (v < 0) {
      v = d;
    } else {
      v += d * 91;
      b |= v << n;
      n += (v & 8191) > 88 ? 13 : 14;
      while (n > 7) {
        out[outPos++] = b & 0xff;
        b >>>= 8;
        n -= 8;
      }
      v = -1;
    }
  }
  if (v !== -1) {
    out[outPos++] = (b | (v << n)) & 0xff;
  }
  return out.subarray(0, outPos);
}

function decodeSymbolOutline(encoded: string): SymbolOutline {
  const bytes = decodeBase91(encoded);
  let pos = 0;

  function readUVarint(): number {
    let result = 0;
    let shift = 0;
    while (true) {
      const byte = bytes[pos++] & 0xff;
      result |= (byte & 0x7f) << shift;
      if ((byte & 0x80) === 0) break;
      shift += 7;
    }
    return result;
  }

  function readSVarint(): number {
    const u = readUVarint();
    return (u >>> 1) ^ -(u & 1);
  }

  const contourCount = readUVarint();
  const pointCount = readUVarint();
  const contourEnds = new Int32Array(contourCount);
  let running = -1;
  for (let i = 0; i < contourCount; i++) {
    running += readUVarint();
    contourEnds[i] = running;
  }

  const onCurveLen = (pointCount + 7) >>> 3;
  // Use slice() instead of subarray() so the full decoded buffer can be garbage-collected.
  const onCurveBits = bytes.slice(pos, pos + onCurveLen);
  pos += onCurveLen;

  const coords = new Int16Array(pointCount * 6);
  let curX = 0;
  let curY = 0;
  for (let i = 0; i < pointCount; i++) {
    curX += readSVarint();
    curY += readSVarint();
    const base = i * 6;
    coords[base] = curX;
    coords[base + 1] = curY;
  }
  for (let i = 0; i < pointCount; i++) {
    const base = i * 6;
    coords[base + 2] = readSVarint();
    coords[base + 3] = readSVarint();
  }
  for (let i = 0; i < pointCount; i++) {
    const base = i * 6;
    coords[base + 4] = readSVarint();
    coords[base + 5] = readSVarint();
  }

  return { contourEnds, onCurveBits, coords, pointCount };
}

function getOutline(symbol: VariableSymbol): SymbolOutline {
  let cached = outlineCache.get(symbol);
  if (!cached) {
    cached = decodeSymbolOutline(symbol.encodedData);
    outlineCache.set(symbol, cached);
  }
  return cached;
}

export function advanceWidthAt(symbol: VariableSymbol, weight: number): number {
  const advanceWidth = symbol.advanceWidth ?? DEFAULT_EM_HEIGHT;
  const minWeight = symbol.minWeight ?? SymbolWeights.Min;
  const defaultWeight = symbol.defaultWeight ?? SymbolWeights.Regular;
  const maxWeight = symbol.maxWeight ?? SymbolWeights.Max;
  const w = Math.max(minWeight, Math.min(maxWeight, weight));
  if (w === defaultWeight) return advanceWidth;
  if (w < defaultWeight) {
    const dMin = symbol.advanceWidthDeltaMin ?? 0;
    const t = defaultWeight > minWeight ? (defaultWeight - w) / (defaultWeight - minWeight) : 0;
    return advanceWidth + dMin * t;
  }
  const dMax = symbol.advanceWidthDeltaMax ?? 0;
  const t = maxWeight > defaultWeight ? (w - defaultWeight) / (maxWeight - defaultWeight) : 0;
  return advanceWidth + dMax * t;
}

function fmt(n: number): string {
  const r = Math.round(n * 100) / 100;
  return Number.isInteger(r) ? String(r) : r.toFixed(2).replace(/\.?0+$/, "");
}

export function symbolToSvgData(
  symbol: VariableSymbol,
  weight: number = symbol.defaultWeight ?? SymbolWeights.Regular,
): { d: string; width: number; height: number } {
  const outline = getOutline(symbol);
  const { contourEnds, onCurveBits, coords } = outline;
  const ascent = symbol.ascent ?? DEFAULT_ASCENT;
  const descent = symbol.descent ?? DEFAULT_DESCENT;
  const em = ascent - descent;
  const advW = advanceWidthAt(symbol, weight);

  const minWeight = symbol.minWeight ?? SymbolWeights.Min;
  const defaultWeight = symbol.defaultWeight ?? SymbolWeights.Regular;
  const maxWeight = symbol.maxWeight ?? SymbolWeights.Max;
  const w = Math.max(minWeight, Math.min(maxWeight, weight));

  let t = 0;
  let deltaOffset = 0;
  if (w < defaultWeight && defaultWeight > minWeight) {
    t = (defaultWeight - w) / (defaultWeight - minWeight);
    deltaOffset = 2;
  } else if (w > defaultWeight && maxWeight > defaultWeight) {
    t = (w - defaultWeight) / (maxWeight - defaultWeight);
    deltaOffset = 4;
  }

  const getX = (i: number) => {
    const base = i * 6;
    return coords[base] + (deltaOffset ? coords[base + deltaOffset] * t : 0);
  };
  const getY = (i: number) => {
    const base = i * 6;
    const raw = coords[base + 1] + (deltaOffset ? coords[base + deltaOffset + 1] * t : 0);
    return ascent - raw;
  };
  const isOnCurve = (i: number) => (onCurveBits[i >>> 3] & (1 << (i & 7))) !== 0;

  const parts: string[] = [];
  let start = 0;
  for (let c = 0; c < contourEnds.length; c++) {
    const end = contourEnds[c];
    const count = end - start + 1;
    if (count < 2) {
      start = end + 1;
      continue;
    }

    const firstOn = isOnCurve(start);
    const lastOn = isOnCurve(end);
    let startX: number;
    let startY: number;
    let idx: number;

    if (firstOn) {
      startX = getX(start);
      startY = getY(start);
      idx = start + 1;
    } else if (lastOn) {
      startX = getX(end);
      startY = getY(end);
      idx = start;
    } else {
      startX = (getX(end) + getX(start)) * 0.5;
      startY = (getY(end) + getY(start)) * 0.5;
      idx = start;
    }

    parts.push(`M${fmt(startX)} ${fmt(startY)}`);

    let prevOff = false;
    let offX = 0;
    let offY = 0;
    const limit = !firstOn && lastOn ? end : end + 1;

    while (idx < limit) {
      const px = getX(idx);
      const py = getY(idx);
      if (isOnCurve(idx)) {
        if (prevOff) {
          parts.push(`Q${fmt(offX)} ${fmt(offY)} ${fmt(px)} ${fmt(py)}`);
          prevOff = false;
        } else {
          parts.push(`L${fmt(px)} ${fmt(py)}`);
        }
      } else {
        if (prevOff) {
          const midX = (offX + px) * 0.5;
          const midY = (offY + py) * 0.5;
          parts.push(`Q${fmt(offX)} ${fmt(offY)} ${fmt(midX)} ${fmt(midY)}`);
        }
        offX = px;
        offY = py;
        prevOff = true;
      }
      idx++;
    }

    if (prevOff) {
      parts.push(`Q${fmt(offX)} ${fmt(offY)} ${fmt(startX)} ${fmt(startY)}`);
    }
    parts.push("Z");
    start = end + 1;
  }

  return {
    d: parts.join(""),
    width: advW,
    height: em,
  };
}
