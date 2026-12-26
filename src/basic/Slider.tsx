import { haptic } from "../utils/haptics";
import React, { useRef, useState } from "react";
import { useFolmeSpring } from "../anim/folmeSpring";
import { cn } from "../utils/cn";

export type SliderHapticEffect = "none" | "edge" | "step";

export interface SliderColors {
  foregroundColor: string;
  disabledForegroundColor: string;
  backgroundColor: string;
  disabledBackgroundColor: string;
  thumbColor: string;
  disabledThumbColor: string;
  keyPointColor: string;
  keyPointForegroundColor: string;
}

export const SliderDefaults = {
  MinHeight: 28,
  KeyPointRadius: 3.855,
  DefaultHapticEffect: "edge" as SliderHapticEffect,
  SliderHapticEffect: {
    None: "none" as SliderHapticEffect,
    Edge: "edge" as SliderHapticEffect,
    Step: "step" as SliderHapticEffect,
  },
  sliderColors: (options?: Partial<SliderColors>): SliderColors => ({
    foregroundColor: options?.foregroundColor ?? "var(--miuix-primary)",
    disabledForegroundColor: options?.disabledForegroundColor ?? "var(--miuix-disabled-primary-slider)",
    backgroundColor: options?.backgroundColor ?? "var(--miuix-slider-bg)",
    disabledBackgroundColor: options?.disabledBackgroundColor ?? "var(--miuix-disabled-secondary)",
    thumbColor: options?.thumbColor ?? "var(--miuix-on-primary)",
    disabledThumbColor: options?.disabledThumbColor ?? "var(--miuix-disabled-on-primary)",
    keyPointColor: options?.keyPointColor ?? "var(--miuix-slider-key-point)",
    keyPointForegroundColor: options?.keyPointForegroundColor ?? "var(--miuix-slider-key-point-fg)",
  }),
} as const;

export interface SliderProps {
  value: number;
  onValueChange: (value: number) => void;
  onValueChangeFinished?: () => void;
  min?: number;
  max?: number;
  /** Number of evenly spaced values between the endpoints. Zero is continuous. */
  steps?: number;
  /** Optional web increment in value units. Positive steps take priority. */
  step?: number;
  enabled?: boolean;
  disabled?: boolean;
  reverseDirection?: boolean;
  colors?: SliderColors;
  hapticEffect?: SliderHapticEffect;
  showKeyPoints?: boolean;
  keyPoints?: number[];
  magnetThreshold?: number;
  height?: number;
  className?: string;
  style?: React.CSSProperties;
}

export interface VerticalSliderProps extends Omit<SliderProps, "height"> {
  width?: number;
}

export interface RangeSliderProps
  extends Omit<SliderProps, "value" | "onValueChange" | "reverseDirection"> {
  value: [number, number];
  onValueChange: (value: [number, number]) => void;
}

export function Slider(props: SliderProps) {
  return <SliderTrack {...props} />;
}

export function VerticalSlider({ width, ...props }: VerticalSliderProps) {
  return <SliderTrack {...props} height={width} vertical />;
}

export function RangeSlider(props: RangeSliderProps) {
  return <SliderTrack {...props} />;
}

const unit = (v: number) => Math.max(0, Math.min(1, v));

function useProgress(value: number, dragging: boolean) {
  return unit(
    useFolmeSpring(value, {
      damping: dragging ? 0.9 : 0.96,
      stiffness: dragging ? 1755 : 322,
      precision: 0.0001,
    }),
  );
}

type Thumb = 0 | 1;
type TrackProps = (SliderProps | RangeSliderProps) & { vertical?: boolean };

function isRange(props: TrackProps): props is RangeSliderProps {
  return Array.isArray(props.value);
}

