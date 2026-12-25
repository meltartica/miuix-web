import React from "react";
import { useMiuixTheme } from "../theme/MiuixTheme";
import { cn } from "../utils/cn";

export const GlassFloatingActionButtonDefaults = {
  Size: 56,
  fill: () => "color-mix(in srgb, var(--miuix-primary) 92%, transparent)",
  stroke: (isDark = true) =>
    isDark
      ? "inset 0 0 0 0.8px rgba(255, 255, 255, 0.14), inset 0.5px 0.5px 0.5px rgba(255, 255, 255, 0.28)"
      : "inset 0 0 0 0.8px rgba(255, 255, 255, 0.45), inset 0.5px 0.5px 0.5px rgba(255, 255, 255, 0.75)",
  shadow: () => "0 2px 32px rgba(0, 0, 0, 0.05)",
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
  const { resolvedDark } = useMiuixTheme();
  const resolvedStroke =
    stroke === null ? undefined : (stroke ?? GlassFloatingActionButtonDefaults.stroke(resolvedDark));
  const resolvedShadow =
    shadow === null ? undefined : (shadow ?? GlassFloatingActionButtonDefaults.shadow());
  const combinedShadow = [resolvedStroke, resolvedShadow].filter(Boolean).join(", ");

  return (
    <button
      type={type}
      disabled={disabled}
      data-miuix-glass-fab="true"
      data-miuix-glass-blur="true"
      style={{
        width: size,
        height: size,
        borderRadius: shape ?? size / 2,
        opacity: surfaceAlpha < 1 ? surfaceAlpha : undefined,
        backgroundColor: fill ?? GlassFloatingActionButtonDefaults.fill(),
        backdropFilter: "blur(16px) saturate(180%)",
        WebkitBackdropFilter: "blur(16px) saturate(180%)",
        ...(combinedShadow ? { boxShadow: combinedShadow } : { boxShadow: "none" }),
        ...style,
      }}
      className={cn(
        "inline-flex items-center justify-center rounded-full text-[var(--miuix-on-primary)] transition-transform duration-150 active:scale-90",
        disabled ? "opacity-45 cursor-not-allowed" : "cursor-pointer",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
