import React, { createContext, useCallback, useContext, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  createSquircleRectSvgPath,
  resolveLogicalCorners,
  sanitizeExtension,
  SquircleDefaults,
  type SquirclePhysicalRadii,
} from "./SquirclePath";

export const SquircleEnabledContext = createContext(true);

export function SquircleProvider({
  enabled = true,
  children,
}: {
  enabled?: boolean;
  children: React.ReactNode;
}) {
  return React.createElement(
    SquircleEnabledContext.Provider,
    { value: enabled },
    children,
  );
}

export function useSquircleEnabled(): boolean {
  return useContext(SquircleEnabledContext);
}

/** @deprecated Prefer `useSquircleEnabled()` to satisfy React Rules of Hooks lint rules. */
export const isSquircleEnabled = useSquircleEnabled;

export interface UseSquircleGeometryOptions<T extends HTMLElement = HTMLDivElement> {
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
  enabled?: boolean;
  externalRef?: React.Ref<T>;
}

export interface SquircleGeometryResult<T extends HTMLElement = HTMLDivElement> {
  ref: React.RefCallback<T>;
  width: number;
  height: number;
  path: string;
  clipPath: string | undefined;
  cssBorderRadius: string | number;
  isRtl: boolean;
  isSquircleActive: boolean;
}

function roundQuarter(v: number): number {
  return Math.round(v * 4) / 4;
}

function resolveRawCorners(options: UseSquircleGeometryOptions<any>, isRtl: boolean): SquirclePhysicalRadii {
  const base = options.cornerRadius ?? 0;
  if (
    options.absolute ||
    options.topLeft !== undefined ||
    options.topRight !== undefined ||
    options.bottomRight !== undefined ||
    options.bottomLeft !== undefined
  ) {
    return {
      topLeft: options.topLeft ?? base,
      topRight: options.topRight ?? base,
      bottomRight: options.bottomRight ?? base,
      bottomLeft: options.bottomLeft ?? base,
    };
  }
  return resolveLogicalCorners(
    options.topStart ?? base,
    options.topEnd ?? base,
    options.bottomEnd ?? base,
    options.bottomStart ?? base,
    isRtl,
  );
}

function formatCssBorderRadius(c: SquirclePhysicalRadii): string | number {
  if (c.topLeft === c.topRight && c.topRight === c.bottomRight && c.bottomRight === c.bottomLeft) {
    return c.topLeft;
  }
  return `${c.topLeft}px ${c.topRight}px ${c.bottomRight}px ${c.bottomLeft}px`;
}

export function useSquircleGeometry<T extends HTMLElement = HTMLDivElement>(
  options: UseSquircleGeometryOptions<T>,
): SquircleGeometryResult<T> {
  const contextEnabled = useSquircleEnabled();
  const isEnabled = contextEnabled && options.enabled !== false;
  const extension = sanitizeExtension(options.extension ?? SquircleDefaults.Extension);
  const elRef = useRef<T | null>(null);
  const externalRef = options.externalRef;

  const [measured, setMeasured] = useState<{ w: number; h: number; rtl: boolean }>({
    w: 0,
    h: 0,
    rtl: false,
  });

  const setRef = useCallback(
    (node: T | null) => {
      elRef.current = node;
      if (typeof externalRef === "function") {
        externalRef(node);
      } else if (externalRef && typeof externalRef === "object") {
        (externalRef as React.MutableRefObject<T | null>).current = node;
      }
    },
    [externalRef],
  );

  const corners = resolveRawCorners(options, measured.rtl);
  const hasAnyRadius =
    corners.topLeft > 0 ||
    corners.topRight > 0 ||
    corners.bottomRight > 0 ||
    corners.bottomLeft > 0;
  const shouldObserve = isEnabled && hasAnyRadius && extension > 1;

  useLayoutEffect(() => {
    const el = elRef.current;
    if (!el || !shouldObserve) return;
    const measure = (box?: ResizeObserverSize) => {
      // Clip paths use local dimensions, before ancestor scale animations.
      const w = roundQuarter(box?.inlineSize ?? el.offsetWidth);
      const h = roundQuarter(box?.blockSize ?? el.offsetHeight);
      const rtl =
        !options.absolute &&
        typeof window !== "undefined" &&
        window.getComputedStyle(el).direction === "rtl";
      setMeasured((prev) =>
        prev.w === w && prev.h === h && prev.rtl === rtl ? prev : { w, h, rtl },
      );
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([entry]) => measure(entry.borderBoxSize?.[0]));
    ro.observe(el, { box: "border-box" });
    return () => ro.disconnect();
  }, [shouldObserve, options.absolute]);

  const cssBorderRadius = formatCssBorderRadius(corners);

  const computed = useMemo(() => {
    if (!shouldObserve || measured.w <= 0 || measured.h <= 0) {
      return { path: "", clipPath: undefined as string | undefined };
    }
    const halfMin = Math.min(measured.w, measured.h) * 0.5;
    const isPureCircle =
      Math.abs(measured.w - measured.h) <= 0.5 &&
      corners.topLeft >= halfMin &&
      corners.topRight >= halfMin &&
      corners.bottomRight >= halfMin &&
      corners.bottomLeft >= halfMin;
    if (isPureCircle) {
      return { path: "", clipPath: undefined as string | undefined };
    }
    const path = createSquircleRectSvgPath(
      measured.w,
      measured.h,
      corners.topLeft,
      corners.topRight,
      corners.bottomRight,
      corners.bottomLeft,
      extension,
      true,
    );
    return {
      path,
      clipPath: path ? `path('${path}')` : undefined,
    };
  }, [
    shouldObserve,
    measured.w,
    measured.h,
    corners.topLeft,
    corners.topRight,
    corners.bottomRight,
    corners.bottomLeft,
    extension,
  ]);

  return {
    ref: setRef,
    width: measured.w,
    height: measured.h,
    path: computed.path,
    clipPath: computed.clipPath,
    cssBorderRadius,
    isRtl: measured.rtl,
    isSquircleActive: Boolean(computed.clipPath),
  };
}

export interface SquircleClipResult<T extends HTMLElement = HTMLDivElement> {
  ref: React.RefCallback<T>;
  clipPath: string | undefined;
  style: React.CSSProperties;
}

export function useSquircleClip<T extends HTMLElement = HTMLDivElement>(
  options: UseSquircleGeometryOptions<T>,
): SquircleClipResult<T> {
  const geo = useSquircleGeometry<T>(options);
  const style = useMemo<React.CSSProperties>(
    () => ({
      borderRadius: geo.cssBorderRadius,
      clipPath: geo.clipPath,
      WebkitClipPath: geo.clipPath,
    }),
    [geo.cssBorderRadius, geo.clipPath],
  );
  return {
    ref: geo.ref,
    clipPath: geo.clipPath,
    style,
  };
}