function SliderTrack(props: TrackProps) {
  const {
    min = 0,
    max = 1,
    steps = 0,
    step = 0,
    vertical = false,
    height: size = SliderDefaults.MinHeight,
    colors = SliderDefaults.sliderColors(),
    keyPoints,
    showKeyPoints = false,
    magnetThreshold = 0.02,
    hapticEffect = SliderDefaults.DefaultHapticEffect,
    onValueChangeFinished,
    className,
    style,
  } = props;
  const disabled = props.disabled ?? props.enabled === false;
  const reverse = !isRange(props) && !!props.reverseDirection;
  const range = isRange(props);
  const [start, end] = range ? props.value : [min, props.value];
  const span = max - min;
  const fraction = (v: number) => (span > 0 ? unit((v - min) / span) : 0);
  const intervals = steps > 0 ? Math.floor(steps) + 1 : 0;
  const ticks = showKeyPoints
    ? (keyPoints?.map(fraction) ??
      (intervals ? Array.from({ length: intervals + 1 }, (_, i) => i / intervals) : []))
    : [];
  const [active, setActive] = useState<Thumb | null>(null);
  const [hover, setHover] = useState<Thumb | null>(null);
  const gesture = useRef<{ pointer: number; thumb: Thumb; offset: number; last: number } | null>(null);
  const low = useProgress(fraction(start), active === 0);
  const high = useProgress(fraction(end), active === 1);
  const markerSize = range ? SliderDefaults.KeyPointRadius * 2 : (size * 2) / 7.5;
  const distance = (f: number) => `calc(${f} * (100% - ${size}px))`;
  const from = vertical ? (reverse ? "top" : "bottom") : reverse ? "insetInlineEnd" : "insetInlineStart";
  const to = vertical ? (reverse ? "bottom" : "top") : reverse ? "insetInlineStart" : "insetInlineEnd";

  function resolve(f: number) {
    if (intervals) return min + (span * Math.round(f * intervals)) / intervals;
    let best = magnetThreshold;
    let result = f;
    for (const point of keyPoints ?? []) {
      const d = Math.abs(f - fraction(point));
      if (d < best) {
        best = d;
        result = fraction(point);
      }
    }
    if (step > 0 && result === f) return Math.min(max, min + Math.round((f * span) / step) * step);
    return min + result * span;
  }

  function change(thumb: Thumb, next: number) {
    const v = Math.max(thumb === 0 ? min : start, Math.min(thumb === 0 ? end : max, next));
    const prev = gesture.current?.last ?? (thumb === 0 ? start : end);
    if (prev === v) return;
    if (gesture.current) gesture.current.last = v;
    const atStep = keyPoints ? keyPoints.includes(v) : intervals > 0 || step > 0;
    if (hapticEffect !== "none" && (v === min || v === max || (hapticEffect === "step" && atStep)))
      haptic(v === min || v === max ? "threshold" : "tick");
    if (isRange(props)) props.onValueChange(thumb === 0 ? [v, end] : [start, v]);
    else props.onValueChange(v);
  }

  function position(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    const length = Math.max(1, (vertical ? rect.height : rect.width) - size);
    const coord = vertical
      ? rect.bottom - e.clientY
      : rtl
        ? rect.right - e.clientX
        : e.clientX - rect.left;
    const f = (coord - size / 2) / length;
    const raw = reverse ? 1 - f : f;
    const thumb: Thumb = range && Math.abs(raw - low) < Math.abs(raw - high) ? 0 : 1;
    const offset = raw - (thumb === 0 ? low : high);
    return { raw, thumb, offset, hit: Math.abs(offset * length) <= size * 0.61 };
  }

  function down(e: React.PointerEvent<HTMLDivElement>) {
    if (disabled || !e.isPrimary || e.button !== 0 || gesture.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const { raw, thumb, hit, offset } = position(e);
    gesture.current = {
      pointer: e.pointerId,
      thumb,
      offset: hit ? offset : 0,
      last: thumb === 0 ? start : end,
    };
    setActive(thumb);
    if (!hit) change(thumb, resolve(unit(raw)));
  }
  function move(e: React.PointerEvent<HTMLDivElement>) {
    if (disabled || !e.isPrimary) return;
    const { raw, thumb, hit } = position(e);
    const drag = gesture.current;
    if (!drag) {
      if (e.pointerType === "mouse") setHover(hit ? thumb : null);
      return;
    }
    if (drag.pointer !== e.pointerId) return;
    const f = unit(raw - drag.offset);
    if (range && start === end) {
      drag.thumb = f < fraction(start) ? 0 : 1;
      setActive(drag.thumb);
    }
    change(drag.thumb, resolve(f));
  }
  function finish(e: React.PointerEvent<HTMLDivElement>) {
    if (gesture.current?.pointer !== e.pointerId) return;
    gesture.current = null;
    setActive(null);
    if (e.type === "pointerup") onValueChangeFinished?.();
  }
  const semantics = (thumb: Thumb) => ({
    role: "slider",
    "aria-orientation": vertical ? ("vertical" as const) : ("horizontal" as const),
    "aria-valuemin": thumb === 0 ? min : start,
    "aria-valuemax": thumb === 0 ? end : max,
    "aria-valuenow": thumb === 0 ? start : end,
    "aria-disabled": disabled,
    tabIndex: disabled ? -1 : 0,
    onKeyDown: (e: React.KeyboardEvent) => {
      if (disabled) return;
      const rtl = !vertical && getComputedStyle(e.currentTarget).direction === "rtl";
      const delta = intervals ? span / intervals : step > 0 ? step : span / 20;
      const current = thumb === 0 ? start : end;
      let target: number;
      if (e.key === "Home") target = min;
      else if (e.key === "End") target = max;
      else if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
        const forward = e.key === "ArrowUp" || e.key === (rtl ? "ArrowLeft" : "ArrowRight");
        target = current + (forward !== reverse ? delta : -delta);
      } else return;
      e.preventDefault();
      change(thumb, resolve(fraction(target)));
      onValueChangeFinished?.();
    },
  });
  const cross = vertical ? "left" : "top";
  function dot(f: number, diameter: number): React.CSSProperties {
    return {
      position: "absolute",
      [cross]: (size - diameter) / 2,
      [from]: `calc(${distance(f)} + ${(size - diameter) / 2}px)`,
      width: diameter,
      height: diameter,
      borderRadius: "50%",
    };
  }
  return (
    <div
      {...(range
        ? { role: "group", "aria-label": "Range slider", "aria-disabled": disabled }
        : semantics(1))}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={finish}
      onPointerCancel={finish}
      onLostPointerCapture={finish}
      onPointerLeave={() => setHover(null)}
      onClick={(e) => e.stopPropagation()}
      style={{
        ...(vertical ? { width: size, minHeight: 120 } : { height: size }),
        backgroundColor: disabled ? colors.disabledBackgroundColor : colors.backgroundColor,
        ...style,
      }}
      className={cn(
        "relative touch-none overflow-hidden rounded-full select-none",
        !vertical && "w-full",
        disabled ? "cursor-not-allowed" : "cursor-pointer",
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute inset-0 transition-colors duration-150"
        style={{ backgroundColor: active !== null ? "rgb(0 0 0 / 4.4%)" : undefined }}
      />
      <span
        aria-hidden
        className="absolute rounded-full"
        style={{
          [cross]: 0,
          [vertical ? "width" : "height"]: size,
          [from]: distance(low),
          [to]: distance(1 - high),
          backgroundColor: disabled ? colors.disabledForegroundColor : colors.foregroundColor,
        }}
      />
      {ticks.map((f, i) => (
        <span
          key={i}
          aria-hidden
          style={{
            ...dot(f, markerSize),
            backgroundColor:
              f >= low && f <= high ? colors.keyPointForegroundColor : colors.keyPointColor,
          }}
        />
      ))}
      {range && (
        <Knob
          {...semantics(0)}
          aria-label="Minimum value"
          pressed={active === 0 || hover === 0}
          style={{
            ...dot(low, size * 0.72),
            backgroundColor: disabled ? colors.disabledThumbColor : colors.thumbColor,
          }}
        />
      )}
      <Knob
        {...(range ? { ...semantics(1), "aria-label": "Maximum value" } : { "aria-hidden": true })}
        pressed={active === 1 || hover === 1}
        style={{
          ...dot(high, size * 0.72),
          backgroundColor: disabled ? colors.disabledThumbColor : colors.thumbColor,
        }}
      />
    </div>
  );
}

function Knob({
  pressed,
  style,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { pressed: boolean }) {
  const scale = useFolmeSpring(pressed ? 1.127 : 1, { damping: 0.6, stiffness: 987, precision: 0.001 });
  return <span {...props} style={{ ...style, transform: `scale(${scale})` }} />;
}
