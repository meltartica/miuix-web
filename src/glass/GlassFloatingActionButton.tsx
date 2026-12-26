import React, { useEffect, useRef, useState } from "react";
import { useFolmeSpring } from "../anim/folmeSpring";
import {
  GlassShadowsCss,
  resolveGlassEdgeStroke,
  resolveGlassMaterialStyle,
  scaleGlassShadow,
  type GlassMaterialVariant,
} from "../material/GlassMaterials";
import { useMiuixTheme } from "../theme/MiuixTheme";
import { cn } from "../utils/cn";
import { GlassMotion } from "./GlassMotion";

export const GlassFloatingActionButtonDefaults = {
  Size: 56,
  fill: () => "var(--miuix-primary)",
  stroke: (isDark = true, alpha = 1) => resolveGlassEdgeStroke("small", isDark, alpha),
  shadow: () => GlassShadowsCss.Regular,
};

export interface GlassFloatingActionButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: number;
  surfaceAlpha?: number;
  shape?: number;
  material?: GlassMaterialVariant;
  fill?: string;
  stroke?: string | null;
  shadow?: string | null;
}

export function GlassFloatingActionButton({
  size = GlassFloatingActionButtonDefaults.Size,
  surfaceAlpha = 1,
  shape,
  material,
  fill,
  stroke,
  shadow,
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
}: GlassFloatingActionButtonProps) {
  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  const [pressed, setPressed] = useState(false);
  const [tintPressed, setTintPressed] = useState(false);
  const releaseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (releaseTimerRef.current) clearTimeout(releaseTimerRef.current);
    };
  }, []);

  const scale = useFolmeSpring(
    pressed && !disabled ? 0.9 : 1,
    pressed ? GlassMotion.springOf(1, 0.15) : GlassMotion.springOf(1, 0.3),
  );

  const mat = resolveGlassMaterialStyle(material, {
    resolvedDark,
    isDynamicColor,
    alpha: surfaceAlpha,
    defaultPreset: "puredThin",
  });
  const resolvedBg = material
    ? mat.backgroundColor
    : `color-mix(in srgb, ${fill ?? GlassFloatingActionButtonDefaults.fill()} ${Math.round(92 * Math.max(0, Math.min(1, surfaceAlpha)))}%, transparent)`;
  const resolvedStroke =
    stroke === null
      ? undefined
      : (stroke ?? GlassFloatingActionButtonDefaults.stroke(resolvedDark, surfaceAlpha));
  const resolvedShadow =
    shadow === null
      ? undefined
      : scaleGlassShadow(shadow ?? GlassFloatingActionButtonDefaults.shadow(), surfaceAlpha);
  const combinedShadow = [resolvedStroke !== "none" ? resolvedStroke : undefined, resolvedShadow]
    .filter(Boolean)
    .join(", ");

  const pressTint = resolvedDark ? "rgba(255, 255, 255, 0.14)" : "rgba(0, 0, 0, 0.10)";
  const radius = shape ?? size / 2;

  const startPress: React.PointerEventHandler<HTMLButtonElement> = (e) => {
    if (!disabled) {
      if (releaseTimerRef.current) {
        clearTimeout(releaseTimerRef.current);
        releaseTimerRef.current = null;
      }
      setPressed(true);
      setTintPressed(true);
    }
    onPointerDown?.(e);
  };

  const endPress = () => {
    setPressed(false);
    if (releaseTimerRef.current) clearTimeout(releaseTimerRef.current);
    releaseTimerRef.current = setTimeout(() => {
      releaseTimerRef.current = null;
      setTintPressed(false);
    }, 200);
  };

  return (
    <button
      type={type}
      disabled={disabled}
      data-miuix-glass-fab="true"
      data-miuix-glass-blur="true"
      onPointerDown={startPress}
      onPointerUp={(e) => {
        endPress();
        onPointerUp?.(e);
      }}
      onPointerCancel={(e) => {
        endPress();
        onPointerCancel?.(e);
      }}
      onPointerLeave={(e) => {
        endPress();
        onPointerLeave?.(e);
      }}
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        backgroundColor: resolvedBg,
        backdropFilter: mat.backdropFilter,
        WebkitBackdropFilter: mat.backdropFilter,
        boxShadow: combinedShadow || "none",
        transform: scale !== 1 ? `scale(${scale.toFixed(4)})` : undefined,
        ...style,
      }}
      className={cn(
        "relative inline-flex items-center justify-center overflow-hidden rounded-full text-[var(--miuix-on-primary)]",
        disabled ? "opacity-45 cursor-not-allowed" : "cursor-pointer",
        className,
      )}
      {...rest}
    >
      <span
        aria-hidden="true"
        style={{
          borderRadius: radius,
          backgroundColor: pressTint,
          opacity: tintPressed && !disabled ? 1 : 0,
          transition: tintPressed ? "opacity 150ms ease-out" : "opacity 300ms ease-out",
        }}
        className="pointer-events-none absolute inset-0"
      />
      <span className="relative z-10 inline-flex items-center justify-center">{children}</span>
    </button>
  );
}
