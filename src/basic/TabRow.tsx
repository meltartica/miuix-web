import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useSquircleClip } from "../squircle/useSquircle";
import { cn } from "../utils/cn";

export interface TabRowColors {
  backgroundColor: string;
  contentColor: string;
  selectedBackgroundColor: string;
  selectedContentColor: string;
}

export const TabRowDefaults = {
  TabRowHeight: 42,
  TabRowWithContourHeight: 45,
  TabRowCornerRadius: 12,
  TabRowWithContourCornerRadius: 8,
  TabRowMinWidth: 76,
  TabRowWithContourMinWidth: 62,
  TabRowMaxWidth: 98,
  TabRowWithContourMaxWidth: 84,
  tabRowColors: (options?: Partial<TabRowColors>): TabRowColors => ({
    backgroundColor: options?.backgroundColor ?? "var(--miuix-surface)",
    contentColor: options?.contentColor ?? "var(--miuix-on-surface-variant-summary)",
    selectedBackgroundColor:
      options?.selectedBackgroundColor ?? "var(--miuix-surface-container)",
    selectedContentColor: options?.selectedContentColor ?? "var(--miuix-on-background)",
  }),
} as const;

export interface TabRowProps {
  tabs: string[];
  selectedTabIndex: number;
  onTabSelected: (index: number) => void;
  colors?: TabRowColors;
  minWidth?: number;
  maxWidth?: number;
  height?: number;
  cornerRadius?: number;
  itemSpacing?: number;
  contentAlignment?: "start" | "center" | "end";
  className?: string;
  style?: React.CSSProperties;
}

function calculateTabWidth(
  tabCount: number,
  minWidth: number,
  maxWidth: number,
  spacing: number,
  availableWidth: number,
): number {
  if (tabCount === 0) return minWidth;
  const totalSpacing = tabCount > 1 ? (tabCount - 1) * spacing : 0;
  const contentWidth = availableWidth - totalSpacing;
  if (contentWidth <= 0) return minWidth;
  const idealWidth = contentWidth / tabCount;
  if (idealWidth < minWidth) return minWidth;
  if (idealWidth > maxWidth) {
    const totalMaxWidth = maxWidth * tabCount + totalSpacing;
    return totalMaxWidth < availableWidth ? idealWidth : maxWidth;
  }
  return idealWidth;
}

const ALIGN_CLASS: Record<"start" | "center" | "end", string> = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
};

