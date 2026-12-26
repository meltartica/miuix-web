import { useMemo, useState, type CSSProperties } from "react";
import { SliderDefaults, type SliderHapticEffect } from "./Slider";
import { useFolmeSpring } from "../anim/folmeSpring";
import {
  parseCssAlpha,
  parseCssColorToRgb01 as rgb,
  rgb01ToCss,
  Transforms,
} from "../color/core/Transforms";
import { Hsv } from "../color/space/Hsv";
import { useSquircleClip } from "../squircle/useSquircle";
import { cn } from "../utils/cn";

export const ColorSpace = { HSV: "HSV", OKHSV: "OKHSV", OKLAB: "OKLAB", OKLCH: "OKLCH" } as const;
export type ColorSpace = keyof typeof ColorSpace;

export function drawCheckerboard(cell = 3, light = "#ccc", dark = "#aaa"): string {
  return `conic-gradient(${light} 25%, ${dark} 0 50%, ${light} 0 75%, ${dark} 0) 0 0 / ${2 * cell}px ${2 * cell}px`;
}

function Preview({ color }: { color: string }) {
  return (
    <div className="rounded-full" style={{ background: drawCheckerboard() }}>
      <div className="rounded-full" style={{ height: 26, backgroundColor: color }} />
    </div>
  );
}

interface SliderOptions {
  hapticEffect?: SliderHapticEffect;
  className?: string;
  style?: CSSProperties;
}

function ColorSlider({
  label,
  value,
  colors,
  onChange,
  className,
  style,
  hapticEffect = SliderDefaults.DefaultHapticEffect,
}: SliderOptions & {
  label: string;
  value: number;
  colors: string[];
  onChange: (value: number) => void;
}) {
  const [dragging, setDragging] = useState(false);
  const progress = useFolmeSpring(
    value,
    dragging
      ? { damping: 0.9, stiffness: 1755, precision: 0.0001 }
      : { damping: 0.96, stiffness: 322, precision: 0.0001 },
  );
  const gradient = `linear-gradient(to right, ${colors[0]} 13px, ${colors.slice(1).join(", ")} calc(100% - 13px))`;
  return (
    <div
      className={cn("relative w-full rounded-full rtl:-scale-x-100 focus-within:outline", className)}
      style={{
        height: 26,
        background: gradient + (label === "Alpha" ? ", " + drawCheckerboard() : ""),
        boxShadow: "inset 0 0 0 0.5px rgb(0 0 0 / 12%)",
        ...style,
      }}
    >
      <input
        type="range"
        dir="ltr"
        min={0}
        max={1}
        step={0.001}
        value={value}
        aria-label={label}
        className="miuix-color-range absolute inset-0 m-0 h-full w-full cursor-pointer appearance-none opacity-0"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
        }}
        onLostPointerCapture={() => setDragging(false)}
        onChange={(e) => {
          const next = e.target.valueAsNumber;
          if (
            hapticEffect !== "none" &&
            (next === 0 ||
              next === 1 ||
              (hapticEffect === "step" && Math.round(next * 100) !== Math.round(value * 100)))
          )
            navigator.vibrate?.(5);
          onChange(next);
        }}
      />
      <span
        className="pointer-events-none absolute rounded-full"
        style={{
          top: 3,
          left: `calc(3px + (100% - 26px) * ${progress})`,
          width: 20,
          height: 20,
          border: "6px solid white",
          boxShadow: "0 0 2px #0004, inset 0 0 2px #0004",
        }}
      />
    </div>
  );
}

const hsvHue = Transforms.generateHsvHueColors();
const okHue = Transforms.generateOkHsvHueColors();

function hsv(h: number, s: number, v: number, alpha = 1) {
  return new Hsv(h, s * 100, v * 100).toColor(alpha);
}

function alphaStops(color: string) {
  return [rgb01ToCss(...rgb(color), 0), color];
}

