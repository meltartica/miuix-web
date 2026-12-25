import React, { useRef, useState } from "react";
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
    disabledForegroundColor:
      options?.disabledForegroundColor ?? "var(--miuix-disabled-primary-slider)",
    backgroundColor: options?.backgroundColor ?? "var(--miuix-slider-bg)",
    disabledBackgroundColor:
      options?.disabledBackgroundColor ?? "var(--miuix-slider-bg)",
    thumbColor: options?.thumbColor ?? "#ffffff",
    disabledThumbColor: options?.disabledThumbColor ?? "rgba(255, 255, 255, 0.7)",
    keyPointColor: options?.keyPointColor ?? "var(--miuix-slider-key-point)",
    keyPointForegroundColor:
      options?.keyPointForegroundColor ?? "var(--miuix-slider-key-point-fg)",
  }),
} as const;

export interface SliderProps {
  value: number;
  onValueChange: (value: number) => void;
  onValueChangeFinished?: () => void;
  min?: number;
  max?: number;
  step?: number;
  enabled?: boolean;
  disabled?: boolean;
  colors?: SliderColors;
  hapticEffect?: SliderHapticEffect;
  showKeyPoints?: boolean;
  keyPoints?: number[];
  magnetThreshold?: number;
  height?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function Slider({
  value,
  onValueChange,
  onValueChangeFinished,
  min = 0,
  max = 1,
  step = 0.01,
  enabled,
  disabled,
  colors,
  showKeyPoints = false,
  keyPoints,
  magnetThreshold = 0.02,
  height = SliderDefaults.MinHeight,
  className,
  style,
}: SliderProps) {
  const isDisabled = disabled ?? (enabled === false);
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const span = max > min ? max - min : 1;
  const ratio = Math.max(0, Math.min(1, (value - min) / span));
  const thumbRadius = height / 2;
  const thumbSize = height * 0.80;
  const keyPointSize = height / 3.75;

  const updateFromClientX = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= height) return;
    const rawRatio = Math.max(
      0,
      Math.min(1, (clientX - rect.left - thumbRadius) / (rect.width - height)),
    );
    if (keyPoints?.length && magnetThreshold > 0) {
      for (const kp of keyPoints) {
        const kpRatio = (kp - min) / span;
        if (Math.abs(rawRatio - kpRatio) <= magnetThreshold) {
          onValueChange(kp);
          return;
        }
      }
    }
    const raw = min + rawRatio * span;
    const stepped = step > 0 ? Math.round(raw / step) * step : raw;
    onValueChange(Math.max(min, Math.min(max, Number(stepped.toFixed(6)))));
  };

  return (
    <div
      ref={trackRef}
      role="slider"
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      onPointerDown={(e) => {
        if (disabled || e.button !== 0) return;
        e.currentTarget.setPointerCapture?.(e.pointerId);
        setDragging(true);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (disabled || !dragging) return;
        updateFromClientX(e.clientX);
      }}
      onPointerUp={(e) => {
        if (!dragging) return;
        e.currentTarget.releasePointerCapture?.(e.pointerId);
        setDragging(false);
        onValueChangeFinished?.();
      }}
      onPointerCancel={() => setDragging(false)}
      onKeyDown={(e) => {
        if (isDisabled) return;
        const delta = step > 0 ? step : span / 20;
        if (e.key === "ArrowRight" || e.key === "ArrowUp") {
          e.preventDefault();
          onValueChange(Math.min(max, value + delta));
          onValueChangeFinished?.();
        } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
          e.preventDefault();
          onValueChange(Math.max(min, value - delta));
          onValueChangeFinished?.();
        }
      }}
      style={{
        height,
        backgroundColor: isDisabled
          ? (colors?.disabledBackgroundColor ?? "var(--miuix-slider-bg)")
          : (colors?.backgroundColor ?? "var(--miuix-slider-bg)"),
        ...style,
      }}
      className={cn(
        "relative flex w-full touch-none items-center overflow-hidden rounded-full select-none",
        isDisabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer",
        className,
      )}
    >
      <div
        className="h-full rounded-full"
        style={{
          width: `calc(${ratio} * (100% - ${height}px) + ${height}px)`,
          backgroundColor: isDisabled
            ? (colors?.disabledForegroundColor ?? "var(--miuix-disabled-primary-slider)")
            : (colors?.foregroundColor ?? "var(--miuix-primary)"),
        }}
      />

      {showKeyPoints &&
        keyPoints?.map((kp) => {
          const kpRatio = Math.max(0, Math.min(1, (kp - min) / span));
          const isSelected = kpRatio <= ratio + 1e-6;
          return (
            <span
              key={kp}
              aria-hidden="true"
              style={{
                left: `calc(${thumbRadius}px + ${kpRatio} * (100% - ${height}px))`,
                width: keyPointSize,
                height: keyPointSize,
                backgroundColor: isSelected
                  ? "var(--miuix-slider-key-point-fg)"
                  : "var(--miuix-slider-key-point)",
              }}
              className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            />
          );
        })}

      <span
        aria-hidden="true"
        style={{
          left: `calc(${thumbRadius}px + ${ratio} * (100% - ${height}px))`,
          width: thumbSize,
          height: thumbSize,
          transform: `translate(-50%, -50%) scale(${dragging ? 1.127 : 1})`,
          transition: "transform 150ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="pointer-events-none absolute top-1/2 rounded-full bg-white shadow-[0_1px_4px_rgba(0,0,0,0.18)]"
      />
    </div>
  );
}