function TabRowImpl({
  tabs,
  selectedTabIndex,
  onTabSelected,
  colors = TabRowDefaults.tabRowColors(),
  minWidth,
  maxWidth,
  height,
  cornerRadius,
  itemSpacing,
  contentAlignment = "center",
  contourPadding = 0,
  animateIndicator = false,
  className,
  style,
}: TabRowProps & {
  minWidth: number;
  maxWidth: number;
  height: number;
  cornerRadius: number;
  itemSpacing: number;
  contourPadding?: number;
  animateIndicator?: boolean;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [availableWidth, setAvailableWidth] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const drag = useRef<{ id: number; x: number; left: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const bounce = useRef<HTMLDivElement>(null);
  const stretch = (extra: number, range: number) => {
    if (!bounce.current || range <= 0) return;
    const offset = Math.sign(extra) * range / 3 * (1 - (1 - Math.min(1, Math.abs(extra) / range)) ** 3);
    bounce.current.style.transition = "none";
    bounce.current.style.transform = `translateX(${offset}px)`;
  };
  const release = () => {
    drag.current = null;
    if (!bounce.current) return;
    bounce.current.style.transition = "transform 400ms cubic-bezier(.16,1,.3,1)";
    bounce.current.style.transform = "";
  };

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    let extra = 0;
    let timer: number | undefined;
    const wheel = (event: WheelEvent) => {
      if (event.ctrlKey || drag.current) return;
      const dx = event.shiftKey && !event.deltaX ? event.deltaY : event.deltaX;
      if (!dx || (!event.shiftKey && Math.abs(dx) < Math.abs(event.deltaY))) return;
      event.preventDefault();
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? el.clientWidth : 1;
      const target = el.scrollLeft + dx * unit - extra;
      el.scrollLeft = target;
      extra = el.scrollLeft - target;
      stretch(extra, el.clientWidth);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        extra = 0;
        if (!drag.current) release();
      }, 90);
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => {
      window.clearTimeout(timer);
      el.removeEventListener("wheel", wheel);
    };
  }, []);

  useLayoutEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const measure = () => setAvailableWidth(el.clientWidth);
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const tabWidth = calculateTabWidth(
    tabs.length,
    minWidth,
    maxWidth,
    itemSpacing,
    availableWidth,
  );

  useEffect(() => {
    const el = viewportRef.current;
    if (!el || availableWidth <= 0 || tabs.length === 0) return;
    const targetLeft =
      selectedTabIndex * (tabWidth + itemSpacing) - (availableWidth - tabWidth) / 2;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const clamped = Math.max(0, Math.min(maxScroll, targetLeft));
    el.scrollTo({ left: clamped, behavior: "smooth" });
  }, [selectedTabIndex, tabWidth, itemSpacing, availableWidth, tabs.length]);

  const clampedIndex = Math.max(0, Math.min(tabs.length - 1, selectedTabIndex));
  const indicatorLeft = clampedIndex * (tabWidth + itemSpacing) - scrollLeft;
  const outerRadius = contourPadding > 0 ? cornerRadius + contourPadding : undefined;
  const outerSquircle = useSquircleClip<HTMLDivElement>({
    cornerRadius: outerRadius ?? 0,
    enabled: outerRadius !== undefined && outerRadius > 0,
  });
  const indicatorSquircle = useSquircleClip<HTMLDivElement>({ cornerRadius });

  return (
    <div
      ref={outerSquircle.ref}
      role="tablist"
      style={{
        height,
        backgroundColor: colors.backgroundColor,
        ...(outerRadius !== undefined ? outerSquircle.style : {}),
        padding: contourPadding || undefined,
        ...style,
      }}
      className={cn("relative w-full select-none", className)}
    >
      <div className="relative h-full w-full overflow-hidden">
        <div ref={bounce} className="relative size-full">
        {tabs.length > 0 ? (
          <div
            ref={indicatorSquircle.ref}
            aria-hidden="true"
            style={{
              width: tabWidth,
              ...indicatorSquircle.style,
              backgroundColor: colors.selectedBackgroundColor,
              transform: `translate3d(${indicatorLeft}px, 0, 0)`,
            }}
            className="pointer-events-none absolute inset-y-0 left-0"
          />
        ) : null}

        <div
          ref={viewportRef}
          data-miuix-tab-scroll=""
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return;
            suppressClick.current = false;
            drag.current = { id: e.pointerId, x: e.clientX, left: e.currentTarget.scrollLeft, moved: false };
          }}
          onPointerMove={(e) => {
            const state = drag.current;
            if (!state || state.id !== e.pointerId || !bounce.current) return;
            const dx = e.clientX - state.x;
            if (!state.moved && Math.abs(dx) < 6) return;
            state.moved = suppressClick.current = true;
            const el = e.currentTarget;
            el.setPointerCapture(e.pointerId);
            const target = state.left - dx;
            el.scrollLeft = target;
            stretch(el.scrollLeft - target, el.clientWidth);
          }}
          onPointerUp={release}
          onPointerCancel={release}
          onPointerLeave={() => { if (!drag.current?.moved) release(); }}
          onClickCapture={e => { if (suppressClick.current && e.detail) e.stopPropagation(); }}
          onScroll={(e) => setScrollLeft(e.currentTarget.scrollLeft)}
          style={{ gap: itemSpacing, touchAction: "pan-y", overscrollBehaviorX: "contain" }}
          className="relative flex h-full w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {tabs.map((tab, index) => {
            const selected = index === selectedTabIndex;
            const isContour = contourPadding > 0;
            return (
              <button
                key={`${tab}-${index}`}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onTabSelected(index)}
                style={{
                  width: tabWidth,
                  minWidth: tabWidth,
                  borderRadius: cornerRadius,
                  color: selected ? colors.selectedContentColor : colors.contentColor,
                  border:
                    !isContour && !selected
                      ? "1px solid var(--miuix-outline)"
                      : undefined,
                }}
                className={cn(
                  "flex h-full shrink-0 cursor-pointer items-center whitespace-nowrap transition-colors",
                  isContour ? "text-[14px]" : "px-3 text-[16px]",
                  selected ? "font-bold" : "font-normal",
                  ALIGN_CLASS[contentAlignment],
                )}
              >
                <span className="truncate">{tab}</span>
              </button>
            );
          })}
        </div>
        </div>
      </div>
    </div>
  );
}

export function TabRow({
  minWidth = TabRowDefaults.TabRowMinWidth,
  maxWidth = TabRowDefaults.TabRowMaxWidth,
  height = TabRowDefaults.TabRowHeight,
  cornerRadius = TabRowDefaults.TabRowCornerRadius,
  itemSpacing = 9,
  ...rest
}: TabRowProps) {
  return (
    <TabRowImpl
      {...rest}
      minWidth={minWidth}
      maxWidth={maxWidth}
      height={height}
      cornerRadius={cornerRadius}
      itemSpacing={itemSpacing}
    />
  );
}

export function TabRowWithContour({
  minWidth = TabRowDefaults.TabRowWithContourMinWidth,
  maxWidth = TabRowDefaults.TabRowWithContourMaxWidth,
  height = TabRowDefaults.TabRowWithContourHeight,
  cornerRadius = TabRowDefaults.TabRowWithContourCornerRadius,
  itemSpacing = 5,
  ...rest
}: TabRowProps) {
  return (
    <TabRowImpl
      {...rest}
      minWidth={minWidth}
      maxWidth={maxWidth}
      height={height}
      cornerRadius={cornerRadius}
      itemSpacing={itemSpacing}
      contourPadding={5}
      animateIndicator
    />
  );
}