function labStops(l: number, a: number, b: number, channel: number) {
  const steps = channel === 0 ? 7 : 8;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const lab: [number, number, number] = [l, a, b];
    lab[channel] = channel === 0 ? i / steps : (0.6 * i) / steps - 0.3;
    return Transforms.okLabToColor(lab);
  });
}

export function HsvHueSlider({
  currentHue: h,
  onHueChanged,
  ...options
}: SliderOptions & {
  currentHue: number;
  onHueChanged: (value: number) => void;
}) {
  return (
    <ColorSlider {...options} label="Hue" value={h / 360} colors={hsvHue} onChange={onHueChanged} />
  );
}

export function HsvSaturationSlider({
  currentHue: h,
  currentSaturation: s,
  onSaturationChanged,
  ...options
}: SliderOptions & {
  currentHue: number;
  currentSaturation: number;
  onSaturationChanged: (value: number) => void;
}) {
  return (
    <ColorSlider
      {...options}
      label="Saturation"
      value={s}
      colors={[hsv(h, 0, 1), hsv(h, 1, 1)]}
      onChange={onSaturationChanged}
    />
  );
}

export function HsvValueSlider({
  currentHue: h,
  currentSaturation: s,
  currentValue: v,
  onValueChanged,
  ...options
}: SliderOptions & {
  currentHue: number;
  currentSaturation: number;
  currentValue: number;
  onValueChanged: (value: number) => void;
}) {
  return (
    <ColorSlider
      {...options}
      label="Value"
      value={v}
      colors={[hsv(h, s, 0), hsv(h, s, 1)]}
      onChange={onValueChanged}
    />
  );
}

export function HsvAlphaSlider({
  currentHue: h,
  currentSaturation: s,
  currentValue: v,
  currentAlpha: alpha,
  onAlphaChanged,
  ...options
}: SliderOptions & {
  currentHue: number;
  currentSaturation: number;
  currentValue: number;
  currentAlpha: number;
  onAlphaChanged: (value: number) => void;
}) {
  return (
    <ColorSlider
      {...options}
      label="Alpha"
      value={alpha}
      colors={alphaStops(hsv(h, s, v))}
      onChange={onAlphaChanged}
    />
  );
}

export function OkHsvHueSlider({
  currentH: h,
  onHueChanged,
  ...options
}: SliderOptions & {
  currentH: number;
  onHueChanged: (value: number) => void;
}) {
  return <ColorSlider {...options} label="Hue" value={h} colors={okHue} onChange={onHueChanged} />;
}

export function OkHsvSaturationSlider({
  currentH: h,
  currentS: s,
  onSaturationChanged,
  ...options
}: SliderOptions & {
  currentH: number;
  currentS: number;
  onSaturationChanged: (value: number) => void;
}) {
  return (
    <ColorSlider
      {...options}
      label="Saturation"
      value={s}
      colors={[Transforms.okhsvToColor(h, 0, 1), Transforms.okhsvToColor(h, 1, 1)]}
      onChange={onSaturationChanged}
    />
  );
}

export function OkHsvValueSlider({
  currentH: h,
  currentS: s,
  currentV: v,
  onValueChanged,
  ...options
}: SliderOptions & {
  currentH: number;
  currentS: number;
  currentV: number;
  onValueChanged: (value: number) => void;
}) {
  return (
    <ColorSlider
      {...options}
      label="Value"
      value={v}
      colors={[Transforms.okhsvToColor(h, s, 0), Transforms.okhsvToColor(h, s, 1)]}
      onChange={onValueChanged}
    />
  );
}

export function OkHsvAlphaSlider({
  currentH: h,
  currentS: s,
  currentV: v,
  currentAlpha: alpha,
  onAlphaChanged,
  ...options
}: SliderOptions & {
  currentH: number;
  currentS: number;
  currentV: number;
  currentAlpha: number;
  onAlphaChanged: (value: number) => void;
}) {
  return (
    <ColorSlider
      {...options}
      label="Alpha"
      value={alpha}
      colors={alphaStops(Transforms.okhsvToColor(h, s, v))}
      onChange={onAlphaChanged}
    />
  );
}

