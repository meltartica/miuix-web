import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useFolmeSpring, type FolmeSpringConfig } from "../anim/folmeSpring";
import { BadgedBox } from "../basic/Badge";
import type { NavigationBarDisplayMode, NavigationItem } from "../basic/NavigationBar";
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
import { GlassNavigationBarLayout } from "./GlassNavigationBarLayout";
import { GlassNavigationIndicator } from "./GlassNavigationIndicator";
import {
  getNavigationDragTargetSprings,
  navigationDragTarget,
  navigationIndicatorBounds,
} from "./NavigationDragTarget";

export const GlassNavigationBarDefaults = {
  Height: 54,
  ActionSpacing: 12,
  IconSize: 25,
  LabelSize: 11,
  ContentPaddingVertical: 6,
  IndicatorPaddingVertical: 3,
  ContentPaddingHorizontal: 8,
  IndicatorOverhang: 5,
  PressedAlpha: 0.6,
  BottomPadding: 21,
  material: (isDark = true): GlassMaterialVariant =>
    isDark ? "PuredThinGlassDark" : "PuredThinGlassLight",
  stroke: (isDark = true, alpha = 1) => resolveGlassEdgeStroke("middle", isDark, alpha),
  indicatorColor: (isDark = true, isDynamic = false) =>
    isDynamic
      ? `color-mix(in srgb, var(--miuix-primary) ${isDark ? "12%" : "6%"}, transparent)`
      : isDark
        ? "rgba(255, 255, 255, 0.12)"
        : "rgba(0, 0, 0, 0.06)",
  indicatorPressedColor: (isDark = true, isDynamic = false) =>
    isDynamic
      ? `color-mix(in srgb, var(--miuix-primary) ${isDark ? "26%" : "16%"}, transparent)`
      : isDark
        ? "rgba(255, 255, 255, 0.26)"
        : "rgba(0, 0, 0, 0.16)",
} as const;

