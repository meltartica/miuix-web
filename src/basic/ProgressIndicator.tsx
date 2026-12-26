import React from "react";
import { cn } from "../utils/cn";

export interface ProgressIndicatorColors {
  foregroundColor: string;
  disabledForegroundColor: string;
  backgroundColor: string;
}

export const ProgressIndicatorDefaults = {
  DefaultLinearProgressIndicatorHeight: 6,
  DefaultCircularProgressIndicatorStrokeWidth: 4,
  DefaultCircularProgressIndicatorSize: 30,
  DefaultInfiniteProgressIndicatorStrokeWidth: 2,
  DefaultInfiniteProgressIndicatorOrbitingDotSize: 2,
  DefaultInfiniteProgressIndicatorSize: 20,
  progressIndicatorColors: (
    options?: Partial<ProgressIndicatorColors>,
  ): ProgressIndicatorColors => ({
    foregroundColor: options?.foregroundColor ?? "var(--miuix-primary)",
    disabledForegroundColor:
      options?.disabledForegroundColor ?? "var(--miuix-disabled-primary-slider)",
    backgroundColor: options?.backgroundColor ?? "var(--miuix-secondary-container)",
  }),
} as const;

export interface CircularProgressIndicatorProps {
  progress?: number | null;
  colors?: ProgressIndicatorColors;
  size?: number;
  strokeWidth?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function CircularProgressIndicator({
  progress = null,
  colors = ProgressIndicatorDefaults.progressIndicatorColors(),
  size = ProgressIndicatorDefaults.DefaultCircularProgressIndicatorSize,
  strokeWidth = ProgressIndicatorDefaults.DefaultCircularProgressIndicatorStrokeWidth,
  className,
  style,
}: CircularProgressIndicatorProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const isDeterminate = typeof progress === "number";
  const clamped = isDeterminate ? Math.max(0, Math.min(1, progress)) : 0.28;
  const dashOffset =
    isDeterminate && clamped === 0 ? circumference - 0.01 : circumference * (1 - clamped);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="progressbar"
      aria-valuenow={isDeterminate ? Math.round(clamped * 100) : undefined}
      style={style}
      className={cn(!isDeterminate && "animate-spin", className)}
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={colors.backgroundColor}
        strokeWidth={strokeWidth}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={colors.foregroundColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={dashOffset}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
    </svg>
  );
}

export interface LinearProgressIndicatorProps {
  progress?: number | null;
  colors?: ProgressIndicatorColors;
  height?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function LinearProgressIndicator({
  progress = null,
  colors = ProgressIndicatorDefaults.progressIndicatorColors(),
  height = ProgressIndicatorDefaults.DefaultLinearProgressIndicatorHeight,
  className,
  style,
}: LinearProgressIndicatorProps) {
  const isDeterminate = typeof progress === "number";
  const frac = isDeterminate ? Math.max(0, Math.min(1, progress)) : 0;

  return (
    <div
      role="progressbar"
      aria-valuenow={isDeterminate ? Math.round(frac * 100) : undefined}
      style={{
        height,
        backgroundColor: colors.backgroundColor,
        ...style,
      }}
      className={cn("relative w-full overflow-hidden rounded-full", className)}
    >
      {isDeterminate ? (
        <div
          className="h-full rounded-full"
          style={{
            width: `calc(${height}px + (100% - ${height}px) * ${frac})`,
            backgroundColor: colors.foregroundColor,
          }}
        />
      ) : (
        <div
          className="miuix-indeterminate-bar h-full w-[45%] rounded-full"
          style={{ backgroundColor: colors.foregroundColor }}
        />
      )}
    </div>
  );
}

export interface InfiniteProgressIndicatorProps {
  color?: string;
  size?: number;
  strokeWidth?: number;
  orbitingDotSize?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function InfiniteProgressIndicator({
  color = "#808080",
  size = ProgressIndicatorDefaults.DefaultInfiniteProgressIndicatorSize,
  strokeWidth = ProgressIndicatorDefaults.DefaultInfiniteProgressIndicatorStrokeWidth,
  orbitingDotSize = ProgressIndicatorDefaults.DefaultInfiniteProgressIndicatorOrbitingDotSize,
  className,
  style,
}: InfiniteProgressIndicatorProps) {
  const radius = (size - strokeWidth) / 2;
  const center = size / 2;
  const orbitRadius = radius - 2 * orbitingDotSize;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="progressbar"
      style={{ animationDuration: "800ms", ...style }}
      className={cn("animate-spin", className)}
    >
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
      />
      <circle
        cx={center + orbitRadius}
        cy={center}
        r={orbitingDotSize}
        fill={color}
      />
    </svg>
  );
}
