import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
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

  return (
    <div
      role="tablist"
      style={{
        height,
        backgroundColor: colors.backgroundColor,
        borderRadius: outerRadius,
        padding: contourPadding || undefined,
        ...style,
      }}
      className={cn("relative w-full select-none", className)}
    >
      <div ref={viewportRef} className="relative h-full w-full overflow-hidden">
        {tabs.length > 0 ? (
          <div
            aria-hidden="true"
            style={{
              width: tabWidth,
              borderRadius: cornerRadius,
              backgroundColor: colors.selectedBackgroundColor,
              transform: `translate3d(${indicatorLeft}px, 0, 0)`,
              transition: animateIndicator ? "transform 200ms linear" : undefined,
            }}
            className="pointer-events-none absolute inset-y-0 left-0"
          />
        ) : null}

        <div
          onScroll={(e) => setScrollLeft(e.currentTarget.scrollLeft)}
          style={{ gap: itemSpacing }}
          className="relative flex h-full w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {tabs.map((tab, index) => {
            const selected = index === selectedTabIndex;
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
                    contourPadding === 0 && !selected
                      ? "1px solid var(--miuix-outline)"
                      : undefined,
                }}
                className={cn(
                  "flex h-full shrink-0 cursor-pointer items-center px-3 text-[14px] whitespace-nowrap transition-colors",
                  selected ? "font-semibold" : "font-normal",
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
