import React, { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { SymbolIcon } from "../icons/SymbolIcon";
import { Close1 } from "../icons/symbols/Close1";
import { Search } from "../icons/symbols/Search";
import { SearchBoxClear } from "../icons/symbols/SearchBoxClear";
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

export const GlassSearchOverlayDefaults = {
  BarHeight: 44,
  HorizontalPadding: 12,
  VerticalPadding: 4,
  ProgressiveBlurOverhang: 18,
} as const;

// Incremental Gaussian bands tuned for upstream ProgressiveBlurRadius = 20dp smoothstep ramp.
const SEARCH_HEADER_BLUR_BANDS = [
  { blur: 0.85, solid: 66, end: 100 },
  { blur: 1.55, solid: 46, end: 78 },
  { blur: 2.55, solid: 28, end: 55 },
  { blur: 3.85, solid: 12, end: 34 },
  { blur: 6.8, solid: 0, end: 18 },
] as const;

// Exact SearchModeEasing from GlassSearchOverlay.kt (omega = 2*PI / 0.75, dampingRatio = 0.98)
const OMEGA = (2 * Math.PI) / 0.75;
const STIFFNESS = OMEGA * OMEGA;
const DAMPING = 0.98 * 2 * OMEGA;
const DECAY = -DAMPING / 2;
const FREQ = Math.sqrt(-(DAMPING * DAMPING - STIFFNESS * 4)) / 2;
const SINE_COEFF = DECAY / FREQ;

function searchModeEasing(t: number): number {
  const f = Math.max(0, Math.min(1, t));
  if (f === 0 || f === 1) return f;
  return 1 + Math.exp(DECAY * f) * (-Math.cos(FREQ * f) + SINE_COEFF * Math.sin(FREQ * f));
}

function cubicBezier(p1x: number, p1y: number, p2x: number, p2y: number): (x: number) => number {
  const sampleX = (t: number) => ((1 - 3 * p2x + 3 * p1x) * t + (3 * p2x - 6 * p1x)) * t * t + 3 * p1x * t;
  const sampleY = (t: number) => ((1 - 3 * p2y + 3 * p1y) * t + (3 * p2y - 6 * p1y)) * t * t + 3 * p1y * t;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 12; i++) {
      const mid = (lo + hi) * 0.5;
      if (sampleX(mid) < x) lo = mid;
      else hi = mid;
    }
    return sampleY((lo + hi) * 0.5);
  };
}

const linear = (t: number) => t;
const searchAlphaEnter = cubicBezier(0, 0, 0.67, 1);
const searchAlphaExit = cubicBezier(0.26, 0, 0.6, 0.2);

function useTween(
  target: number,
  enterMs: number,
  enterDelayMs: number,
  exitMs: number,
  exitDelayMs: number,
  easing: (t: number) => number,
  exitEasing?: (t: number) => number,
): number {
  const [value, setValue] = useState(target);
  const valRef = useRef(target);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const entering = target > valRef.current;
    const duration = entering ? enterMs : exitMs;
    const delay = entering ? enterDelayMs : exitDelayMs;
    const activeEasing = entering ? easing : (exitEasing ?? easing);
    const startVal = valRef.current;
    if (startVal === target) return;

    let startTime: number | null = null;
    let rafId = 0;

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      if (elapsed < delay) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      const raw = duration <= 0 ? 1 : Math.min(1, (elapsed - delay) / duration);
      const next = startVal + (target - startVal) * activeEasing(raw);
      valRef.current = next;
      setValue(next);
      if (raw < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, enterMs, enterDelayMs, exitMs, exitDelayMs, easing, exitEasing]);

  return value;
}

/**
 * Mirrors `rememberGlassSearchBarAlpha` in `GlassSearchOverlay.kt`:
 * fades the Scaffold content in sync with the top bar while entering search mode.
 */
export function useGlassSearchBarAlpha(expanded: boolean): number {
  return useTween(expanded ? 0 : 1, 150, 0, 150, 0, searchAlphaExit, searchAlphaEnter);
}

/**
 * Mirrors `glassSearchBarTransition` + `rememberGlassSearchBarAlpha` in `GlassSearchOverlay.kt`:
 * fades, shrinks to 0.9, and blurs the TopAppBar while entering search mode.
 */