export function OkLabLightnessSlider({
  currentL: l,
  currentA: a,
  currentB: b,
  onLightnessChanged,
  ...options
}: SliderOptions & {
  currentL: number;
  currentA: number;
  currentB: number;
  onLightnessChanged: (value: number) => void;
}) {
  return (
    <ColorSlider
      {...options}
      label="Lightness"
      value={l}
      colors={labStops(l, a, b, 0)}
      onChange={onLightnessChanged}
    />
  );
}

export function OkLabAChannelSlider({
  currentL: l,
  currentA: a,
  currentB: b,
  onAChanged,
  ...options
}: SliderOptions & {
  currentL: number;
  currentA: number;
  currentB: number;
  onAChanged: (value: number) => void;
}) {
  return (
    <ColorSlider
      {...options}
      label="A"
      value={(a + 0.3) / 0.6}
      colors={labStops(l, a, b, 1)}
      onChange={(value) => onAChanged(value * 0.6 - 0.3)}
    />
  );
}

export function OkLabBChannelSlider({
  currentL: l,
  currentA: a,
  currentB: b,
  onBChanged,
  ...options
}: SliderOptions & {
  currentL: number;
  currentA: number;
  currentB: number;
  onBChanged: (value: number) => void;
}) {
  return (
    <ColorSlider
      {...options}
      label="B"
      value={(b + 0.3) / 0.6}
      colors={labStops(l, a, b, 2)}
      onChange={(value) => onBChanged(value * 0.6 - 0.3)}
    />
  );
}

export function OkLabAlphaSlider({
  currentL: l,
  currentA: a,
  currentB: b,
  currentAlpha: alpha,
  onAlphaChanged,
  ...options
}: SliderOptions & {
  currentL: number;
  currentA: number;
  currentB: number;
  currentAlpha: number;
  onAlphaChanged: (value: number) => void;
}) {
  return (
    <ColorSlider
      {...options}
      label="Alpha"
      value={alpha}
      colors={alphaStops(Transforms.okLabToColor([l, a, b]))}
      onChange={onAlphaChanged}
    />
  );
}

export function OkLchLightnessSlider({
  currentL: l,
  currentC: c,
  currentH: h,
  onLightnessChanged,
  ...options
}: SliderOptions & {
  currentL: number;
  currentC: number;
  currentH: number;
  onLightnessChanged: (value: number) => void;
}) {
  return (
    <ColorSlider
      {...options}
      label="Lightness"
      value={l}
      colors={[
        Transforms.oklchToColor(0, c * 0.4, h * 360),
        Transforms.oklchToColor(1, c * 0.4, h * 360),
      ]}
      onChange={onLightnessChanged}
    />
  );
}

export function OkLchChromaSlider({
  currentL: l,
  currentC: c,
  currentH: h,
  onChromaChanged,
  ...options
}: SliderOptions & {
  currentL: number;
  currentC: number;
  currentH: number;
  onChromaChanged: (value: number) => void;
}) {
  return (
    <ColorSlider
      {...options}
      label="Chroma"
      value={c}
      colors={[Transforms.oklchToColor(l, 0, h * 360), Transforms.oklchToColor(l, 0.4, h * 360)]}
      onChange={onChromaChanged}
    />
  );
}

export function OkLchHueSlider({
  currentL: l,
  currentC: c,
  currentH: h,
  onHueChanged,
  ...options
}: SliderOptions & {
  currentL: number;
  currentC: number;
  currentH: number;
  onHueChanged: (value: number) => void;
}) {
  return (
    <ColorSlider
      {...options}
      label="Hue"
      value={h}
      colors={Transforms.generateOkLchHueColors(l, c)}
      onChange={onHueChanged}
    />
  );
}

