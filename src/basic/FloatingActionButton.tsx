import { type CSSProperties, type ReactNode } from "react";
import { cn } from "../utils/cn";

export const FloatingActionButtonDefaults = {
  MinWidth: 60,
  MinHeight: 60,
  ShadowElevation: 4,
};

export interface FloatingActionButtonProps {
  onClick: () => void;
  shape?: string;
  cornerRadius?: number;
  containerColor?: string;
  shadowElevation?: number;
  minWidth?: number;
  minHeight?: number;
  size?: number;
  className?: string;
  style?: CSSProperties;
  "aria-label"?: string;
  children: ReactNode;
}

export function FloatingActionButton({
  onClick,
  shape,
  cornerRadius,
  containerColor = "var(--miuix-primary)",
  shadowElevation = FloatingActionButtonDefaults.ShadowElevation,
  minWidth = FloatingActionButtonDefaults.MinWidth,
  minHeight = FloatingActionButtonDefaults.MinHeight,
  size,
  className,
  style,
  "aria-label": ariaLabel,
  children,
}: FloatingActionButtonProps) {
  const resolvedWidth = size ?? minWidth;
  const resolvedHeight = size ?? minHeight;
  const resolvedRadius =
    shape ?? (cornerRadius !== undefined ? `${cornerRadius}px` : "9999px");

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={cn(
        "miuix-pressable inline-flex items-center justify-center text-[var(--miuix-on-primary)]",
        "transition-transform active:scale-95",
        className,
      )}
      style={{
        minWidth: resolvedWidth,
        minHeight: resolvedHeight,
        borderRadius: resolvedRadius,
        backgroundColor: containerColor,
        boxShadow:
          shadowElevation > 0
            ? `0 ${shadowElevation}px ${shadowElevation * 3}px rgba(0, 0, 0, 0.25)`
            : undefined,
        ...style,
      }}
    >
      {children}
    </button>
  );
}