export interface GlassNavigationBarProps {
  items: NavigationItem[];
  selectedId: string;
  onSelect: (id: string) => void;
  visible?: boolean;
  /** Layout placement: `"bottom"` (default floating bottom bar) or `"inline"` (inside a top navbar or custom header). */
  placement?: "bottom" | "inline";
  mode?: NavigationBarDisplayMode;
  showLabel?: boolean;
  trailingAction?: React.ReactNode;
  actionSpacing?: number;
  selectedColor?: string;
  unselectedColor?: string;
  indicatorColor?: string;
  indicatorPressedColor?: string;
  material?: GlassMaterialVariant;
  stroke?: string | null;
  alpha?: number;
  className?: string;
  barClassName?: string;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function GlassNavigationBar({
  items,
  selectedId,
  onSelect,
  visible = true,
  placement = "bottom",
  mode = "IconAndText",
  showLabel = true,
  trailingAction,
  actionSpacing = GlassNavigationBarDefaults.ActionSpacing,
  selectedColor,
  unselectedColor = "var(--miuix-on-background)",
  indicatorColor,
  indicatorPressedColor,
  material,
  stroke,
  alpha = 1,
  className,
  barClassName,
}: GlassNavigationBarProps) {
  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  const [delayedVisible, setDelayedVisible] = useState(visible);

  useEffect(() => {
    if (visible) {
      const id = setTimeout(() => setDelayedVisible(true), GlassMotion.NAV_SHOW_DELAY_MS);
      return () => clearTimeout(id);
    }
    setDelayedVisible(false);
  }, [visible]);

  const showScale = useFolmeSpring(
    delayedVisible ? 1 : GlassMotion.NAV_HIDE_SCALE,
    GlassMotion.navShowHide(),
  );
  const visibility = clamp(
    (showScale - GlassMotion.NAV_HIDE_SCALE) / (1 - GlassMotion.NAV_HIDE_SCALE),
    0,
    1,
  );
  const hideBlurPx = (1 - visibility) * GlassMotion.NAV_HIDE_BLUR_DP;

  const mat = resolveGlassMaterialStyle(material, {
    resolvedDark,
    isDynamicColor,
    alpha,
    defaultPreset: "puredThin",
  });
  const effectiveMode: NavigationBarDisplayMode = !showLabel ? "IconOnly" : mode;
  const barRef = useRef<HTMLDivElement>(null);
  const [barWidth, setBarWidth] = useState(0);
  const [pressedIndex, setPressedIndex] = useState(-1);
  const [isDragging, setIsDragging] = useState(false);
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
  const dragRef = useRef<{
    pointerId: number;
    downX: number;
    lastX: number;
    selectionX: number;
    current: number;
    grabOffset: number;
    moved: boolean;
  } | null>(null);

  const selectedIndex = Math.max(
    0,
    items.findIndex((i) => i.id === selectedId),
  );

  useLayoutEffect(() => {
    const el = barRef.current;
    if (!el) return;
    const update = () => setBarWidth(el.clientWidth);
    update();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [items.length]);

  const contentInset = GlassNavigationBarDefaults.ContentPaddingHorizontal;
  const overhang = GlassNavigationBarDefaults.IndicatorOverhang;
  const slotWidth =
    barWidth > contentInset * 2 && items.length > 0
      ? (barWidth - contentInset * 2) / items.length
      : 0;
  const minIndicatorLeft = contentInset - overhang;
  const maxIndicatorRight = Math.max(minIndicatorLeft, barWidth - contentInset + overhang);
  const indicatorHeight =
    GlassNavigationBarDefaults.Height - GlassNavigationBarDefaults.IndicatorPaddingVertical * 2;

  useEffect(() => {
    if (isDragging || slotWidth <= 0) return;
    const left = contentInset - overhang + selectedIndex * slotWidth;
    const right = contentInset + overhang + (selectedIndex + 1) * slotWidth;
    setIndicatorTarget((prev) => ({
      left,
      right,
      leftSpring: GlassMotion.edgeSpring(left <= prev.left),
      rightSpring: GlassMotion.edgeSpring(right >= prev.right),
    }));
  }, [selectedIndex, isDragging, slotWidth, contentInset, overhang]);

  const animatedLeft = useFolmeSpring(indicatorTarget.left, indicatorTarget.leftSpring);
  const animatedRight = useFolmeSpring(indicatorTarget.right, indicatorTarget.rightSpring);

  if (items.length === 0) return null;

  const indexFromLocalX = (x: number): number => {
    if (slotWidth <= 0) return selectedIndex;
    return clamp(Math.floor((x - contentInset) / slotWidth), 0, items.length - 1);
  };

  const localXFromClientX = (clientX: number): number => {
    const el = barRef.current;
    if (!el) return 0;
    return clientX - el.getBoundingClientRect().left;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!visible || (e.button !== 0 && e.pointerType === "mouse") || slotWidth <= 0) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const downX = localXFromClientX(e.clientX);
    const idx = indexFromLocalX(downX);
    const left = contentInset - overhang + idx * slotWidth;
    const right = contentInset + overhang + (idx + 1) * slotWidth;
    dragRef.current = {
      pointerId: e.pointerId,
      downX,
      lastX: downX,
      selectionX: downX,
      current: idx,
      grabOffset: Number.NaN,
      moved: false,
    };
    setPressedIndex(idx);
    setIndicatorTarget((prev) => ({
      left,
      right,
      leftSpring: GlassMotion.edgeSpring(left <= prev.left),
      rightSpring: GlassMotion.edgeSpring(right >= prev.right),
    }));
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragRef.current;
    if (!st || st.pointerId !== e.pointerId || slotWidth <= 0) return;
    const x = localXFromClientX(e.clientX);
    const delta = x - st.lastX;
    st.lastX = x;
    st.selectionX += delta;

    if (Number.isNaN(st.grabOffset)) {
      if (Math.abs(st.selectionX - st.downX) < 8) {
        setPressedIndex(indexFromLocalX(st.selectionX));
        return;
      }
      st.moved = true;
      setIsDragging(true);
      st.grabOffset = st.downX - (contentInset - overhang + st.current * slotWidth);
    }

    const indicatorW = slotWidth + overhang * 2;
    const nextIdx = indexFromLocalX(st.selectionX);
    const target = navigationDragTarget(
      x - st.grabOffset,
      indicatorW,
      minIndicatorLeft,
      maxIndicatorRight,
      delta,
      nextIdx !== st.current,
    );
    const springs = getNavigationDragTargetSprings(target);
    setIndicatorTarget({
      left: target.left,
      right: target.right,
      leftSpring: springs.leftSpring,
      rightSpring: springs.rightSpring,
    });
    st.current = nextIdx;
    setPressedIndex(nextIdx);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragRef.current;
    if (!st || st.pointerId !== e.pointerId) return;
    dragRef.current = null;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    const idx = indexFromLocalX(st.selectionX);
    setPressedIndex(-1);
    setIsDragging(false);
    const item = items[idx];
    if (item) {
      onSelect(item.id);
    }
  };

  const handlePointerCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragRef.current;
    if (!st || st.pointerId !== e.pointerId) return;
    dragRef.current = null;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    setPressedIndex(-1);
    setIsDragging(false);
  };

