import React, { createContext, useContext, useMemo } from "react";
import { cn } from "../utils/cn";

const SquircleEnabledContext = createContext(true);

export const SquircleDefaults = {
  Extension: 1.1,
  ExtensionMin: 1.0,
  ExtensionMax: 2.0,
} as const;

export function SquircleProvider({
  enabled = true,
  children,
}: {
  enabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <SquircleEnabledContext.Provider value={enabled}>
      {children}
    </SquircleEnabledContext.Provider>
  );
}

export function useSquircleEnabled(): boolean {
  return useContext(SquircleEnabledContext);
}

export const isSquircleEnabled = useSquircleEnabled;

/**
 * Generates an SVG path approximating an Apple/HyperOS continuous squircle (superellipse).
 */
export function createSquircleSvgPath(
  width: number,
  height: number,
  cornerRadius: number,
  smoothing = 0.6,
): string {
  if (width <= 0 || height <= 0) return "";
  const maxR = Math.min(width, height) / 2;
  const r = Math.max(0, Math.min(cornerRadius, maxR));
  if (r === 0) return `M0,0 H${width} V${height} H0 Z`;

  const c = r * (1 + smoothing * 0.45);
  const k = r * 0.447715; // cubic handle

  return [
    `M${c},0`,
    `H${width - c}`,
    `C${width - k},0 ${width},${k} ${width},${c}`,
    `V${height - c}`,
    `C${width},${height - k} ${width - k},${height} ${width - c},${height}`,
    `H${c}`,
    `C${k},${height} 0,${height - k} 0,${height - c}`,
    `V${c}`,
    `C0,${k} ${k},0 ${c},0`,
    "Z",
  ].join(" ");
}

export const addSquircleRect = createSquircleSvgPath;

export interface SquircleSurfaceProps {
  cornerRadius?: number;
  smoothing?: number;
  extension?: number;
  color?: string;
  borderColor?: string;
  borderWidth?: number;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export function SquircleSurface({
  cornerRadius = 16,
  smoothing = 0.6,
  color = "var(--miuix-surface-container)",
  borderColor,
  borderWidth = 0,
  className,
  style,
  children,
}: SquircleSurfaceProps) {
  const squircleEnabled = useSquircleEnabled();
  const rootRef = React.useRef<HTMLDivElement>(null);
  const [size, setSize] = React.useState<{ w: number; h: number }>({ w: 0, h: 0 });

  React.useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el || !squircleEnabled) return;
    const measure = () => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      setSize((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [squircleEnabled]);

  const clipPath = useMemo(() => {
    if (!squircleEnabled || size.w <= 0 || size.h <= 0) return undefined;
    const path = createSquircleSvgPath(size.w, size.h, cornerRadius, smoothing);
    return path ? `path('${path}')` : undefined;
  }, [squircleEnabled, size.w, size.h, cornerRadius, smoothing]);

  const borderPath = useMemo(() => {
    if (!squircleEnabled || borderWidth <= 0 || size.w <= 0 || size.h <= 0) return "";
    const inset = borderWidth / 2;
    const innerW = Math.max(0, size.w - borderWidth);
    const innerH = Math.max(0, size.h - borderWidth);
    if (innerW <= 0 || innerH <= 0) return "";
    const raw = createSquircleSvgPath(innerW, innerH, Math.max(0, cornerRadius - inset), smoothing);
    return raw;
  }, [squircleEnabled, borderWidth, size.w, size.h, cornerRadius, smoothing]);

  return (
    <div
      ref={rootRef}
      style={{
        position: "relative",
        backgroundColor: color,
        borderRadius: cornerRadius,
        border:
          !squircleEnabled && borderWidth > 0
            ? `${borderWidth}px solid ${borderColor ?? "var(--miuix-outline)"}`
            : undefined,
        clipPath,
        WebkitClipPath: clipPath,
        ...style,
      }}
      className={cn("overflow-hidden", className)}
    >
      {children}
      {squircleEnabled && borderWidth > 0 && borderPath ? (
        <svg
          aria-hidden="true"
          width={size.w}
          height={size.h}
          viewBox={`0 0 ${size.w} ${size.h}`}
          className="pointer-events-none absolute inset-0"
        >
          <path
            d={borderPath}
            transform={`translate(${borderWidth / 2}, ${borderWidth / 2})`}
            fill="none"
            stroke={borderColor ?? "var(--miuix-outline)"}
            strokeWidth={borderWidth}
          />
        </svg>
      ) : null}
    </div>
  );
}