export interface RangeSliderProps {
  value: [number, number];
  onValueChange: (value: [number, number]) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  showKeyPoints?: boolean;
  keyPoints?: number[];
  height?: number;
  className?: string;
}

export function RangeSlider({
  value,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  showKeyPoints = false,
  keyPoints,
  height = 28,
  className,
}: RangeSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingThumb = useRef<0 | 1 | null>(null);
  const [activeThumb, setActiveThumb] = useState<0 | 1 | null>(null);

  const [start, end] = value;
  const span = max > min ? max - min : 1;
  const startRatio = Math.max(0, Math.min(1, (start - min) / span));
  const endRatio = Math.max(startRatio, Math.min(1, (end - min) / span));
  const thumbRadius = height / 2;
  const thumbSize = height * 0.80;
  const keyPointSize = height / 3.75;

  const valueFromClientX = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= height) return start;
    const ratio = Math.max(
      0,
      Math.min(1, (clientX - rect.left - thumbRadius) / (rect.width - height)),
    );
    const raw = min + ratio * span;
    const stepped = step > 0 ? Math.round(raw / step) * step : raw;
    return Math.max(min, Math.min(max, Number(stepped.toFixed(6))));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || e.button !== 0) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const v = valueFromClientX(e.clientX);
    const distStart = Math.abs(v - start);
    const distEnd = Math.abs(v - end);
    const thumb: 0 | 1 = distStart <= distEnd ? 0 : 1;
    draggingThumb.current = thumb;
    setActiveThumb(thumb);
    if (thumb === 0) {
      onValueChange([Math.min(v, end), end]);
    } else {
      onValueChange([start, Math.max(v, start)]);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || draggingThumb.current === null) return;
    const v = valueFromClientX(e.clientX);
    if (draggingThumb.current === 0) {
      onValueChange([Math.min(v, end), end]);
    } else {
      onValueChange([start, Math.max(v, start)]);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (draggingThumb.current === null) return;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    draggingThumb.current = null;
    setActiveThumb(null);
  };

  return (
    <div
      ref={trackRef}
      role="group"
      aria-label="Range slider"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{ height }}
      className={cn(
        "relative flex w-full touch-none items-center overflow-hidden rounded-full bg-[var(--miuix-slider-bg)] select-none",
        disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer",
        className,
      )}
    >
      <div
        className="absolute top-0 bottom-0 rounded-full"
        style={{
          left: `calc(${startRatio} * (100% - ${height}px))`,
          width: `calc((${endRatio} - ${startRatio}) * (100% - ${height}px) + ${height}px)`,
          backgroundColor: disabled
            ? "var(--miuix-disabled-primary-slider)"
            : "var(--miuix-primary)",
        }}
      />

      {showKeyPoints &&
        keyPoints?.map((kp) => {
          const kpRatio = Math.max(0, Math.min(1, (kp - min) / span));
          const isSelected = kpRatio >= startRatio - 1e-6 && kpRatio <= endRatio + 1e-6;
          return (
            <span
              key={kp}
              aria-hidden="true"
              style={{
                left: `calc(${thumbRadius}px + ${kpRatio} * (100% - ${height}px))`,
                width: keyPointSize,
                height: keyPointSize,
                backgroundColor: isSelected
                  ? "var(--miuix-slider-key-point-fg)"
                  : "var(--miuix-slider-key-point)",
              }}
              className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            />
          );
        })}

      <span
        aria-hidden="true"
        style={{
          left: `calc(${thumbRadius}px + ${startRatio} * (100% - ${height}px))`,
          width: thumbSize,
          height: thumbSize,
          transform: `translate(-50%, -50%) scale(${activeThumb === 0 ? 1.127 : 1})`,
          transition: "transform 150ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="pointer-events-none absolute top-1/2 rounded-full bg-white shadow-[0_1px_4px_rgba(0,0,0,0.18)]"
      />
      <span
        aria-hidden="true"
        style={{
          left: `calc(${thumbRadius}px + ${endRatio} * (100% - ${height}px))`,
          width: thumbSize,
          height: thumbSize,
          transform: `translate(-50%, -50%) scale(${activeThumb === 1 ? 1.127 : 1})`,
          transition: "transform 150ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="pointer-events-none absolute top-1/2 rounded-full bg-white shadow-[0_1px_4px_rgba(0,0,0,0.18)]"
      />
    </div>
  );
}