export function OkLchAlphaSlider({
  currentL: l,
  currentC: c,
  currentH: h,
  currentAlpha: alpha,
  onAlphaChanged,
  ...options
}: SliderOptions & {
  currentL: number;
  currentC: number;
  currentH: number;
  currentAlpha: number;
  onAlphaChanged: (value: number) => void;
}) {
  return (
    <ColorSlider
      {...options}
      label="Alpha"
      value={alpha}
      colors={alphaStops(Transforms.oklchToColor(l, c * 0.4, h * 360))}
      onChange={onAlphaChanged}
    />
  );
}

export interface ColorPickerProps extends SliderOptions {
  color: string;
  onColorChanged: (color: string) => void;
  showPreview?: boolean;
  colorSpace?: ColorSpace;
  label?: string;
}

function decode(space: ColorSpace, color: string) {
  switch (space) {
    case "HSV":
      return Transforms.colorToHsv(color);
    case "OKHSV":
      return Transforms.colorToOkhsv(color);
    case "OKLAB":
      return Transforms.colorToOkLab(color);
    case "OKLCH": {
      const [l, c, h] = Transforms.colorToOklch(color);
      return [l, c / 0.4, h / 360];
    }
  }
}

function encode(space: ColorSpace, [x, y, z, alpha]: number[]) {
  switch (space) {
    case "HSV":
      return hsv(x, y, z, alpha);
    case "OKHSV":
      return Transforms.okhsvToColor(x, y, z, alpha);
    case "OKLAB":
      return Transforms.okLabToColor([x, y, z], alpha);
    case "OKLCH":
      return Transforms.oklchToColor(x, y * 0.4, z * 360, alpha);
  }
}

function useChannels(space: ColorSpace, color: string, onChange: (color: string) => void) {
  // Preserve hue on greys and unclipped channels when the parent echoes our RGB result.
  const key = rgb01ToCss(...rgb(color), parseCssAlpha(color));
  const [draft, setDraft] = useState(() => ({
    key,
    values: [...decode(space, key), parseCssAlpha(key)],
  }));
  const values = draft.key === key ? draft.values : [...decode(space, key), parseCssAlpha(key)];
  if (draft.key !== key) setDraft({ key, values });
  function change(index: number, value: number) {
    const next = [...values];
    next[index] = value;
    const result = encode(space, next);
    setDraft({ key: result, values: next });
    if (result !== key) onChange(result);
  }
  return { values, change };
}

export function HsvColorPicker({
  color,
  onColorChanged,
  showPreview = true,
  hapticEffect,
  label,
  className,
  style,
}: ColorPickerProps) {
  const { values, change } = useChannels("HSV", color, onColorChanged);
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("flex flex-col gap-3", className)}
      style={style}
      data-colorspace="HSV"
    >
      {showPreview && <Preview color={color} />}
      <HsvHueSlider
        currentHue={values[0]}
        hapticEffect={hapticEffect}
        onHueChanged={(value) => change(0, value * 360)}
      />
      <HsvSaturationSlider
        currentHue={values[0]}
        currentSaturation={values[1]}
        hapticEffect={hapticEffect}
        onSaturationChanged={(value) => change(1, value)}
      />
      <HsvValueSlider
        currentHue={values[0]}
        currentSaturation={values[1]}
        currentValue={values[2]}
        hapticEffect={hapticEffect}
        onValueChanged={(value) => change(2, value)}
      />
      <HsvAlphaSlider
        currentHue={values[0]}
        currentSaturation={values[1]}
        currentValue={values[2]}
        currentAlpha={values[3]}
        hapticEffect={hapticEffect}
        onAlphaChanged={(value) => change(3, value)}
      />
    </div>
  );
}

