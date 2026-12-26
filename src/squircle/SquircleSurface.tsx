import React, { useId, useMemo } from "react";
import { cn } from "../utils/cn";
import {
  addSquircleRect,
  addSquircleRectToContext,
  createSquircleRectSvgPath,
  createSquircleSvgPath,
  SquircleDefaults,
} from "./SquirclePath";
import {
  isSquircleEnabled,
  SquircleEnabledContext,
  SquircleProvider,
  useSquircleClip,
  useSquircleEnabled,
  useSquircleGeometry,
} from "./useSquircle";

export {
  addSquircleRect,
  addSquircleRectToContext,
  createSquircleRectSvgPath,
  createSquircleSvgPath,
  isSquircleEnabled,
  SquircleDefaults,
  SquircleEnabledContext,
  SquircleProvider,
  useSquircleClip,
  useSquircleEnabled,
  useSquircleGeometry,
};

export interface SquircleCornerProps {
  cornerRadius?: number;
  topStart?: number;
  topEnd?: number;
  bottomEnd?: number;
  bottomStart?: number;
  topLeft?: number;
  topRight?: number;
  bottomRight?: number;
  bottomLeft?: number;
  absolute?: boolean;
  extension?: number;
  /** @deprecated Ignored; upstream `SquirclePath` derives exact smoothing from `extension`. */
  smoothing?: number;
}

export interface SquircleSurfaceProps
  extends SquircleCornerProps,
    Omit<React.HTMLAttributes<HTMLDivElement>, "color"> {
  color?: string;
  borderColor?: string;
  borderWidth?: number;
  clip?: boolean;
}

function mergeBoxShadow(base: string | undefined, extra: string | undefined): string | undefined {
  if (!extra) return base;
  if (!base || base === "none") return extra;
  return `${base}, ${extra}`;
}

/**
 * Fill + clip (+ optional inner stroke) behind a continuous squircle silhouette.
 * Inner stroke is clipped to the outer squircle outline with `strokeWidth = 2 * borderWidth`
 * and rendered behind `{children}` to match upstream `SquircleBorder.kt` with zero layout shift.
 */
export const SquircleSurface = React.forwardRef<HTMLDivElement, SquircleSurfaceProps>(
  function SquircleSurface(
    {
      cornerRadius = 16,
      topStart,
      topEnd,
      bottomEnd,
      bottomStart,
      topLeft,
      topRight,
      bottomRight,
      bottomLeft,
      absolute = false,
      extension = SquircleDefaults.Extension,
      smoothing: _smoothing,
      color = "var(--miuix-surface-container)",
      borderColor,
      borderWidth = 0,
      clip = true,
      className,
      style,
      children,
      ...rest
    },
    ref,
  ) {
    const squircleEnabled = useSquircleEnabled();
    const rawClipId = useId();
    const clipId = `miuix-sq-clip-${rawClipId.replace(/:/g, "")}`;

    const geo = useSquircleGeometry<HTMLDivElement>({
      cornerRadius,
      topStart,
      topEnd,
      bottomEnd,
      bottomStart,
      topLeft,
      topRight,
      bottomRight,
      bottomLeft,
      absolute,
      extension,
      externalRef: ref,
    });

    const resolvedBorderColor = borderColor ?? "var(--miuix-outline)";
    const hasSvgBorder = squircleEnabled && borderWidth > 0 && Boolean(geo.path);
    const hasFallbackBorder = !squircleEnabled && borderWidth > 0;
    const fallbackShadow = hasFallbackBorder
      ? `inset 0 0 0 ${borderWidth}px ${resolvedBorderColor}`
      : undefined;

    const mergedStyle = useMemo<React.CSSProperties>(
      () => ({
        position: "relative",
        backgroundColor: color,
        borderRadius: geo.cssBorderRadius,
        clipPath: clip ? geo.clipPath : undefined,
        WebkitClipPath: clip ? geo.clipPath : undefined,
        ...style,
        boxShadow: mergeBoxShadow(style?.boxShadow, fallbackShadow),
      }),
      [color, geo.cssBorderRadius, geo.clipPath, clip, style, fallbackShadow],
    );

    return (
      <div
        ref={geo.ref}
        style={mergedStyle}
        className={cn(clip && "overflow-hidden", className)}
        {...rest}
      >
        {hasSvgBorder ? (
          <svg
            aria-hidden="true"
            width={geo.width}
            height={geo.height}
            viewBox={`0 0 ${geo.width} ${geo.height}`}
            className="pointer-events-none absolute inset-0"
            style={{ zIndex: 0 }}
          >
            <defs>
              <clipPath id={clipId}>
                <path d={geo.path} />
              </clipPath>
            </defs>
            <path
              d={geo.path}
              clipPath={`url(#${clipId})`}
              fill="none"
              stroke={resolvedBorderColor}
              strokeWidth={borderWidth * 2}
            />
          </svg>
        ) : null}
        {children}
      </div>
    );
  },
);

export interface SquircleBackgroundProps
  extends SquircleCornerProps,
    Omit<React.HTMLAttributes<HTMLDivElement>, "color"> {
  color?: string;
}

/**
 * Non-clipping squircle fill — mirrors `Modifier.squircleBackground`.
 * Descendants are NOT clipped; the background is painted as an SVG path behind children.
 */
