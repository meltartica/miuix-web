import React from "react";
import { cn } from "../utils/cn";

export const IconButtonDefaults = {
  MinWidth: 40,
  MinHeight: 40,
  CornerRadius: 40,
} as const;

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  enabled?: boolean;
  holdDown?: boolean;
  holdDownState?: boolean;
  backgroundColor?: string;
  cornerRadius?: number;
  minWidth?: number;
  minHeight?: number;
  /** Convenience alias setting both minWidth and minHeight */
  size?: number;
}

export function IconButton({
  enabled,
  disabled,
  holdDown = false,
  holdDownState = false,
  backgroundColor,
  cornerRadius = IconButtonDefaults.CornerRadius,
  minWidth = IconButtonDefaults.MinWidth,
  minHeight = IconButtonDefaults.MinHeight,
  size,
  className,
  children,
  style,
  type = "button",
  ...rest
}: IconButtonProps) {
  const isDisabled = disabled ?? (enabled === false);
  const w = size ?? minWidth;
  const h = size ?? minHeight;
  const isCircle = cornerRadius * 2 >= Math.min(w, h);
  const isHeld = holdDown || holdDownState;

  return (
    <button
      type={type}
      disabled={isDisabled}
      style={{
        minWidth: w,
        minHeight: h,
        borderRadius: isCircle ? 9999 : cornerRadius,
        backgroundColor: isHeld
          ? "var(--miuix-surface-container-high)"
          : backgroundColor,
        ...style,
      }}
      className={cn(
        "miuix-sink inline-flex shrink-0 items-center justify-center text-[var(--miuix-on-surface)]",
        !isHeld && !backgroundColor && "bg-transparent hover:bg-black/[0.05] dark:hover:bg-white/[0.08]",
        isDisabled ? "cursor-not-allowed" : "cursor-pointer",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