export function OkHsvColorPicker({
  color,
  onColorChanged,
  showPreview = true,
  hapticEffect,
  label,
  className,
  style,
}: ColorPickerProps) {
  const { values, change } = useChannels("OKHSV", color, onColorChanged);
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("flex flex-col gap-3", className)}
      style={style}
      data-colorspace="OKHSV"
    >
      {showPreview && <Preview color={color} />}
      <OkHsvHueSlider
        currentH={values[0]}
        hapticEffect={hapticEffect}
        onHueChanged={(value) => change(0, value)}
      />
      <OkHsvSaturationSlider
        currentH={values[0]}
        currentS={values[1]}
        hapticEffect={hapticEffect}
        onSaturationChanged={(value) => change(1, value)}
      />
      <OkHsvValueSlider
        currentH={values[0]}
        currentS={values[1]}
        currentV={values[2]}
        hapticEffect={hapticEffect}
        onValueChanged={(value) => change(2, value)}
      />
      <OkHsvAlphaSlider
        currentH={values[0]}
        currentS={values[1]}
        currentV={values[2]}
        currentAlpha={values[3]}
        hapticEffect={hapticEffect}
        onAlphaChanged={(value) => change(3, value)}
      />
    </div>
  );
}

export function OkLabColorPicker({
  color,
  onColorChanged,
  showPreview = true,
  hapticEffect,
  label,
  className,
  style,
}: ColorPickerProps) {
  const { values, change } = useChannels("OKLAB", color, onColorChanged);
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("flex flex-col gap-3", className)}
      style={style}
      data-colorspace="OKLAB"
    >
      {showPreview && <Preview color={color} />}
      <OkLabLightnessSlider
        currentL={values[0]}
        currentA={values[1]}
        currentB={values[2]}
        hapticEffect={hapticEffect}
        onLightnessChanged={(value) => change(0, value)}
      />
      <OkLabAChannelSlider
        currentL={values[0]}
        currentA={values[1]}
        currentB={values[2]}
        hapticEffect={hapticEffect}
        onAChanged={(value) => change(1, value)}
      />
      <OkLabBChannelSlider
        currentL={values[0]}
        currentA={values[1]}
        currentB={values[2]}
        hapticEffect={hapticEffect}
        onBChanged={(value) => change(2, value)}
      />
      <OkLabAlphaSlider
        currentL={values[0]}
        currentA={values[1]}
        currentB={values[2]}
        currentAlpha={values[3]}
        hapticEffect={hapticEffect}
        onAlphaChanged={(value) => change(3, value)}
      />
    </div>
  );
}

export function OkLchColorPicker({
  color,
  onColorChanged,
  showPreview = true,
  hapticEffect,
  label,
  className,
  style,
}: ColorPickerProps) {
  const { values, change } = useChannels("OKLCH", color, onColorChanged);
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("flex flex-col gap-3", className)}
      style={style}
      data-colorspace="OKLCH"
    >
      {showPreview && <Preview color={color} />}
      <OkLchHueSlider
        currentL={values[0]}
        currentC={values[1]}
        currentH={values[2]}
        hapticEffect={hapticEffect}
        onHueChanged={(value) => change(2, value)}
      />
      <OkLchLightnessSlider
        currentL={values[0]}
        currentC={values[1]}
        currentH={values[2]}
        hapticEffect={hapticEffect}
        onLightnessChanged={(value) => change(0, value)}
      />
      <OkLchChromaSlider
        currentL={values[0]}
        currentC={values[1]}
        currentH={values[2]}
        hapticEffect={hapticEffect}
        onChromaChanged={(value) => change(1, value)}
      />
      <OkLchAlphaSlider
        currentL={values[0]}
        currentC={values[1]}
        currentH={values[2]}
        currentAlpha={values[3]}
        hapticEffect={hapticEffect}
        onAlphaChanged={(value) => change(3, value)}
      />
    </div>
  );
}

const pickers = {
  HSV: HsvColorPicker,
  OKHSV: OkHsvColorPicker,
  OKLAB: OkLabColorPicker,
  OKLCH: OkLchColorPicker,
};

