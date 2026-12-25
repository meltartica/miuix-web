import React from "react";
import { cn } from "../utils/cn";

export const GlassFloatingActionButtonDefaults = {
  Size: 56,
  fill: () => "var(--miuix-primary)",
  stroke: () => "1px solid rgba(255, 255, 255, 0.28)",
};

export interface GlassFloatingActionButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: number;
  surfaceAlpha?: number;
  shape?: number;
  fill?: string;
  stroke?: string | null;
  shadow?: string | null;
}

export function GlassFloatingActionButton({
  size = GlassFloatingActionButtonDefaults.Size,
  surfaceAlpha = 1,
  shape,
  fill,
  stroke,
  shadow,
  disabled = false,
  className,
  children,
  style,
  type = "button",
  ...rest
}: GlassFloatingActionButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      data-miuix-glass-fab="true"
      style={{
        width: size,
        height: size,
        borderRadius: shape ?? size / 2,
        opacity: surfaceAlpha < 1 ? surfaceAlpha : undefined,
        ...(fill ? { backgroundColor: fill } : undefined),
        ...(stroke === null ? { border: "none" } : stroke ? { border: stroke } : undefined),
        ...(shadow === null ? { boxShadow: "none" } : shadow ? { boxShadow: shadow } : undefined),
        ...style,
      }}
      className={cn(
        "miuix-sink miuix-glass inline-flex items-center justify-center rounded-full text-[var(--miuix-primary)]",
        disabled ? "opacity-45 cursor-not-allowed" : "cursor-pointer",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
