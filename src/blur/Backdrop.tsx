import React from "react";
import { cn } from "../utils/cn";

export type BlurBlendMode = "SrcOver" | "Plus" | "Multiply" | "Screen" | "Overlay";

export interface BlendColorEntry {
  color: string;
  blendMode?: BlurBlendMode;
}

export interface BlurColors {
  blendColors?: BlendColorEntry[];
  brightness?: number;
  contrast?: number;
  saturation?: number;
}

export interface BlurSurfaceProps {
  blurRadius?: number;
  saturation?: number;
  tintColor?: string;
  colors?: BlurColors;
  cornerRadius?: number;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export function BlurSurface({
  blurRadius = 24,
  saturation = 180,
  tintColor = "var(--miuix-glass-bg)",
  cornerRadius = 0,
  className,
  style,
  children,
}: BlurSurfaceProps) {
  const filter = `blur(${blurRadius}px) saturate(${saturation}%)`;
  return (
    <div
      style={{
        backgroundColor: tintColor,
        backdropFilter: filter,
        WebkitBackdropFilter: filter,
        borderRadius: cornerRadius,
        ...style,
      }}
      className={cn(cornerRadius > 0 && "overflow-hidden", className)}
    >
      {children}
    </div>
  );
}

export interface ProgressiveBlurProps {
  direction?: "top" | "bottom";
  blurRadius?: number;
  height?: number | string;
  className?: string;
}

export function ProgressiveBlur({
  direction = "top",
  blurRadius = 20,
  height = 80,
  className,
}: ProgressiveBlurProps) {
  const mask =
    direction === "top"
      ? "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)"
      : "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)";

  const filter = `blur(${blurRadius}px)`;
  return (
    <div
      aria-hidden="true"
      style={{
        height,
        backdropFilter: filter,
        WebkitBackdropFilter: filter,
        maskImage: mask,
        WebkitMaskImage: mask,
      }}
      className={cn("pointer-events-none w-full", className)}
    />
  );
}