export function ColorPicker({ colorSpace = "HSV", ...props }: ColorPickerProps) {
  const Picker = pickers[colorSpace];
  return <Picker {...props} />;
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
  rows = Math.max(1, Math.round(rows));
  hueColumns = Math.max(1, Math.round(hueColumns));
  const clip = useSquircleClip<HTMLDivElement>({ cornerRadius });
  const columns = hueColumns + Number(includeGrayColumn);
  const colors = useMemo(() => {
    if (swatches) return swatches;
    const middle = Math.floor(rows / 2);
    const base = Array.from({ length: hueColumns }, (_, i) =>
      rgb(hsv((i * 360) / hueColumns, 1, rows === 1 ? 1 : 11 / 15)),
    );
    return Array.from({ length: rows }, (_, row) => {
      const white = row < middle;
      const fraction =
        row === middle
          ? 0
          : white
            ? (0.75 * (middle - row)) / middle
            : (0.6 * (row - middle)) / (rows - 1 - middle);
      const blend = (v: number) => v + (Number(white) - v) * fraction;
      const result = base.map(([r, g, b]) => rgb01ToCss(blend(r), blend(g), blend(b)));
      if (includeGrayColumn) result.push(hsv(0, 0, rows === 1 ? 1 : 1 - row / (rows - 1)));
      return result;
    }).flat();
  }, [rows, hueColumns, includeGrayColumn, swatches]);

  const alpha = parseCssAlpha(color);
  const target = rgb(color);
  const gray = Transforms.colorToHsv(color)[1] < 0.05;
  let nearest = 0;
  let distance = Infinity;
  colors.forEach((candidate, i) => {
    if (!swatches && includeGrayColumn && gray !== (i % columns === hueColumns)) return;
    const d = rgb(candidate).reduce((sum, v, k) => sum + (target[k] - v) ** 2, 0);
    if (d < distance) {
      nearest = i;
      distance = d;
    }
  });

  function select(index: number, opacity = alpha) {
    const result = rgb01ToCss(...rgb(colors[index]), opacity);
    if (result !== rgb01ToCss(...target, alpha)) onColorChanged(result);
  }

  function point(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const cell = (x: number, count: number) => Math.max(0, Math.min(count - 1, Math.floor(x * count)));
    const col = cell((e.clientX - rect.left) / rect.width, columns);
    const row = cell((e.clientY - rect.top) / rect.height, rows);
    select(
      row * columns + (getComputedStyle(e.currentTarget).direction === "rtl" ? columns - 1 - col : col),
    );
  }
  return (
    <div className={cn("flex flex-col gap-3", className)} style={style}>
      {showPreview && <Preview color={color} />}
      <div
        ref={clip.ref}
        className={swatches ? "flex flex-wrap gap-2" : "grid touch-none w-full"}
        style={
          swatches
            ? undefined
            : {
                ...clip.style,
                aspectRatio: `${columns} / ${rows}`,
                maxHeight: 180,
                gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
                gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
              }
        }
        onPointerDown={(e) => {
          if (swatches || !e.isPrimary || e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          point(e);
        }}
        onPointerMove={(e) => {
          if (!swatches && e.currentTarget.hasPointerCapture(e.pointerId)) point(e);
        }}
      >
        {colors.map((swatch, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Select color ${swatch}`}
            aria-pressed={i === nearest}
            onClick={(e) => {
              if (swatches) onColorChanged(swatch);
              else if (e.detail === 0) select(i);
            }}
            className={cn(
              "relative flex items-center justify-center cursor-pointer",
              swatches && "h-9 w-9 rounded-full",
            )}
            style={{ backgroundColor: swatch, containerType: "size" }}
          >
            {i === nearest && (
              <span
                className="rounded-full"
                style={{
                  width: "min(80cqmin, 20px)",
                  aspectRatio: 1,
                  border: "min(24cqmin, 6px) solid white",
                  boxShadow: "0 0 2px #0004, inset 0 0 2px #0004",
                }}
              />
            )}
          </button>
        ))}
      </div>
      {colors.length > 0 && (
        <ColorSlider
          label="Alpha"
          value={alpha}
          colors={alphaStops(rgb01ToCss(...rgb(colors[nearest])))}
          onChange={(value) => select(nearest, value)}
        />
      )}
    </div>
  );
}
