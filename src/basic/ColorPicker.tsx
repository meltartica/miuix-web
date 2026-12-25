import { useMemo, type CSSProperties } from "react";
import { type SliderHapticEffect } from "./Slider";
import { cn } from "../utils/cn";

export type ColorSpace = "HSV" | "OKHSV" | "OKLAB" | "OKLCH";

export const ColorSpace = {
  HSV: "HSV" as const,
  OKHSV: "OKHSV" as const,
  OKLAB: "OKLAB" as const,
  OKLCH: "OKLCH" as const,
};

function hsvToHex(h: number, s: number, v: number): string {
  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;
  let r = 0;
  let g = 0;
  let b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  const toHex = (n: number) =>
    Math.round((n + m) * 255)
      .toString(16)
      .padStart(2, "0")
      .toUpperCase();
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function hexToHsv(hex: string): { h: number; s: number; v: number } {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2) || "00", 16) / 255;
  const g = parseInt(clean.slice(2, 4) || "00", 16) / 255;
  const b = parseInt(clean.slice(4, 6) || "00", 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  const s = max === 0 ? 0 : d / max;
  return { h, s, v: max };
}

export interface ColorPaletteProps {
  color: string;
  onColorChanged: (color: string) => void;
  rows?: number;
  hueColumns?: number;
  includeGrayColumn?: boolean;
  showPreview?: boolean;
  cornerRadius?: number;
  swatches?: string[];
  className?: string;
  style?: CSSProperties;
}