  const bounds = navigationIndicatorBounds(animatedLeft, animatedRight, barWidth, minIndicatorLeft, contentInset - overhang);
  const pillWidth = Math.max(0, bounds.end - bounds.start);

  const resolvedStroke =
    stroke === null ? undefined : (stroke ?? resolveGlassEdgeStroke("middle", resolvedDark, alpha));
  const resolvedShadow = scaleGlassShadow(GlassShadowsCss.Float, alpha);
  const combinedShadow = [resolvedStroke !== "none" ? resolvedStroke : undefined, resolvedShadow]
    .filter(Boolean)
    .join(", ");
  const resolvedSelectedColor =
    selectedColor ?? (isDynamicColor ? "var(--miuix-primary)" : "var(--miuix-on-background)");

  return (
    <nav
      aria-label="Glass navigation"
      aria-hidden={!visible || undefined}
      style={{
        ...(placement === "bottom" ? { bottom: GlassNavigationBarDefaults.BottomPadding } : undefined),
        transform: showScale < 0.999 ? `scale(${showScale.toFixed(4)})` : undefined,
        opacity: visibility < 0.999 ? visibility : undefined,
        filter: hideBlurPx > 0.2 ? `blur(${hideBlurPx.toFixed(1)}px)` : undefined,
      }}
      className={cn(
        placement === "bottom"
          ? "pointer-events-none fixed inset-x-0 z-30 flex justify-center px-6"
          : "relative flex w-full justify-center",
        className,
      )}
    >
      <GlassNavigationBarLayout
        spacing={actionSpacing}
        trailingAction={visible ? trailingAction : null}
        className={cn(visible ? "pointer-events-auto" : "pointer-events-none", "max-w-[410px]", barClassName)}
      >
        <div
          ref={barRef}
          data-miuix-glass-blur="true"
          data-miuix-glass-navbar="true"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          style={{
            backgroundColor: mat.backgroundColor,
            backdropFilter: mat.backdropFilter,
            WebkitBackdropFilter: mat.backdropFilter,
            boxShadow: combinedShadow || "none",
          }}
          className="pointer-events-auto relative flex min-h-[54px] w-full touch-none items-center rounded-full px-2 select-none"
        >
          {slotWidth > 0 && pillWidth > 0 ? (
            <GlassNavigationIndicator
              pressed={pressedIndex >= 0}
              height={indicatorHeight}
              color={indicatorColor ?? GlassNavigationBarDefaults.indicatorColor(resolvedDark, Boolean(isDynamicColor))}
              pressedColor={indicatorPressedColor ?? GlassNavigationBarDefaults.indicatorPressedColor(resolvedDark, Boolean(isDynamicColor))}
              style={{
                position: "absolute",
                top: GlassNavigationBarDefaults.IndicatorPaddingVertical,
                bottom: GlassNavigationBarDefaults.IndicatorPaddingVertical,
                left: bounds.start,
                width: pillWidth,
                pointerEvents: "none",
              }}
            />
          ) : null}

          <div role="tablist" className="relative z-10 flex w-full items-center">
            {items.map((item, idx) => {
              const selected = item.id === selectedId;
              const isPressed = pressedIndex === idx;
              const showText =
                effectiveMode === "IconAndText" ||
                (effectiveMode === "IconWithSelectedLabel" && selected);
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={item.label}
                  onClick={() => {
                    if (!dragRef.current?.moved) {
                      onSelect(item.id);
                    }
                  }}
                  style={{
                    color: selected ? resolvedSelectedColor : unselectedColor,
                    opacity: isPressed ? GlassNavigationBarDefaults.PressedAlpha : 1,
                    transition: `color ${GlassMotion.navContentMs}ms ${GlassMotion.navContentEasing}, opacity 150ms ease`,
                  }}
                  className="flex min-h-[54px] flex-1 cursor-pointer flex-col items-center justify-center px-[5px] py-[6px] focus:outline-none"
                >
                  <BadgedBox badge={item.badge}>
                    <span className="flex h-[25px] w-[25px] items-center justify-center">
                      {item.icon}
                    </span>
                  </BadgedBox>
                  {showText ? (
                    <span className="line-clamp-2 max-w-full text-center text-[11px] leading-[1.2] font-normal">
                      {item.label}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      </GlassNavigationBarLayout>
    </nav>
  );
}
