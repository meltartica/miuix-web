import React from "react";
import { useMiuixTheme } from "../theme/MiuixTheme";
import { cn } from "../utils/cn";
import { GlassTopAppBarDefaults, useGlassTopAppBarButtonState } from "./GlassTopAppBar";

export interface GlassIconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: number;
  surfaceAlpha?: number;
  shape?: number;
  fill?: string;
  stroke?: string | null;
  shadow?: string | null;
}

export function GlassIconButton({
  size,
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
}: GlassIconButtonProps) {
  const { resolvedDark } = useMiuixTheme();
  const topBarState = useGlassTopAppBarButtonState();
  const hideGlass = topBarState !== null && !topBarState.isScrolled;

  const resolvedSize = size ?? topBarState?.size ?? GlassTopAppBarDefaults.ButtonSize;
  const resolvedRadius = shape ?? topBarState?.shape ?? resolvedSize / 2;
  const resolvedAlpha = surfaceAlpha * (topBarState?.alpha ?? 1);
  const resolvedFill =
    fill ??
    topBarState?.fill ??
    (resolvedDark ? "rgba(22, 22, 22, 0.55)" : "rgba(255, 255, 255, 0.56)");
  const resolvedStroke =
    stroke !== undefined
      ? stroke
      : topBarState?.stroke !== undefined
        ? topBarState.stroke
        : GlassTopAppBarDefaults.buttonStroke();
  const resolvedShadow =
    shadow !== undefined
      ? shadow
      : topBarState?.shadow !== undefined
        ? topBarState.shadow
        : GlassTopAppBarDefaults.buttonShadow();

  const combinedShadow = [resolvedStroke, resolvedShadow].filter(Boolean).join(", ");

  return (
    <button
      type={type}
      disabled={disabled}
      data-miuix-glass-blur={hideGlass ? undefined : "true"}
      data-miuix-glass-button={hideGlass ? undefined : "true"}
      style={{
        width: resolvedSize,
        height: resolvedSize,
        borderRadius: resolvedRadius,
        opacity: resolvedAlpha < 1 ? resolvedAlpha : undefined,
        ...(hideGlass
          ? {
              backgroundColor: "transparent",
              border: "none",
              boxShadow: "none",
              backdropFilter: "none",
              WebkitBackdropFilter: "none",
            }
          : {
              backgroundColor: resolvedFill,
              boxShadow: combinedShadow || "none",
              backdropFilter: "blur(10px) saturate(160%)",
              WebkitBackdropFilter: "blur(10px) saturate(160%)",
            }),
        ...style,
      }}
      className={cn(
        "miuix-sink inline-flex shrink-0 items-center justify-center rounded-full text-[var(--miuix-on-surface)] transition-[background-color,box-shadow,opacity] duration-200",
        disabled
          ? "opacity-45 cursor-not-allowed"
          : "cursor-pointer active:opacity-60 active:bg-black/10 dark:active:bg-white/[0.14]",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
