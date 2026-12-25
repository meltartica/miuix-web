export const SymbolWeights = {
  Min: 150,
  Light: 250,
  Normal: 305,
  Regular: 330,
  Medium: 430,
  Demibold: 500,
  Max: 700,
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

const DEFAULT_ASCENT = 1040;
const DEFAULT_DESCENT = -290;
const DEFAULT_EM_HEIGHT = DEFAULT_ASCENT - DEFAULT_DESCENT; // 1330

const BASE91_ALPHABET =
  "!#%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwxyz{|}~";

const BASE91_DECODE_TABLE = new Int16Array(128).fill(-1);
for (let i = 0; i < BASE91_ALPHABET.length; i++) {
  BASE91_DECODE_TABLE[BASE91_ALPHABET.charCodeAt(i)] = i;
}

interface SymbolOutline {
  contourEnds: Int32Array;
  onCurveBits: Uint8Array;
  coords: Int16Array;
  pointCount: number;
}

const outlineCache = new WeakMap<VariableSymbol, SymbolOutline>();

function decodeBase91(encoded: string): Uint8Array {
  const out = new Uint8Array(((encoded.length * 14) >> 4) + 4);
  let outPos = 0;
  let v = -1;
  let b = 0;
  let n = 0;

  for (let i = 0; i < encoded.length; i++) {
    const code = encoded.charCodeAt(i);
    if (code >= 128) continue;
    const d = BASE91_DECODE_TABLE[code];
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
  const onCurveBits = bytes.subarray(pos, pos + onCurveLen);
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
  const minW = symbol.minWeight ?? SymbolWeights.Min;
  const defW = symbol.defaultWeight ?? SymbolWeights.Regular;
  const maxW = symbol.maxWeight ?? SymbolWeights.Max;
  const advW = symbol.advanceWidth ?? DEFAULT_EM_HEIGHT;
  const dMin = symbol.advanceWidthDeltaMin ?? 0;
  const dMax = symbol.advanceWidthDeltaMax ?? 0;

  const clamped = Math.max(minW, Math.min(maxW, weight));
  if (clamped < defW && defW > minW) {
    return advW + dMin * ((defW - clamped) / (defW - minW));
  }
  if (clamped > defW && maxW > defW) {
    return advW + dMax * ((clamped - defW) / (maxW - defW));
  }
  return advW;
}

function fmt(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/\.?0+$/, "");
}

export function symbolToSvgData(
  symbol: VariableSymbol,
  weight: number = symbol.defaultWeight ?? SymbolWeights.Regular,
): { d: string; width: number; height: number } {
  const outline = getOutline(symbol);
  const { contourEnds, onCurveBits, coords, pointCount } = outline;

  const ascent = symbol.ascent ?? DEFAULT_ASCENT;
  const descent = symbol.descent ?? DEFAULT_DESCENT;
  const emHeight = Math.max(1, ascent - descent);

  const minW = symbol.minWeight ?? SymbolWeights.Min;
  const defW = symbol.defaultWeight ?? SymbolWeights.Regular;
  const maxW = symbol.maxWeight ?? SymbolWeights.Max;
  const clamped = Math.max(minW, Math.min(maxW, weight));
  const advW = Math.max(1, advanceWidthAt(symbol, clamped));

  if (pointCount === 0 || contourEnds.length === 0) {
    return { d: "", width: advW, height: emHeight };
  }

  let deltaOffset = 2;
  let factor = 0;
  if (clamped < defW && defW > minW) {
    deltaOffset = 2;
    factor = (defW - clamped) / (defW - minW);
  } else if (clamped > defW && maxW > defW) {
    deltaOffset = 4;
    factor = (clamped - defW) / (maxW - defW);
  }

  const isOnCurve = (idx: number) => ((onCurveBits[idx >>> 3] >>> (idx & 7)) & 1) !== 0;
  const px = (i: number) => {
    const base = i * 6;
    return coords[base] + coords[base + deltaOffset] * factor;
  };
  const py = (i: number) => {
    const base = i * 6;
    return ascent - (coords[base + 1] + coords[base + deltaOffset + 1] * factor);
  };

  const parts: string[] = [];
  let contourStart = 0;
  for (let c = 0; c < contourEnds.length; c++) {
    const contourEnd = contourEnds[c];
    const len = contourEnd - contourStart + 1;
    if (len >= 2) {
      const startOn = isOnCurve(contourStart);
      const endOn = isOnCurve(contourEnd);
      let startX: number;
      let startY: number;
      let firstIdx: number;
      let lastIdx: number;

      if (startOn) {
        startX = px(contourStart);
        startY = py(contourStart);
        firstIdx = contourStart + 1;
        lastIdx = contourEnd;
      } else if (endOn) {
        startX = px(contourEnd);
        startY = py(contourEnd);
        firstIdx = contourStart;
        lastIdx = contourEnd - 1;
      } else {
        startX = (px(contourEnd) + px(contourStart)) * 0.5;
        startY = (py(contourEnd) + py(contourStart)) * 0.5;
        firstIdx = contourStart;
        lastIdx = contourEnd;
      }

      parts.push(`M${fmt(startX)} ${fmt(startY)}`);
      let hasPendingOff = false;
      let ctrlX = 0;
      let ctrlY = 0;

      for (let idx = firstIdx; idx <= lastIdx; idx++) {
        const cx = px(idx);
        const cy = py(idx);
        if (isOnCurve(idx)) {
          if (hasPendingOff) {
            parts.push(`Q${fmt(ctrlX)} ${fmt(ctrlY)} ${fmt(cx)} ${fmt(cy)}`);
            hasPendingOff = false;
          } else {
            parts.push(`L${fmt(cx)} ${fmt(cy)}`);
          }
        } else {
          if (hasPendingOff) {
            parts.push(
              `Q${fmt(ctrlX)} ${fmt(ctrlY)} ${fmt((ctrlX + cx) * 0.5)} ${fmt((ctrlY + cy) * 0.5)}`,
            );
          }
          ctrlX = cx;
          ctrlY = cy;
          hasPendingOff = true;
        }
      }

      if (hasPendingOff) {
        parts.push(`Q${fmt(ctrlX)} ${fmt(ctrlY)} ${fmt(startX)} ${fmt(startY)}`);
      }
      parts.push("Z");
    }
    contourStart = contourEnd + 1;
  }

  return { d: parts.join(""), width: advW, height: emHeight };
}
