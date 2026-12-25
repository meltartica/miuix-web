import React from "react";
import { cn } from "../utils/cn";

export const SurfaceDefaults = {
  CornerRadius: 0,
  ShadowElevation: 0,
} as const;

export interface SurfaceProps {
  children: React.ReactNode;
  cornerRadius?: number | string;
  /** Optional CSS border-radius string alias for Compose Shape */
  shape?: string;
  color?: string;
  contentColor?: string;
  border?: string;
  shadowElevation?: number;
  onClick?: () => void;
  enabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function Surface({
  children,
  cornerRadius = SurfaceDefaults.CornerRadius,
  shape,
  color = "var(--miuix-surface)",
  contentColor = "var(--miuix-on-surface)",
  border,
  shadowElevation = SurfaceDefaults.ShadowElevation,
  onClick,
  enabled = true,
  className,
  style,
}: SurfaceProps) {
  const resolvedRadius = shape ?? cornerRadius;
  const hasRadius =
    typeof resolvedRadius === "number" ? resolvedRadius > 0 : resolvedRadius !== "0" && resolvedRadius !== "0px";

  const boxShadow =
    shadowElevation > 0
      ? `0 ${Math.max(1, Math.round(shadowElevation / 2))}px ${shadowElevation * 3}px rgba(0, 0, 0, 0.14)`
      : undefined;

  const mergedStyle: React.CSSProperties = {
    backgroundColor: color,
    color: contentColor,
    borderRadius: resolvedRadius,
    border,
    boxShadow,
    ...style,
  };

  if (onClick) {
    return (
      <div
        role="button"
        tabIndex={enabled ? 0 : -1}
        aria-disabled={!enabled || undefined}
        onClick={() => enabled && onClick()}
        onKeyDown={(e) => {
          if (enabled && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            onClick();
          }
        }}
        style={mergedStyle}
        className={cn(
          "transition-opacity",
          hasRadius && "overflow-hidden",
          enabled ? "cursor-pointer" : "cursor-not-allowed",
          className,
        )}
      >
        {children}
      </div>
    );
  }

  return (
    <div style={mergedStyle} className={cn(hasRadius && "overflow-hidden", className)}>
      {children}
    </div>
  );
}
