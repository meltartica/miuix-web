import React from "react";
import { cn } from "../utils/cn";

export interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  cornerRadius?: number;
  variant?: "glass" | "primary";
}

export function GlassButton({
  cornerRadius = 16,
  variant = "glass",
  disabled = false,
  className,
  children,
  style,
  type = "button",
  ...rest
}: GlassButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      style={{ borderRadius: cornerRadius, ...style }}
      className={cn(
        "miuix-sink inline-flex min-h-[42px] min-w-[64px] items-center justify-center gap-2 px-4 py-2.5 text-[16px] font-medium",
        variant === "primary"
          ? "bg-[var(--miuix-primary)] text-[var(--miuix-on-primary)] shadow-md"
          : "miuix-glass text-[var(--miuix-on-surface)]",
        disabled ? "opacity-45 cursor-not-allowed" : "cursor-pointer",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