export function ColorPalette({
  color,
  onColorChanged,
  rows = 7,
  hueColumns = 12,
  includeGrayColumn = true,
  showPreview = true,
  cornerRadius = 16,
  swatches,
  className,
  style,
}: ColorPaletteProps) {
  const gridSwatches = useMemo(() => {
    if (swatches) return swatches;
    const out: string[] = [];
    for (let r = 0; r < rows; r++) {
      const t = rows === 1 ? 0.5 : r / (rows - 1);
      const s = t < 0.5 ? 0.25 + t * 1.5 : 1;
      const v = t < 0.5 ? 1 : 1 - (t - 0.5) * 1.4;
      for (let c = 0; c < hueColumns; c++) {
        out.push(hsvToHex((c * 360) / hueColumns, Math.min(1, s), Math.max(0.2, v)));
      }
      if (includeGrayColumn) {
        const gray = Math.round((1 - t) * 255)
          .toString(16)
          .padStart(2, "0")
          .toUpperCase();
        out.push(`#${gray}${gray}${gray}`);
      }
    }
    return out;
  }, [swatches, rows, hueColumns, includeGrayColumn]);

  const columns = swatches ? undefined : hueColumns + (includeGrayColumn ? 1 : 0);

  return (
    <div className={cn("flex flex-col gap-3", className)} style={style}>
      {showPreview && (
        <div
          className="h-8 w-full border border-[var(--miuix-divider-line)]"
          style={{ backgroundColor: color, borderRadius: cornerRadius / 2 }}
        />
      )}
      <div
        className={cn(
          swatches ? "flex flex-wrap gap-2" : "grid overflow-hidden",
        )}
        style={{
          ...(columns ? { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` } : undefined),
          borderRadius: cornerRadius,
        }}
      >
        {gridSwatches.map((swatch, idx) => {
          const selected = swatch.toLowerCase() === color.toLowerCase();
          return (
            <button
              key={`${swatch}-${idx}`}
              type="button"
              aria-label={`Select color ${swatch}`}
              onClick={() => onColorChanged(swatch)}
              style={{ backgroundColor: swatch }}
              className={cn(
                "relative flex items-center justify-center cursor-pointer",
                swatches ? "h-9 w-9 rounded-full" : "h-6 w-full",
              )}
            >
              {selected && (
                <span className="h-3.5 w-3.5 rounded-full border-2 border-white shadow-sm" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function HsvHueSlider({
  currentHue,
  onHueChanged,
  className,
}: {
  currentHue: number;
  onHueChanged: (hueFraction: number) => void;
  hapticEffect?: SliderHapticEffect;
  className?: string;
}) {
  return (
    <input
      type="range"
      min={0}
      max={1}
      step={0.002}
      value={currentHue / 360}
      onChange={(e) => onHueChanged(Number(e.target.value))}
      aria-label="Hue"
      className={cn("h-6 w-full cursor-pointer appearance-none rounded-full", className)}
      style={{
        background:
          "linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)",
      }}
    />
  );
}

export function HsvSaturationSlider({
  currentHue,
  currentSaturation,
  onSaturationChanged,
  className,
}: {
  currentHue: number;
  currentSaturation: number;
  onSaturationChanged: (saturation: number) => void;
  hapticEffect?: SliderHapticEffect;
  className?: string;
}) {
  const full = hsvToHex(currentHue, 1, 1);
  return (
    <input
      type="range"
      min={0}
      max={1}
      step={0.01}
      value={currentSaturation}
      onChange={(e) => onSaturationChanged(Number(e.target.value))}
      aria-label="Saturation"
      className={cn("h-6 w-full cursor-pointer appearance-none rounded-full", className)}
      style={{ background: `linear-gradient(to right, #ffffff, ${full})` }}
    />
  );
}

export function HsvValueSlider({
  currentHue,
  currentSaturation,
  currentValue,
  onValueChanged,
  className,
}: {
  currentHue: number;
  currentSaturation: number;
  currentValue: number;
  onValueChanged: (value: number) => void;
  hapticEffect?: SliderHapticEffect;
  className?: string;
}) {
  const full = hsvToHex(currentHue, currentSaturation, 1);
  return (
    <input
      type="range"
      min={0}
      max={1}
      step={0.01}
      value={currentValue}
      onChange={(e) => onValueChanged(Number(e.target.value))}
      aria-label="Value"
      className={cn("h-6 w-full cursor-pointer appearance-none rounded-full", className)}
      style={{ background: `linear-gradient(to right, #000000, ${full})` }}
    />
  );
}

export function HsvAlphaSlider({
  currentHue,
  currentSaturation,
  currentValue,
  currentAlpha,
  onAlphaChanged,
  className,
}: {
  currentHue: number;
  currentSaturation: number;
  currentValue: number;
  currentAlpha: number;
  onAlphaChanged: (alpha: number) => void;
  hapticEffect?: SliderHapticEffect;
  className?: string;
}) {
  const full = hsvToHex(currentHue, currentSaturation, currentValue);
  return (
    <input
      type="range"
      min={0}
      max={1}
      step={0.01}
      value={currentAlpha}
      onChange={(e) => onAlphaChanged(Number(e.target.value))}
      aria-label="Alpha"
      className={cn("h-6 w-full cursor-pointer appearance-none rounded-full", className)}
      style={{ background: `linear-gradient(to right, transparent, ${full})` }}
    />
  );
}

export interface ColorPickerProps {
  color: string;
  onColorChanged: (color: string) => void;
  showPreview?: boolean;
  hapticEffect?: SliderHapticEffect;
  colorSpace?: ColorSpace;
  label?: string;
  className?: string;
  style?: CSSProperties;
}

export function ColorPicker({
  color,
  onColorChanged,
  showPreview = true,
  hapticEffect,
  colorSpace = "HSV",
  label = "Custom color",
  className,
  style,
}: ColorPickerProps) {
  const { h, s, v } = hexToHsv(color);

  return (
    <div className={cn("flex flex-col gap-3", className)} data-colorspace={colorSpace} style={style}>
      {showPreview && (
        <div
          className="h-8 w-full rounded-[12px] border border-[var(--miuix-divider-line)]"
          style={{ backgroundColor: color }}
        />
      )}
      <HsvHueSlider
        currentHue={h}
        hapticEffect={hapticEffect}
        onHueChanged={(frac) => onColorChanged(hsvToHex(frac * 360, s, v))}
      />
      <HsvSaturationSlider
        currentHue={h}
        currentSaturation={s}
        hapticEffect={hapticEffect}
        onSaturationChanged={(nextS) => onColorChanged(hsvToHex(h, nextS, v))}
      />
      <HsvValueSlider
        currentHue={h}
        currentSaturation={s}
        currentValue={v}
        hapticEffect={hapticEffect}
        onValueChanged={(nextV) => onColorChanged(hsvToHex(h, s, nextV))}
      />
      <label className="flex items-center justify-between gap-3 rounded-[14px] bg-[var(--miuix-surface-container-high)] px-3.5 py-2.5 cursor-pointer">
        <span className="text-[14px] font-medium text-[var(--miuix-on-surface)]">{label}</span>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[13px] text-[var(--miuix-on-surface-variant-summary)]">
            {color.toUpperCase()}
          </span>
          <input
            type="color"
            value={color.slice(0, 7)}
            onChange={(e) => onColorChanged(e.target.value)}
            className="h-7 w-7 cursor-pointer rounded-full border-0 bg-transparent p-0"
          />
        </div>
      </label>
    </div>
  );
}
