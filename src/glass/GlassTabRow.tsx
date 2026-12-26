import React, { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { useFolmeSpring, type FolmeSpringConfig } from "../anim/folmeSpring";
import {
  GlassShadowsCss,
  resolveGlassEdgeStroke,
  resolveGlassMaterialStyle,
  type GlassMaterialVariant,
} from "../material/GlassMaterials";
import { useMiuixTheme } from "../theme/MiuixTheme";
import { cn } from "../utils/cn";
import { GlassMotion } from "./GlassMotion";
import { glassPressScale } from "./GlassPress";
import { useGlassTopAppBarButtonState } from "./GlassTopAppBar";
import {
  getNavigationDragTargetSprings,
  navigationDragTarget,
  navigationIndicatorBounds,
} from "./NavigationDragTarget";

function useLinearRamp(target: number, durationMs = 450): number {
  const clamped = Math.max(0, Math.min(1, target));
  const [value, setValue] = useState(clamped);
  const valRef = useRef(clamped);

  useEffect(() => {
    if (typeof window === "undefined") {
      valRef.current = clamped;
      setValue(clamped);
      return;
    }
    const startVal = valRef.current;
    if (Math.abs(startVal - clamped) < 0.001) {
      valRef.current = clamped;
      setValue(clamped);
      return;
    }
    let startTime: number | null = null;
    let rafId = 0;
    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const t = Math.min(1, (now - startTime) / durationMs);
      const next = startVal + (clamped - startVal) * t;
      valRef.current = next;
      setValue(next);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [clamped, durationMs]);

  return value;
}

export interface GlassTabColors {
  selectedContainerColor: string;
  selectedContentColor: string;
  restingContainerColor: string;
  containerColor: string;
  contentColor: string;
  pressedOverlayColor: string;
  restingStrokeAlpha: number;
}

export const GlassTabRowDefaults = {
  Height: 40,
  NeutralHeight: 35,
  TabGap: 12,
  TabPaddingHorizontal: 16,
  TabPaddingVertical: 6,
  /** Minimum width of each tab in [GlassScrollableTabRow]. */
  MinTabWidth: 76,
  primaryColors: (
    isDark: boolean = false,
    overrides?: Partial<GlassTabColors>,
    isDynamic: boolean = false,
  ): GlassTabColors => ({
    selectedContainerColor: overrides?.selectedContainerColor ?? "var(--miuix-primary)",
    selectedContentColor:
      overrides?.selectedContentColor ??
      (!isDynamic && isDark ? "rgba(255, 255, 255, 0.8)" : "var(--miuix-on-primary)"),
    restingContainerColor:
      overrides?.restingContainerColor ??
      (isDark
        ? `color-mix(in srgb, ${isDynamic ? "var(--miuix-on-surface)" : "#ffffff"} 6.7%, var(--miuix-surface))`
        : isDynamic
          ? "var(--miuix-surface-container)"
          : "#FFFFFF"),
    containerColor: overrides?.containerColor ?? "transparent",
    contentColor: overrides?.contentColor ?? "var(--miuix-on-surface-variant-summary)",
    pressedOverlayColor:
      overrides?.pressedOverlayColor ??
      (isDark ? "rgba(255, 255, 255, 0.16)" : "rgba(0, 0, 0, 0.05)"),
    restingStrokeAlpha: overrides?.restingStrokeAlpha ?? 1,
  }),
  neutralColors: (
    isDark: boolean = false,
    overrides?: Partial<GlassTabColors>,
    isDynamic: boolean = false,
  ): GlassTabColors => ({
    selectedContainerColor:
      overrides?.selectedContainerColor ??
      (isDynamic ? "var(--miuix-on-surface)" : isDark ? "#E6E6E6" : "#383838"),
    selectedContentColor:
      overrides?.selectedContentColor ??
      (isDynamic ? "var(--miuix-surface)" : isDark ? "#000000" : "#FFFFFF"),
    restingContainerColor:
      overrides?.restingContainerColor ??
      `color-mix(in srgb, ${isDynamic ? "var(--miuix-on-surface)" : isDark ? "#ffffff" : "#000000"} 6%, var(--miuix-surface))`,
    containerColor: overrides?.containerColor ?? "transparent",
    contentColor: overrides?.contentColor ?? "var(--miuix-on-surface)",
    pressedOverlayColor:
      overrides?.pressedOverlayColor ??
      (isDark ? "rgba(255, 255, 255, 0.16)" : "rgba(0, 0, 0, 0.05)"),
    restingStrokeAlpha: overrides?.restingStrokeAlpha ?? 0,
  }),
};

export const GlassSegmentedTabRowDefaults = {
  Height: 40,
  TrackPadding: 3,
  TabGap: 8,
  TabPaddingHorizontal: 16,
  TabPaddingVertical: 6,
  /** Opaque resting track fill matching `GlassSegmentedTabRowDefaults.restingTrackColor()`. */
  restingTrackColor: (isDark: boolean = true, isDynamic: boolean = false) =>
    isDark
      ? `color-mix(in srgb, ${isDynamic ? "var(--miuix-on-surface)" : "#ffffff"} 13.3%, var(--miuix-surface))`
      : isDynamic
        ? "var(--miuix-surface-container)"
        : "#FFFFFF",
  indicatorColor: (isDark: boolean = false, isDynamicColor: boolean = false) =>
    isDynamicColor
      ? `color-mix(in srgb, var(--miuix-primary) ${isDark ? "13.3%" : "6%"}, transparent)`
      : isDark
        ? "rgba(255, 255, 255, 0.133)"
        : "rgba(0, 0, 0, 0.06)",
  indicatorPressedColor: (isDark: boolean = false, isDynamicColor: boolean = false) =>
    isDynamicColor
      ? `color-mix(in srgb, var(--miuix-primary) ${isDark ? "26%" : "14%"}, transparent)`
      : isDark
        ? "rgba(255, 255, 255, 0.26)"
        : "rgba(0, 0, 0, 0.14)",
};

export interface GlassTabRowProps {
  tabs: string[];
  selectedTabIndex?: number;
  selectedIndex?: number;
  onTabSelected?: (index: number) => void;
  onSelect?: (index: number) => void;
  height?: number;
  tabGap?: number;
  alpha?: number;
  surfaceAlpha?: number;
  material?: GlassMaterialVariant;
  stroke?: string | null;
  shadow?: string | null;
  colors?: GlassTabColors;
  className?: string;
  style?: CSSProperties;
}

function defaultTabStroke(isDark: boolean, alpha = 1): string {
  return resolveGlassEdgeStroke("middle", isDark, alpha);
}

function GlassTabPill({
  label,
  selected,
  height,
  colors,
  resolvedDark,
  isDynamicColor,
  material,
  stroke,
  shadow,
  alpha,
  ramp,
  minTabWidth,
  scrollable,
  onClick,
}: {
  label: string;
  selected: boolean;
  height: number;
  colors: GlassTabColors;
  resolvedDark: boolean;
  isDynamicColor: boolean;
  material?: GlassMaterialVariant;
  stroke?: string | null;
  shadow?: string | null;
  alpha: number;
  ramp: number;
  minTabWidth?: number;
  scrollable?: boolean;
  onClick: () => void;
}) {
  const [pressed, setPressed] = useState(false);
  const scale = useFolmeSpring(
    pressed ? glassPressScale(height) : 1,
    pressed ? GlassMotion.pressDown() : GlassMotion.pressUp(),
  );

  const glassActive = !selected && ramp > 0.001;
  const mat = resolveGlassMaterialStyle(material, {
    resolvedDark,
    isDynamicColor,
    alpha,
    defaultPreset: "puredThin",
  });
  const tabStroke =
    stroke === null ? undefined : (stroke ?? defaultTabStroke(resolvedDark, alpha * ramp));
  const restingRimStroke =
    stroke === null
      ? undefined
      : (stroke ?? defaultTabStroke(resolvedDark, alpha * Math.max(0, 1 - ramp) * colors.restingStrokeAlpha));

  const settledSvg = glassActive && mat.isSvgFilter && ramp >= 0.99;
  const customContainer =
    colors.containerColor && colors.containerColor !== "transparent" ? colors.containerColor : null;
  const resolvedBg = selected
    ? colors.selectedContainerColor
    : settledSvg
      ? customContainer ?? mat.backgroundColor
      : glassActive
        ? `color-mix(in srgb, ${customContainer ?? mat.cssFallbackBg} ${Math.round(ramp * 100)}%, ${colors.restingContainerColor})`
        : colors.restingContainerColor;

  const resolvedBackdrop = settledSvg
    ? mat.backdropFilter
    : glassActive
      ? `blur(${(mat.blurPx * ramp).toFixed(1)}px) brightness(${(1 + (mat.brightness - 1) * ramp).toFixed(2)}) saturate(${Math.round(100 + (mat.saturate - 100) * ramp)}%)`
      : undefined;

  const floatShadow =
    shadow !== null
      ? (shadow ??
        (ramp >= 0.99 && alpha >= 0.99
          ? GlassShadowsCss.Float
          : ramp > 0.001
            ? `0 0 8px rgba(0, 0, 0, ${(0.05 * ramp * alpha).toFixed(3)})`
            : undefined))
      : undefined;

  const activeStroke = selected
    ? undefined
    : glassActive
      ? tabStroke
      : colors.restingStrokeAlpha > 0
        ? restingRimStroke
        : undefined;

  const combinedShadow =
    [activeStroke && activeStroke !== "none" ? activeStroke : undefined, floatShadow]
      .filter(Boolean)
      .join(", ") || undefined;

  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      data-miuix-glass-blur={glassActive ? "true" : undefined}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      onClick={onClick}
      style={{
        height,
        minWidth: scrollable ? (minTabWidth ?? GlassTabRowDefaults.MinTabWidth) : 0,
        paddingLeft: GlassTabRowDefaults.TabPaddingHorizontal,
        paddingRight: GlassTabRowDefaults.TabPaddingHorizontal,
        paddingTop: GlassTabRowDefaults.TabPaddingVertical,
        paddingBottom: GlassTabRowDefaults.TabPaddingVertical,
        backgroundColor: resolvedBg,
        color: selected ? colors.selectedContentColor : colors.contentColor,
        fontWeight: selected ? 700 : 400,
        backdropFilter: resolvedBackdrop,
        WebkitBackdropFilter: resolvedBackdrop,
        boxShadow: combinedShadow,
      }}
      className={cn(
        "relative inline-flex items-center justify-center overflow-hidden rounded-full text-[14px] transition-colors cursor-pointer whitespace-nowrap select-none",
        scrollable ? "shrink-0" : "min-w-0 flex-1",
      )}
    >
      {pressed ? (
        <span
          aria-hidden="true"
          style={{ backgroundColor: colors.pressedOverlayColor }}
          className="pointer-events-none absolute inset-0 rounded-full"
        />
      ) : null}
      <span className="relative z-10 grid place-items-center">
        {scrollable && !selected ? (
          <span aria-hidden="true" className="invisible col-start-1 row-start-1 font-bold">
            {label}
          </span>
        ) : null}
        <span className="col-start-1 row-start-1 truncate">{label}</span>
      </span>
    </button>
  );
}

export function GlassTabRow({
  tabs,
  selectedTabIndex,
  selectedIndex,
  onTabSelected,
  onSelect,
  height = GlassTabRowDefaults.Height,
  tabGap = GlassTabRowDefaults.TabGap,
  alpha = 1,
  surfaceAlpha,
  material,
  stroke,
  shadow,
  colors,
  className,
  style,
}: GlassTabRowProps) {
  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  const headerContext = useGlassTopAppBarButtonState();
  const effectiveSurfaceAlpha =
    surfaceAlpha !== undefined
      ? surfaceAlpha
      : headerContext
        ? headerContext.isScrolled
          ? 1
          : 0
        : 1;
  const ramp = useLinearRamp(effectiveSurfaceAlpha, 450);
  const activeIndex = selectedIndex ?? selectedTabIndex ?? 0;
  const handleSelect = onSelect ?? onTabSelected;
  const resolvedColors = colors ?? GlassTabRowDefaults.primaryColors(resolvedDark, undefined, isDynamicColor);

  if (tabs.length === 0) return null;

  return (
    <div
      role="tablist"
      style={{ gap: tabGap, ...style }}
      className={cn("flex w-full items-center", className)}
    >
      {tabs.map((tab, index) => (
        <GlassTabPill
          key={tab}
          label={tab}
          selected={index === activeIndex}
          height={height}
          colors={resolvedColors}
          resolvedDark={resolvedDark}
          isDynamicColor={Boolean(isDynamicColor)}
          material={material}
          stroke={stroke}
          shadow={shadow}
          alpha={alpha}
          ramp={ramp}
          onClick={() => handleSelect?.(index)}
        />
      ))}
    </div>
  );
}

function obtainDampingDistance(normalizedInput: number, range: number): number {
  const x = Math.max(0, Math.min(normalizedInput, 1));
  return (x - x * x + (x * x * x) / 3) * range;
}

function obtainTouchDistance(currentPixelOffset: number, range: number): number {
  let absPixelOffset = Math.abs(currentPixelOffset);
  const absMaxOffset = Math.abs(obtainDampingDistance(1, range));
  if (absPixelOffset <= 0) return 0;
  if (absPixelOffset >= absMaxOffset) absPixelOffset = absMaxOffset;
  const base = range - 3 * absPixelOffset;
  const part2 = Math.pow(range, 2 / 3) * Math.sign(base) * Math.pow(Math.abs(base), 1 / 3);
  return range - part2;
}

export function GlassScrollableTabRow({
  tabs,
  selectedTabIndex,
  selectedIndex,
  onTabSelected,
  onSelect,
  height = GlassTabRowDefaults.Height,
  tabGap = GlassTabRowDefaults.TabGap,
  alpha = 1,
  surfaceAlpha,
  material,
  stroke,
  shadow,
  minTabWidth = GlassTabRowDefaults.MinTabWidth,
  contentPadding,
  colors,
  className,
  style,
}: GlassTabRowProps & { minTabWidth?: number; contentPadding?: string }) {
  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  const headerContext = useGlassTopAppBarButtonState();
  const effectiveSurfaceAlpha =
    surfaceAlpha !== undefined
      ? surfaceAlpha
      : headerContext
        ? headerContext.isScrolled
          ? 1
          : 0
        : 1;
  const ramp = useLinearRamp(effectiveSurfaceAlpha, 450);
  const activeIndex = selectedIndex ?? selectedTabIndex ?? 0;
  const handleSelect = onSelect ?? onTabSelected;
  const resolvedColors = colors ?? GlassTabRowDefaults.primaryColors(resolvedDark, undefined, isDynamicColor);

  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const movedRef = useRef(false);

  useEffect(() => {
    const el = scrollerRef.current;
    const track = trackRef.current;
    if (!el || !track) return;

    let offset = 0;
    let rawTouch = 0;
    let velocity = 0;
    let rafId: number | null = null;
    let lastFrameTime: number | null = null;
    let touchActive = false;
    let touchLockedAxis: "x" | "y" | null = null;
    let touchStartX = 0;
    let touchStartY = 0;
    let lastTouchX = 0;
    let mouseDown = false;
    let mouseStartX = 0;
    let lastMouseX = 0;
    let wheelTimer: number | null = null;

    const angularFrequency = (2 * Math.PI) / 0.4;
    const stiffnessOverMass = angularFrequency * angularFrequency;
    const dampingCoefficient = 2.0 * 1.0 * angularFrequency;

    const applyTransform = (val: number) => {
      const rounded = Math.round(val);
      if (rounded === 0) {
        if (track.style.transform) track.style.transform = "";
      } else {
        track.style.transform = `translate3d(${rounded}px, 0, 0)`;
      }
    };

    const stopSpring = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastFrameTime = null;
    };

    const startSpring = () => {
      stopSpring();
      if (Math.abs(offset) < 1) {
        offset = 0;
        rawTouch = 0;
        velocity = 0;
        applyTransform(0);
        return;
      }
      const initialPos = offset;
      const tick = (now: number) => {
        if (lastFrameTime === null) {
          lastFrameTime = now;
          rafId = requestAnimationFrame(tick);
          return;
        }
        const rawDt = (now - lastFrameTime) / 1000;
        lastFrameTime = now;
        const dt = Math.max(0.001, Math.min(0.016, rawDt));
        velocity =
          velocity * (1 - dampingCoefficient * dt) + stiffnessOverMass * (0 - offset) * dt;
        offset += dt * velocity;

        if (
          (initialPos > 0 && offset <= 0) ||
          (initialPos < 0 && offset >= 0) ||
          Math.abs(offset) < 0.75
        ) {
          offset = 0;
          rawTouch = 0;
          velocity = 0;
          rafId = null;
          lastFrameTime = null;
          applyTransform(0);
          return;
        }
        applyTransform(offset);
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    };

    const getRange = () => Math.max(200, el.clientWidth || 360);

    const applyDrag = (delta: number) => {
      const range = getRange();
      if (delta === 0) return;
      rawTouch = Math.max(-range, Math.min(range, rawTouch + delta));
      const normalized = Math.min(Math.abs(rawTouch) / range, 1);
      offset = Math.sign(rawTouch) * obtainDampingDistance(normalized, range);
      applyTransform(offset);
    };

    const syncRawFromOffset = () => {
      const range = getRange();
      rawTouch = Math.sign(offset) * obtainTouchDistance(offset, range);
    };

    const getScrollEdges = () => {
      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      return {
        maxScroll,
        atStart: el.scrollLeft <= 1,
        atEnd: el.scrollLeft >= maxScroll - 1,
      };
    };

    const handleEdgeDrag = (dx: number): boolean => {
      const { atStart, atEnd } = getScrollEdges();
      if (offset > 0 && dx < 0) {
        const nextRaw = rawTouch + dx;
        if (nextRaw <= 0) {
          offset = 0;
          rawTouch = 0;
          applyTransform(0);
          return false;
        }
        applyDrag(dx);
        return true;
      }
      if (offset < 0 && dx > 0) {
        const nextRaw = rawTouch + dx;
        if (nextRaw >= 0) {
          offset = 0;
          rawTouch = 0;
          applyTransform(0);
          return false;
        }
        applyDrag(dx);
        return true;
      }
      if ((atStart && dx > 0) || (atEnd && dx < 0)) {
        applyDrag(dx);
        return true;
      }
      return false;
    };

    const onTouchStart = (e: TouchEvent) => {
      e.stopPropagation();
      const t = e.touches[0];
      if (!t) return;
      stopSpring();
      syncRawFromOffset();
      touchActive = true;
      touchLockedAxis = null;
      movedRef.current = false;
      touchStartX = t.clientX;
      touchStartY = t.clientY;
      lastTouchX = t.clientX;
    };

    const onTouchMove = (e: TouchEvent) => {
      e.stopPropagation();
      if (!touchActive) return;
      const t = e.touches[0];
      if (!t) return;
      const totalDx = t.clientX - touchStartX;
      const totalDy = t.clientY - touchStartY;
      if (touchLockedAxis === null && (Math.abs(totalDx) > 4 || Math.abs(totalDy) > 4)) {
        touchLockedAxis = Math.abs(totalDx) >= Math.abs(totalDy) ? "x" : "y";
      }
      if (touchLockedAxis === "y") return;
      const dx = t.clientX - lastTouchX;
      lastTouchX = t.clientX;
      if (Math.abs(totalDx) > 6) movedRef.current = true;
      if (handleEdgeDrag(dx)) {
        if (e.cancelable) e.preventDefault();
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      e.stopPropagation();
      if (!touchActive) return;
      touchActive = false;
      touchLockedAxis = null;
      if (offset !== 0) startSpring();
    };

    const onMouseDown = (e: MouseEvent) => {
      if (e.button !== 0) return;
      stopSpring();
      syncRawFromOffset();
      mouseDown = true;
      movedRef.current = false;
      mouseStartX = e.clientX;
      lastMouseX = e.clientX;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!mouseDown) return;
      const dx = e.clientX - lastMouseX;
      lastMouseX = e.clientX;
      if (!movedRef.current && Math.abs(e.clientX - mouseStartX) < 6) return;
      movedRef.current = true;
      if (!handleEdgeDrag(dx)) {
        el.scrollLeft -= dx;
      }
    };

    const onMouseUp = () => {
      if (!mouseDown) return;
      mouseDown = false;
      if (offset !== 0) startSpring();
    };

    const onWheel = (e: WheelEvent) => {
      const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? -e.deltaX : 0;
      if (dx === 0) return;
      const { atStart, atEnd } = getScrollEdges();
      if ((atStart && dx > 0) || (atEnd && dx < 0) || offset !== 0) {
        e.preventDefault();
        stopSpring();
        syncRawFromOffset();
        applyDrag(dx);
        if (wheelTimer !== null) window.clearTimeout(wheelTimer);
        wheelTimer = window.setTimeout(() => {
          startSpring();
        }, 100);
      }
    };

    el.addEventListener("touchstart", onTouchStart, { passive: false });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd, { passive: false });
    el.addEventListener("touchcancel", onTouchEnd, { passive: false });
    el.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    el.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      stopSpring();
      if (wheelTimer !== null) window.clearTimeout(wheelTimer);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
      el.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      el.removeEventListener("wheel", onWheel);
    };
  }, []);

  return (
    <div
      ref={scrollerRef}
      role="tablist"
      style={{
          touchAction: "pan-x",
          // Reserve the same overdraw for the last pill as for its shadow.
          marginInline: -8,
          paddingInline: 8,
          width: "calc(100% + 16px)",
          ...style,
        }}
      className={cn("-my-4 w-full overflow-x-auto py-4 no-scrollbar select-none", className)}
    >
      <div
        ref={trackRef}
        style={{ gap: tabGap, padding: contentPadding }}
        className="flex w-max items-center"
      >
        {tabs.map((tab, index) => (
          <GlassTabPill
            key={tab}
            label={tab}
            selected={index === activeIndex}
            height={height}
            colors={resolvedColors}
            resolvedDark={resolvedDark}
            isDynamicColor={Boolean(isDynamicColor)}
            material={material}
            stroke={stroke}
            shadow={shadow}
            alpha={alpha}
            ramp={ramp}
            minTabWidth={minTabWidth}
            scrollable
            onClick={() => {
              if (movedRef.current) return;
              handleSelect?.(index);
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function GlassSegmentedTabRow({
  tabs,
  selectedTabIndex,
  selectedIndex,
  onTabSelected,
  onSelect,
  height = GlassSegmentedTabRowDefaults.Height,
  indicatorColor,
  selectedContentColor,
  contentColor = "var(--miuix-on-surface)",
  trackColor,
  surfaceAlpha,
  material,
  stroke,
  shadow,
  alpha = 1,
  className,
  style,
}: GlassTabRowProps & {
  indicatorColor?: string;
  selectedContentColor?: string;
  contentColor?: string;
  trackColor?: string;
}) {
  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  const headerContext = useGlassTopAppBarButtonState();
  const effectiveSurfaceAlpha =
    surfaceAlpha !== undefined
      ? surfaceAlpha
      : headerContext
        ? headerContext.isScrolled
          ? 1
          : 0
        : 1;
  const ramp = useLinearRamp(effectiveSurfaceAlpha, 450);
  const glassActive = ramp > 0.001;
  const resolvedSelectedContentColor =
    selectedContentColor ?? (isDynamicColor ? "var(--miuix-primary)" : "var(--miuix-on-surface)");
  const activeIndex = Math.max(0, Math.min(tabs.length - 1, selectedIndex ?? selectedTabIndex ?? 0));
  const handleSelect = onSelect ?? onTabSelected;
  const resolvedIndicator =
    indicatorColor ?? GlassSegmentedTabRowDefaults.indicatorColor(resolvedDark, isDynamicColor);
  const resolvedPressedIndicator = indicatorColor
    ? `color-mix(in srgb, ${indicatorColor} 180%, transparent)`
    : GlassSegmentedTabRowDefaults.indicatorPressedColor(resolvedDark, isDynamicColor);
  const restingTrack =
    trackColor ?? GlassSegmentedTabRowDefaults.restingTrackColor(resolvedDark, Boolean(isDynamicColor));
  const mat = resolveGlassMaterialStyle(material, {
    resolvedDark,
    isDynamicColor,
    alpha,
    defaultPreset: "puredThin",
  });
  const settledSvg = glassActive && mat.isSvgFilter && ramp >= 0.99;
  const trackBg = settledSvg
    ? mat.backgroundColor
    : glassActive
      ? `color-mix(in srgb, ${mat.cssFallbackBg} ${Math.round(ramp * 100)}%, ${restingTrack})`
      : restingTrack;
  const trackBlur = settledSvg
    ? mat.backdropFilter
    : glassActive
      ? `blur(${(mat.blurPx * ramp).toFixed(1)}px) brightness(${(1 + (mat.brightness - 1) * ramp).toFixed(2)}) saturate(${Math.round(100 + (mat.saturate - 100) * ramp)}%)`
      : undefined;
  const trackStroke =
    glassActive && stroke !== null ? (stroke ?? defaultTabStroke(resolvedDark, alpha * ramp)) : undefined;
  const trackFloatShadow =
    glassActive && shadow !== null
      ? (shadow ?? (ramp >= 0.99 ? GlassShadowsCss.Float : `0 0 8px rgba(0, 0, 0, ${(0.05 * ramp * alpha).toFixed(3)})`))
      : undefined;
  const combinedTrackShadow =
    [trackStroke && trackStroke !== "none" ? trackStroke : undefined, trackFloatShadow]
      .filter(Boolean)
      .join(", ") || undefined;
  const innerHeight = height - GlassSegmentedTabRowDefaults.TrackPadding * 2;
  const gap = GlassSegmentedTabRowDefaults.TabGap;
  const pad = GlassSegmentedTabRowDefaults.TrackPadding;

  const trackRef = useRef<HTMLDivElement>(null);
  const [innerWidth, setInnerWidth] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [pressedIndex, setPressedIndex] = useState(-1);
  const [indicatorTarget, setIndicatorTarget] = useState<{
    left: number;
    right: number;
    leftSpring: FolmeSpringConfig;
    rightSpring: FolmeSpringConfig;
  }>({
    left: 0,
    right: 0,
    leftSpring: GlassMotion.navIndicator(),
    rightSpring: GlassMotion.navIndicator(),
  });

  const dragStateRef = useRef<{
    downX: number;
    selectionX: number;
    lastX: number;
    current: number;
    grabOffset: number;
  } | null>(null);

  useLayoutEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const measure = () => {
      const w = Math.max(0, el.clientWidth - pad * 2);
      setInnerWidth(w);
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [pad]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const stopTouch = (e: TouchEvent) => {
      e.stopPropagation();
      if (e.cancelable) e.preventDefault();
    };
    el.addEventListener("touchstart", stopTouch, { passive: false });
    el.addEventListener("touchmove", stopTouch, { passive: false });
    return () => {
      el.removeEventListener("touchstart", stopTouch);
      el.removeEventListener("touchmove", stopTouch);
    };
  }, []);

  useEffect(() => {
    if (dragging || innerWidth <= 0 || tabs.length === 0) return;
    const slot = Math.max(0, (innerWidth - gap * (tabs.length - 1)) / tabs.length);
    const left = activeIndex * (slot + gap);
    const right = left + slot;
    setIndicatorTarget((prev) => {
      if (prev.right <= prev.left) {
        return {
          left,
          right,
          leftSpring: { damping: 1, response: 0.01 },
          rightSpring: { damping: 1, response: 0.01 },
        };
      }
      const movingLeft = left <= animatedLeftRef.current;
      return {
        left,
        right,
        leftSpring: GlassMotion.edgeSpring(movingLeft),
        rightSpring: GlassMotion.edgeSpring(!movingLeft),
      };
    });
  }, [activeIndex, dragging, innerWidth, gap, tabs.length]);

  const animatedLeft = useFolmeSpring(indicatorTarget.left, indicatorTarget.leftSpring);
  const animatedRight = useFolmeSpring(indicatorTarget.right, indicatorTarget.rightSpring);
  const animatedLeftRef = useRef(animatedLeft);
  animatedLeftRef.current = animatedLeft;
  const indicatorScale = useFolmeSpring(
    dragging ? glassPressScale(innerHeight) : 1,
    dragging ? GlassMotion.pressDown() : GlassMotion.pressUp(),
  );

  const slotAt = (x: number, slotW: number) =>
    Math.max(0, Math.min(tabs.length - 1, Math.floor(x / Math.max(1, slotW + gap))));

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || tabs.length === 0 || innerWidth <= 0) return;
    e.stopPropagation();
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const rect = el.getBoundingClientRect();
    const downX = Math.max(0, Math.min(innerWidth, e.clientX - rect.left - pad));
    const slot = Math.max(0, (innerWidth - gap * (tabs.length - 1)) / tabs.length);
    const current = slotAt(downX, slot);
    const pressedLeft = current * (slot + gap);
    dragStateRef.current = {
      downX,
      selectionX: downX,
      lastX: downX,
      current,
      grabOffset: Number.NaN,
    };
    setDragging(true);
    setPressedIndex(current);
    setIndicatorTarget({
      left: pressedLeft,
      right: pressedLeft + slot,
      leftSpring: pressedLeft < indicatorTarget.left ? GlassMotion.navIndicator() : GlassMotion.navIndicatorTrail(),
      rightSpring: pressedLeft + slot > indicatorTarget.right ? GlassMotion.navIndicator() : GlassMotion.navIndicatorTrail(),
    });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    const st = dragStateRef.current;
    if (!el || !st || innerWidth <= 0) return;
    e.stopPropagation();
    e.preventDefault();
    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(innerWidth, e.clientX - rect.left - pad));
    const delta = x - st.lastX;
    st.lastX = x;
    st.selectionX += delta;
    const slot = Math.max(0, (innerWidth - gap * (tabs.length - 1)) / tabs.length);
    const maxLeft = Math.max(0, innerWidth - slot);
    if (Number.isNaN(st.grabOffset)) {
      if (Math.abs(st.selectionX - st.downX) < 8) {
        setPressedIndex(slotAt(st.selectionX, slot));
        return;
      }
      st.grabOffset = st.downX - st.current * (slot + gap);
    }
    const chipLeft = Math.max(0, Math.min(maxLeft, x - st.grabOffset));
    const next = slotAt(st.selectionX, slot);
    const target = navigationDragTarget(chipLeft, slot, 0, innerWidth, delta, next !== st.current);
    const springs = getNavigationDragTargetSprings(target);
    setIndicatorTarget({
      left: target.left,
      right: target.right,
      leftSpring: springs.leftSpring,
      rightSpring: springs.rightSpring,
    });
    st.current = next;
    setPressedIndex(next);
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>, commit: boolean) => {
    const st = dragStateRef.current;
    if (!st) return;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    if (commit && innerWidth > 0) {
      const slot = Math.max(0, (innerWidth - gap * (tabs.length - 1)) / tabs.length);
      handleSelect?.(slotAt(st.selectionX, slot));
    }
    dragStateRef.current = null;
    setDragging(false);
    setPressedIndex(-1);
  };

  const bounds = navigationIndicatorBounds(animatedLeft, animatedRight, innerWidth, 0);
  const pillWidth = Math.max(0, bounds.end - bounds.start);
  const insetPx = (1 - indicatorScale) * innerHeight;
  const indicatorScaleX = pillWidth > 0 ? Math.max(0, (pillWidth - insetPx) / pillWidth) : 1;

  if (tabs.length === 0) return null;

  return (
    <div
      ref={trackRef}
      role="tablist"
      data-miuix-glass-blur={glassActive ? "true" : undefined}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={(e) => {
        e.stopPropagation();
        finishDrag(e, true);
      }}
      onPointerCancel={(e) => {
        e.stopPropagation();
        finishDrag(e, false);
      }}
      style={{
        height,
        padding: pad,
        gap,
        backgroundColor: trackBg,
        backdropFilter: trackBlur,
        WebkitBackdropFilter: trackBlur,
        boxShadow: combinedTrackShadow,
        touchAction: "none",
        ...style,
      }}
      className={cn("relative flex w-full items-center rounded-full touch-none select-none", className)}
    >
      {pillWidth > 0 ? (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: pad,
            bottom: pad,
            left: pad + bounds.start,
            width: pillWidth,
            backgroundColor: dragging ? resolvedPressedIndicator : resolvedIndicator,
            transform:
              indicatorScale !== 1
                ? `scaleX(${indicatorScaleX.toFixed(4)}) scaleY(${indicatorScale.toFixed(4)})`
                : undefined,
            transition: "background-color 150ms ease",
          }}
          className="rounded-full pointer-events-none"
        />
      ) : null}
      {tabs.map((tab, index) => {
        const selected = index === activeIndex;
        const isPressed = dragging && index === pressedIndex;
        return (
          <div
            key={tab}
            role="tab"
            tabIndex={0}
            aria-selected={selected}
            onClick={() => handleSelect?.(index)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleSelect?.(index);
              }
            }}
            style={{
              color: selected ? resolvedSelectedContentColor : contentColor,
              fontWeight: selected ? 700 : 400,
              opacity: isPressed ? 0.6 : 1,
              paddingLeft: GlassSegmentedTabRowDefaults.TabPaddingHorizontal,
              paddingRight: GlassSegmentedTabRowDefaults.TabPaddingHorizontal,
            }}
            className="relative z-10 flex h-full flex-1 items-center justify-center rounded-full text-[14px] transition-colors cursor-pointer whitespace-nowrap"
          >
            {tab}
          </div>
        );
      })}
    </div>
  );
}