export function useGlassSearchBarTransition(expanded: boolean): {
  opacity: number;
  scale: number;
  blurPx: number;
  active: boolean;
} {
  const scale = useTween(expanded ? 0.9 : 1, 400, 0, 400, 0, searchModeEasing);
  const opacity = useTween(expanded ? 0 : 1, 150, 0, 150, 0, searchAlphaExit, searchAlphaEnter);
  const blurPx = useTween(expanded ? 16 : 0, 150, 0, 120, 0, linear);
  const active = expanded || opacity < 0.999 || scale < 0.999 || blurPx > 0.1;
  return { opacity, scale, blurPx, active };
}

export interface GlassSearchOverlayProps {
  query?: string;
  onQueryChange?: (query: string) => void;
  placeholder?: string;
  label?: string;
  expanded?: boolean;
  show?: boolean;
  onDismissRequest?: () => void;
  onCancel?: () => void;
  material?: GlassMaterialVariant;
  stroke?: string | null;
  shadow?: string | null;
  alpha?: number;
  blurEnabled?: boolean;
  /** Portal into `document.body` (`fixed inset-0 z-[120]`). Defaults to `false` (in-place or `container`). */
  portal?: boolean;
  /** Optional pane container element to portal into (`absolute inset-0 z-30`), scoping the overlay to that pane. */
  container?: HTMLElement | null;
  /** Additional top padding in px (e.g. collapsed rail top inset). */
  searchTopPadding?: number;
  /** Result scroll distance in px before pills transition from solid fill to frosted glass. */
  scrollMaterialThreshold?: number;
  children?: ReactNode | ((query: string) => ReactNode);
  className?: string;
  style?: CSSProperties;
}