export const SquircleBackground = React.forwardRef<HTMLDivElement, SquircleBackgroundProps>(
  function SquircleBackground(
    {
      cornerRadius = 16,
      topStart,
      topEnd,
      bottomEnd,
      bottomStart,
      topLeft,
      topRight,
      bottomRight,
      bottomLeft,
      absolute = false,
      extension = SquircleDefaults.Extension,
      smoothing: _smoothing,
      color = "var(--miuix-surface-container)",
      className,
      style,
      children,
      ...rest
    },
    ref,
  ) {
    const squircleEnabled = useSquircleEnabled();
    const geo = useSquircleGeometry<HTMLDivElement>({
      cornerRadius,
      topStart,
      topEnd,
      bottomEnd,
      bottomStart,
      topLeft,
      topRight,
      bottomRight,
      bottomLeft,
      absolute,
      extension,
      externalRef: ref,
    });

    const useSvgFill = squircleEnabled && Boolean(geo.path);

    return (
      <div
        ref={geo.ref}
        style={{
          position: "relative",
          backgroundColor: useSvgFill ? undefined : color,
          borderRadius: useSvgFill ? undefined : geo.cssBorderRadius,
          ...style,
        }}
        className={className}
        {...rest}
      >
        {useSvgFill ? (
          <svg
            aria-hidden="true"
            width={geo.width}
            height={geo.height}
            viewBox={`0 0 ${geo.width} ${geo.height}`}
            className="pointer-events-none absolute inset-0"
            style={{ zIndex: 0 }}
          >
            <path d={geo.path} fill={color} />
          </svg>
        ) : null}
        {children}
      </div>
    );
  },
);

/** Clip-only squircle wrapper — mirrors `Modifier.squircleClip`. */
export const SquircleClip = React.forwardRef<
  HTMLDivElement,
  Omit<SquircleSurfaceProps, "color">
>(function SquircleClip(props, ref) {
  return <SquircleSurface ref={ref} color="transparent" {...props} />;
});

export interface SquircleBorderProps extends SquircleCornerProps {
  /** Direct stroke width in px, or a getter for deferred reads. */
  width: number | (() => number);
  /** Direct stroke color, or a getter for deferred reads. */
  color: string | (() => string);
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Standalone inner-stroke overlay matching upstream `Modifier.squircleBorder`.
 * Place inside a `position: relative` container.
 */
export function SquircleBorder({
  width,
  color,
  cornerRadius = 16,
  topStart,
  topEnd,
  bottomEnd,
  bottomStart,
  topLeft,
  topRight,
  bottomRight,
  bottomLeft,
  absolute = false,
  extension = SquircleDefaults.Extension,
  className,
  style,
}: SquircleBorderProps) {
  const squircleEnabled = useSquircleEnabled();
  const rawClipId = useId();
  const clipId = `miuix-sq-bdr-${rawClipId.replace(/:/g, "")}`;
  const resolvedWidth = typeof width === "function" ? width() : width;
  const resolvedColor = typeof color === "function" ? color() : color;

  const geo = useSquircleGeometry<HTMLDivElement>({
    cornerRadius,
    topStart,
    topEnd,
    bottomEnd,
    bottomStart,
    topLeft,
    topRight,
    bottomRight,
    bottomLeft,
    absolute,
    extension,
  });

  if (!(resolvedWidth > 0)) return null;

  if (!squircleEnabled || !geo.path) {
    return (
      <div
        ref={geo.ref}
        aria-hidden="true"
        className={cn("pointer-events-none absolute inset-0", className)}
        style={{
          borderRadius: geo.cssBorderRadius,
          boxShadow: `inset 0 0 0 ${resolvedWidth}px ${resolvedColor}`,
          ...style,
        }}
      />
    );
  }

  return (
    <div
      ref={geo.ref}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0", className)}
      style={style}
    >
      <svg
        width={geo.width}
        height={geo.height}
        viewBox={`0 0 ${geo.width} ${geo.height}`}
        className="block h-full w-full"
      >
        <defs>
          <clipPath id={clipId}>
            <path d={geo.path} />
          </clipPath>
        </defs>
        <path
          d={geo.path}
          clipPath={`url(#${clipId})`}
          fill="none"
          stroke={resolvedColor}
          strokeWidth={resolvedWidth * 2}
        />
      </svg>
    </div>
  );
}

/** Physical-corner variant of `SquircleBackground` (never flipped by RTL). */
export const AbsoluteSquircleBackground = React.forwardRef<
  HTMLDivElement,
  Omit<SquircleBackgroundProps, "absolute">
>(function AbsoluteSquircleBackground(props, ref) {
  return <SquircleBackground ref={ref} absolute {...props} />;
});

/** Physical-corner variant of `SquircleClip` (never flipped by RTL). */
export const AbsoluteSquircleClip = React.forwardRef<
  HTMLDivElement,
  Omit<SquircleSurfaceProps, "color" | "absolute">
>(function AbsoluteSquircleClip(props, ref) {
  return <SquircleClip ref={ref} absolute {...props} />;
});

/** Physical-corner variant of `SquircleSurface` (never flipped by RTL). */
export const AbsoluteSquircleSurface = React.forwardRef<
  HTMLDivElement,
  Omit<SquircleSurfaceProps, "absolute">
>(function AbsoluteSquircleSurface(props, ref) {
  return <SquircleSurface ref={ref} absolute {...props} />;
});
