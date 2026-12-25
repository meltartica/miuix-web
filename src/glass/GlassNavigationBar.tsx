import React, { useLayoutEffect, useRef, useState } from "react";
import { MiuixSpringPresets, useFolmeSpring } from "../anim/folmeSpring";
import { BadgedBox } from "../basic/Badge";
import type { NavigationBarDisplayMode, NavigationItem } from "../basic/NavigationBar";
import { useMiuixTheme } from "../theme/MiuixTheme";
import { cn } from "../utils/cn";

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
  BottomPadding: 14,
} as const;

export interface GlassNavigationBarProps {
  items: NavigationItem[];
  selectedId: string;
  onSelect: (id: string) => void;
  mode?: NavigationBarDisplayMode;
  showLabel?: boolean;
  className?: string;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function GlassNavigationIndicator({
  targetLeft,
  targetRight,
  minLeft,
  maxRight,
  isDragging,
  chipPressed,
}: {
  targetLeft: number;
  targetRight: number;
  minLeft: number;
  maxRight: number;
  isDragging: boolean;
  chipPressed: boolean;
}) {
  const prevTargetLeftRef = useRef(targetLeft);
  const movingLeft = targetLeft <= prevTargetLeftRef.current;
  prevTargetLeftRef.current = targetLeft;

  const leftSpring = isDragging
    ? MiuixSpringPresets.NavDragFollow
    : movingLeft
      ? MiuixSpringPresets.NavIndicator
      : MiuixSpringPresets.NavIndicatorTrail;
  const rightSpring = isDragging
    ? MiuixSpringPresets.NavDragFollow
    : movingLeft
      ? MiuixSpringPresets.NavIndicatorTrail
      : MiuixSpringPresets.NavIndicator;

  const animatedLeft = useFolmeSpring(targetLeft, leftSpring);
  const animatedRight = useFolmeSpring(targetRight, rightSpring);
  const pressScale = useFolmeSpring(
    chipPressed ? 0.94 : 1,
    chipPressed ? MiuixSpringPresets.PressDown : MiuixSpringPresets.PressUp,
  );

  const { resolvedDark, isDynamicColor } = useMiuixTheme();
  const clampedLeft = clamp(animatedLeft, minLeft, maxRight);
  const clampedRight = clamp(animatedRight, clampedLeft, maxRight);
  const width = Math.max(0, clampedRight - clampedLeft);

  const indicatorBg = isDynamicColor
    ? `color-mix(in srgb, var(--miuix-primary) ${chipPressed ? "26%" : "12%"}, transparent)`
    : resolvedDark
      ? chipPressed
        ? "rgba(255, 255, 255, 0.26)"
        : "rgba(255, 255, 255, 0.12)"
      : chipPressed
        ? "rgba(0, 0, 0, 0.16)"
        : "rgba(0, 0, 0, 0.06)";

  return (
    <div
      aria-hidden="true"
      style={{
        left: clampedLeft,
        width,
        transform: `scale(${pressScale})`,
        backgroundColor: indicatorBg,
      }}
      className="pointer-events-none absolute top-[3px] bottom-[3px] rounded-full transition-colors duration-150"
    />
  );
}

export function GlassNavigationBar({
  items,
  selectedId,
  onSelect,
  mode = "IconAndText",
  showLabel = true,
  className,
}: GlassNavigationBarProps) {
  const effectiveMode: NavigationBarDisplayMode = !showLabel ? "IconOnly" : mode;
  const barRef = useRef<HTMLDivElement>(null);
  const [barWidth, setBarWidth] = useState(0);
  const [pressedIndex, setPressedIndex] = useState(-1);
  const [dragCenterX, setDragCenterX] = useState<number | null>(null);
  const draggingRef = useRef(false);
  const pointerDownXRef = useRef(0);
  const pointerIdRef = useRef<number | null>(null);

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
  const indicatorWidth = slotWidth > 0 ? slotWidth + overhang * 2 : 0;

  let targetLeft = 0;
  let targetRight = 0;
  if (slotWidth > 0) {
    if (dragCenterX !== null) {
      const minCenter = contentInset + slotWidth / 2;
      const maxCenter = barWidth - contentInset - slotWidth / 2;
      const clampedCenter = clamp(dragCenterX, minCenter, Math.max(minCenter, maxCenter));
      targetLeft = clampedCenter - indicatorWidth / 2;
      targetRight = clampedCenter + indicatorWidth / 2;
    } else {
      targetLeft = contentInset - overhang + selectedIndex * slotWidth;
      targetRight = contentInset + overhang + (selectedIndex + 1) * slotWidth;
    }
  }

  const minIndicatorLeft = contentInset - overhang;
  const maxIndicatorRight = Math.max(minIndicatorLeft, barWidth - contentInset + overhang);

  const indexFromClientX = (clientX: number): number => {
    const el = barRef.current;
    if (!el || slotWidth <= 0) return selectedIndex;
    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    return clamp(Math.floor((x - contentInset) / slotWidth), 0, items.length - 1);
  };

  const localXFromClientX = (clientX: number): number => {
    const el = barRef.current;
    if (!el) return 0;
    return clientX - el.getBoundingClientRect().left;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    pointerIdRef.current = e.pointerId;
    pointerDownXRef.current = e.clientX;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    draggingRef.current = false;
    setPressedIndex(indexFromClientX(e.clientX));
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== e.pointerId) return;
    if (!draggingRef.current && Math.abs(e.clientX - pointerDownXRef.current) < 6) {
      return;
    }
    draggingRef.current = true;
    setPressedIndex(indexFromClientX(e.clientX));
    setDragCenterX(localXFromClientX(e.clientX));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== e.pointerId) return;
    pointerIdRef.current = null;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    const idx = indexFromClientX(e.clientX);
    setPressedIndex(-1);
    setDragCenterX(null);
    const item = items[idx];
    if (item && item.id !== selectedId) {
      onSelect(item.id);
    }
  };

  const handlePointerCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== e.pointerId) return;
    pointerIdRef.current = null;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    setPressedIndex(-1);
    setDragCenterX(null);
  };

  return (
    <nav
      aria-label="Glass navigation"
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-[14px] z-30 flex justify-center px-6",
        className,
      )}
    >
      <div
        ref={barRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        style={{
          backgroundColor: "var(--miuix-glass-thin-bg)",
          backdropFilter: "blur(10px) saturate(160%)",
          WebkitBackdropFilter: "blur(10px) saturate(160%)",
        }}
        className="pointer-events-auto miuix-glass relative flex min-h-[54px] w-full touch-none items-center rounded-full px-2 select-none"
      >
        {slotWidth > 0 ? (
          <GlassNavigationIndicator
            targetLeft={targetLeft}
            targetRight={targetRight}
            minLeft={minIndicatorLeft}
            maxRight={maxIndicatorRight}
            isDragging={dragCenterX !== null}
            chipPressed={pressedIndex >= 0}
          />
        ) : null}

        <div className="relative z-10 flex w-full items-center">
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
                onClick={() => {
                  if (!draggingRef.current && item.id !== selectedId) {
                    onSelect(item.id);
                  }
                }}
                className="flex min-h-[54px] flex-1 cursor-pointer flex-col items-center justify-center px-[5px] py-[6px] text-[var(--miuix-on-background)] focus:outline-none"
              >
                <BadgedBox badge={item.badge}>
                  <span
                    style={{
                      opacity: isPressed ? GlassNavigationBarDefaults.PressedAlpha : 1,
                    }}
                    className="flex h-[25px] w-[25px] items-center justify-center transition-opacity duration-150"
                  >
                    {item.icon}
                  </span>
                </BadgedBox>
                {showText ? (
                  <span
                    style={{
                      opacity: isPressed ? GlassNavigationBarDefaults.PressedAlpha : 1,
                    }}
                    className="max-w-full truncate text-center text-[11px] leading-[1.2] font-normal transition-opacity duration-150"
                  >
                    {item.label}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