export function GlassSearchOverlay({
  query: controlledQuery,
  onQueryChange,
  placeholder,
  label = "Search",
  expanded,
  show,
  onDismissRequest,
  onCancel,
  material,
  stroke,
  shadow,
  alpha = 1,
  blurEnabled = true,
  portal = false,
  container,
  searchTopPadding = 0,
  scrollMaterialThreshold,
  children,
  className,
  style,
}: GlassSearchOverlayProps) {
  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  const [internalQuery, setInternalQuery] = useState("");
  const [scrollTop, setScrollTop] = useState(0);
  const [clearPressed, setClearPressed] = useState(false);

  const isExpanded = show ?? expanded ?? true;
  const handleDismiss = onDismissRequest ?? onCancel;
  const hasDismiss = Boolean(handleDismiss);
  const handleDismissRef = useRef(handleDismiss);
  handleDismissRef.current = handleDismiss;

  const progress = useTween(isExpanded ? 1 : 0, 400, 0, 400, 0, searchModeEasing);
  const cancelAlpha = useTween(isExpanded ? 1 : 0, 150, 100, 150, 0, linear);
  const headerBandProgress = useTween(
    scrollTop > 0.5 ? 1 : 0,
    GlassMotion.headerBandFadeMs,
    0,
    GlassMotion.headerBandFadeMs,
    0,
    linear,
  );
  const hasScrollThreshold = typeof scrollMaterialThreshold === "number";
  const pillMaterialProgress = useTween(
    !hasScrollThreshold || scrollTop > scrollMaterialThreshold ? 1 : 0,
    450,
    0,
    450,
    0,
    linear,
  );
  const active = isExpanded || progress > 1 / 255;

  const inputRef = useRef<HTMLInputElement>(null);
  const query = controlledQuery ?? internalQuery;
  const handleQueryChange = onQueryChange ?? setInternalQuery;
  const handleQueryChangeRef = useRef(handleQueryChange);
  handleQueryChangeRef.current = handleQueryChange;

  useEffect(() => {
    if (!hasDismiss) return;
    handleQueryChangeRef.current("");
    if (isExpanded) {
      setScrollTop(0);
      const raf = requestAnimationFrame(() => inputRef.current?.focus());
      return () => cancelAnimationFrame(raf);
    } else {
      inputRef.current?.blur();
    }
  }, [isExpanded, hasDismiss]);

  useEffect(() => {
    if (!isExpanded || !hasDismiss) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleDismissRef.current?.();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isExpanded, hasDismiss]);

  if (!active) return null;

  const resolvedPlaceholder = placeholder ?? label;
  const effectiveGlassAlpha = hasScrollThreshold ? alpha * pillMaterialProgress : alpha;
  const mat = resolveGlassMaterialStyle(material, {
    resolvedDark,
    isDynamicColor,
    alpha: effectiveGlassAlpha,
    defaultPreset: "puredThin",
  });
  const resolvedStroke =
    stroke === null
      ? undefined
      : (stroke ?? resolveGlassEdgeStroke("middle", resolvedDark, effectiveGlassAlpha));
  const resolvedShadow =
    shadow === null
      ? undefined
      : scaleGlassShadow(shadow ?? GlassShadowsCss.Float, effectiveGlassAlpha);
  const combinedShadow = [
    resolvedStroke && resolvedStroke !== "none" ? resolvedStroke : undefined,
    resolvedShadow,
  ]
    .filter(Boolean)
    .join(", ");

  const useGlassPill = blurEnabled && (!hasScrollThreshold || pillMaterialProgress > 0.001);
  const pillStyle: CSSProperties = useGlassPill
    ? {
        backgroundColor: hasScrollThreshold
          ? `color-mix(in srgb, ${mat.backgroundColor} ${Math.round(pillMaterialProgress * 100)}%, var(--miuix-surface-container-high))`
          : mat.backgroundColor,
        backdropFilter: mat.backdropFilter,
        WebkitBackdropFilter: mat.backdropFilter,
        boxShadow: combinedShadow || "none",
      }
    : {
        backgroundColor: "var(--miuix-surface-container-high)",
      };

  const endSpace = 54 * Math.max(0, progress);
  const clampedProgress = Math.max(0, Math.min(1, progress));
  const clampedCancelAlpha = Math.max(0, Math.min(1, cancelAlpha));
  const closeBlur = 16 * (1 - clampedCancelAlpha);
  const barHeaderHeight =
    searchTopPadding +
    GlassSearchOverlayDefaults.BarHeight +
    GlassSearchOverlayDefaults.VerticalPadding * 2;
  const bandHeight = barHeaderHeight + GlassSearchOverlayDefaults.ProgressiveBlurOverhang;

  const renderedChildren = typeof children === "function" ? children(query) : children;

  const barRow = (
    <div className={cn("relative w-full", className)} style={style}>
      <div className="relative flex w-full items-center">
        <div
          data-miuix-glass-blur={blurEnabled ? "true" : undefined}
          style={{
            height: GlassSearchOverlayDefaults.BarHeight,
            width: handleDismiss ? `calc(100% - ${endSpace}px)` : "100%",
            opacity: handleDismiss ? clampedProgress : 1,
            ...pillStyle,
          }}
          className="flex items-center gap-2 rounded-full px-4"
        >
          <SymbolIcon
            symbol={Search}
            size={28}
            color="var(--miuix-on-surface-container-high, var(--miuix-on-surface-variant-actions))"
            className="shrink-0"
          />
          <input
            ref={inputRef}
            type="text"
            disabled={!isExpanded}
            enterKeyHint="done"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                inputRef.current?.blur();
              }
            }}
            placeholder={resolvedPlaceholder}
            className="min-w-0 flex-1 bg-transparent text-[16px] text-[var(--miuix-on-surface)] caret-[var(--miuix-primary)] placeholder:text-[var(--miuix-on-surface-container-high,var(--miuix-on-surface-variant-actions))] focus:outline-none"
          />
          {query.length > 0 ? (
            <button
              type="button"
              disabled={!isExpanded}
              onPointerDown={() => setClearPressed(true)}
              onPointerUp={() => setClearPressed(false)}
              onPointerLeave={() => setClearPressed(false)}
              onPointerCancel={() => setClearPressed(false)}
              onClick={() => {
                handleQueryChange("");
                inputRef.current?.focus();
              }}
              aria-label="Clear"
              className="inline-flex size-6 shrink-0 items-center justify-center cursor-pointer"
            >
              <SymbolIcon
                symbol={SearchBoxClear}
                size={20}
                color={
                  resolvedDark
                    ? clearPressed
                      ? "rgba(255, 255, 255, 0.40)"
                      : "rgba(255, 255, 255, 0.302)"
                    : clearPressed
                      ? "rgba(0, 0, 0, 0.40)"
                      : "rgba(0, 0, 0, 0.302)"
                }
              />
            </button>
          ) : null}
        </div>

        {handleDismiss ? (
          <button
            type="button"
            disabled={!isExpanded}
            onClick={handleDismiss}
            aria-label="Cancel"
            data-miuix-glass-blur={blurEnabled ? "true" : undefined}
            style={{
              position: "absolute",
              right: 0,
              width: GlassSearchOverlayDefaults.BarHeight,
              height: GlassSearchOverlayDefaults.BarHeight,
              transform: `translate3d(${66 * (1 - clampedProgress)}px, 0, 0) scale(${clampedProgress})`,
              opacity: clampedCancelAlpha,
              filter: closeBlur > 0.3 ? `blur(${closeBlur}px)` : undefined,
              ...pillStyle,
            }}
            className="inline-flex shrink-0 items-center justify-center rounded-full text-[var(--miuix-on-surface)] cursor-pointer"
          >
            <SymbolIcon symbol={Close1} size={28} color="var(--miuix-on-surface)" />
          </button>
        ) : null}
      </div>
    </div>
  );

  if (!handleDismiss) {
    return (
      <div className="space-y-3">
        {barRow}
        {renderedChildren}
      </div>
    );
  }

  const isFixedViewport = portal && !container;

  // Separate background scrim sibling so opacity < 1 never becomes a Backdrop Root over the glass pills.
  const overlay = (
    <div className={isFixedViewport ? "fixed inset-0 z-[120]" : "absolute inset-0 z-[39]"}>
      <div
        aria-hidden="true"
        onClick={() => inputRef.current?.blur()}
        style={{
          opacity: clampedProgress,
          backgroundColor: "var(--miuix-surface)",
        }}
        className="absolute inset-0 z-0"
      />
      <div
        onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
        onClick={(e) => {
          if (e.target === e.currentTarget) inputRef.current?.blur();
        }}
        style={{
          opacity: clampedProgress,
          paddingTop: barHeaderHeight,
          transition: "padding-top 300ms cubic-bezier(0.4, 0, 0.2, 1)",
        }}
        className="absolute inset-0 z-10 overflow-y-auto pb-8"
      >
        <div className="w-full">{renderedChildren}</div>
      </div>
      {headerBandProgress > 0.001 ? (
        <div
          aria-hidden="true"
          style={{
            height: bandHeight,
            transition: "height 300ms cubic-bezier(0.4, 0, 0.2, 1)",
          }}
          className="pointer-events-none absolute inset-x-0 top-0 z-20"
        >
          {blurEnabled
            ? SEARCH_HEADER_BLUR_BANDS.map((band, idx) => {
                const mask = `linear-gradient(to bottom, black 0%, black ${band.solid}%, transparent ${band.end}%)`;
                return (
                  <div
                    key={idx}
                    data-miuix-glass-blur="true"
                    style={{
                      backdropFilter: `blur(${(band.blur * headerBandProgress).toFixed(1)}px)`,
                      WebkitBackdropFilter: `blur(${(band.blur * headerBandProgress).toFixed(1)}px)`,
                      maskImage: mask,
                      WebkitMaskImage: mask,
                    }}
                    className="absolute inset-0"
                  />
                );
              })
            : null}
          <div
            style={{
              opacity: headerBandProgress,
              background: blurEnabled
                ? "linear-gradient(to bottom, color-mix(in srgb, var(--miuix-surface) 30%, transparent) 0%, transparent 100%)"
                : "linear-gradient(to bottom, var(--miuix-surface) 0%, color-mix(in srgb, var(--miuix-surface) 85%, transparent) 82%, transparent 100%)",
            }}
            className="absolute inset-0"
          />
        </div>
      ) : null}
      <div
        style={{
          paddingLeft: GlassSearchOverlayDefaults.HorizontalPadding,
          paddingRight: GlassSearchOverlayDefaults.HorizontalPadding,
          paddingTop: searchTopPadding + GlassSearchOverlayDefaults.VerticalPadding,
          paddingBottom: GlassSearchOverlayDefaults.VerticalPadding,
          transition: "padding-top 300ms cubic-bezier(0.4, 0, 0.2, 1)",
        }}
        className="pointer-events-auto absolute inset-x-0 top-0 z-30"
      >
        {barRow}
      </div>
    </div>
  );

  if (container) {
    return createPortal(overlay, container);
  }
  if (portal && typeof document !== "undefined") {
    return createPortal(overlay, document.body);
  }
  return overlay;
}
