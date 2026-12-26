import React, { useEffect, useRef, useState } from "react";
import {
  GlassShadowsCss,
  resolveGlassEdgeStroke,
  resolveGlassMaterialStyle,
  scaleGlassShadow,
  type GlassMaterialVariant,
} from "../material/GlassMaterials";
import { useMiuixTheme } from "../theme/MiuixTheme";
import { cn } from "../utils/cn";
import { GlassTopAppBarDefaults, useGlassTopAppBarButtonState } from "./GlassTopAppBar";

export interface GlassIconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: number;
  surfaceAlpha?: number;
  shape?: number;
  fill?: string;
  material?: GlassMaterialVariant;
  stroke?: string | null;
  shadow?: string | null;
  inheritTopBarMaterial?: boolean;
}

export function GlassIconButton({
  size,
  surfaceAlpha = 1,
  shape,
  fill,
  material,
  stroke,
  shadow,
  inheritTopBarMaterial = true,
  disabled = false,
  className,
  children,
  style,
  type = "button",
  onPointerDown,
  onPointerUp,
  onPointerCancel,
  onPointerLeave,
  ...rest
}: GlassIconButtonProps) {
  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  const topBarState = useGlassTopAppBarButtonState();
  const [pressed, setPressed] = useState(false);
  const releaseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (releaseTimerRef.current) clearTimeout(releaseTimerRef.current);
    };
  }, []);

  const inheritedState = inheritTopBarMaterial ? topBarState : null;
  const pillProgress = inheritedState ? Math.max(0, Math.min(1, inheritedState.progress)) : 1;
  const showPill = pillProgress > 0.001 && surfaceAlpha > 0;

  const resolvedSize = size ?? inheritedState?.size ?? GlassTopAppBarDefaults.ButtonSize;
  const resolvedRadius = shape ?? inheritedState?.shape ?? resolvedSize / 2;
  const resolvedAlpha = surfaceAlpha * (inheritedState?.alpha ?? 1);
  const effectiveAlpha = resolvedAlpha * pillProgress;
  const resolvedMaterial = material ?? inheritedState?.material;
  const mat = resolveGlassMaterialStyle(resolvedMaterial, {
    resolvedDark,
    isDynamicColor,
    alpha: effectiveAlpha,
    defaultPreset: "puredThin",
  });
  const resolvedStroke =
    stroke !== undefined
      ? stroke
      : inheritedState?.stroke !== undefined && surfaceAlpha === 1
        ? inheritedState.stroke
        : resolveGlassEdgeStroke("small", resolvedDark, effectiveAlpha);
  const resolvedShadowBase =
    shadow !== undefined
      ? shadow
      : inheritedState?.shadow !== undefined
        ? inheritedState.shadow
        : GlassShadowsCss.Regular;
  const resolvedShadow = scaleGlassShadow(resolvedShadowBase, effectiveAlpha);
  const combinedShadow = [
    resolvedStroke && resolvedStroke !== "none" ? resolvedStroke : undefined,
    resolvedShadow,
  ]
    .filter(Boolean)
    .join(", ");

  const pressTint = resolvedDark ? "rgba(255, 255, 255, 0.14)" : "rgba(0, 0, 0, 0.10)";

  const handlePressStart: React.PointerEventHandler<HTMLButtonElement> = (e) => {
    if (!disabled) {
      if (releaseTimerRef.current) {
        clearTimeout(releaseTimerRef.current);
        releaseTimerRef.current = null;
      }
      setPressed(true);
    }
    onPointerDown?.(e);
  };

  const handlePressEnd = () => {
    if (releaseTimerRef.current) clearTimeout(releaseTimerRef.current);
    releaseTimerRef.current = setTimeout(() => {
      releaseTimerRef.current = null;
      setPressed(false);
    }, 200);
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onPointerDown={handlePressStart}
      onPointerUp={(e) => {
        handlePressEnd();
        onPointerUp?.(e);
      }}
      onPointerCancel={(e) => {
        handlePressEnd();
        onPointerCancel?.(e);
      }}
      onPointerLeave={(e) => {
        handlePressEnd();
        onPointerLeave?.(e);
      }}
      style={{
        width: resolvedSize,
        height: resolvedSize,
        borderRadius: resolvedRadius,
        ...style,
      }}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center rounded-full text-[var(--miuix-on-surface)]",
        disabled ? "opacity-45 cursor-not-allowed" : "cursor-pointer",
        className,
      )}
      {...rest}
    >
      {/* Dedicated glass underlay so children never fade and button is not a Backdrop Root. */}
      {showPill ? (
        <span
          aria-hidden="true"
          data-miuix-glass-blur="true"
          data-miuix-glass-button="true"
          style={
            {
              borderRadius: resolvedRadius,
              backgroundColor: mat.backgroundColor,
              boxShadow: combinedShadow || "none",
              backdropFilter: mat.backdropFilter,
              WebkitBackdropFilter: mat.backdropFilter,
              ...(fill ? { "--miuix-glass-btn-fallback": fill } : {}),
            } as React.CSSProperties
          }
          className="pointer-events-none absolute inset-0"
        />
      ) : null}
      {/* MiuixIndication press overlay */}
      <span
        aria-hidden="true"
        style={{
          borderRadius: resolvedRadius,
          backgroundColor: pressTint,
          opacity: pressed && !disabled ? 1 : 0,
          transition: pressed ? "opacity 150ms ease-out" : "opacity 300ms ease-out",
        }}
        className="pointer-events-none absolute inset-0"
      />
      <span className="relative z-10 inline-flex items-center justify-center">{children}</span>
    </button>
  );
}
