import React, { type CSSProperties } from "react";
import { cn } from "../utils/cn";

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
  MinTabWidth: 64,
  primaryColors: (overrides?: Partial<GlassTabColors>): GlassTabColors => ({
    selectedContainerColor: overrides?.selectedContainerColor ?? "var(--miuix-primary)",
    selectedContentColor: overrides?.selectedContentColor ?? "var(--miuix-on-primary)",
    restingContainerColor: overrides?.restingContainerColor ?? "transparent",
    containerColor: overrides?.containerColor ?? "transparent",
    contentColor: overrides?.contentColor ?? "var(--miuix-on-surface-variant-summary)",
    pressedOverlayColor: overrides?.pressedOverlayColor ?? "rgba(0, 0, 0, 0.08)",
    restingStrokeAlpha: overrides?.restingStrokeAlpha ?? 1,
  }),
  neutralColors: (overrides?: Partial<GlassTabColors>): GlassTabColors => ({
    selectedContainerColor: overrides?.selectedContainerColor ?? "#383838",
    selectedContentColor: overrides?.selectedContentColor ?? "#FFFFFF",
    restingContainerColor: overrides?.restingContainerColor ?? "transparent",
    containerColor: overrides?.containerColor ?? "transparent",
    contentColor: overrides?.contentColor ?? "var(--miuix-on-surface-variant-summary)",
    pressedOverlayColor: overrides?.pressedOverlayColor ?? "rgba(0, 0, 0, 0.08)",
    restingStrokeAlpha: overrides?.restingStrokeAlpha ?? 1,
  }),
};

export const GlassSegmentedTabRowDefaults = {
  Height: 40,
  TrackPadding: 3,
  TabGap: 8,
  TabPaddingHorizontal: 16,
  restingTrackColor: () => "rgba(255, 255, 255, 0.14)",
  indicatorColor: () => "rgba(0, 0, 0, 0.06)",
  indicatorPressedColor: () => "rgba(0, 0, 0, 0.14)",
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
  colors?: GlassTabColors;
  className?: string;
  style?: CSSProperties;
}

export function GlassTabRow({
  tabs,
  selectedTabIndex,
  selectedIndex,
  onTabSelected,
  onSelect,
  height = GlassTabRowDefaults.Height,
  colors,
  className,
  style,
}: GlassTabRowProps) {
  const activeIndex = selectedIndex ?? selectedTabIndex ?? 0;
  const handleSelect = onSelect ?? onTabSelected;
  const resolvedColors = colors ?? GlassTabRowDefaults.primaryColors();

  return (
    <div
      role="tablist"
      style={{ minHeight: height, ...style }}
      className={cn("miuix-glass inline-flex items-center gap-1 rounded-full p-1", className)}
    >
      {tabs.map((tab, index) => {
        const selected = index === activeIndex;
        return (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => handleSelect?.(index)}
            style={
              selected
                ? {
                    backgroundColor: resolvedColors.selectedContainerColor,
                    color: resolvedColors.selectedContentColor,
                  }
                : { color: resolvedColors.contentColor }
            }
            className={cn(
              "miuix-sink rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-colors cursor-pointer whitespace-nowrap",
              !selected && "hover:text-[var(--miuix-on-surface)]",
            )}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}

export function GlassScrollableTabRow({
  className,
  ...props
}: GlassTabRowProps & { minTabWidth?: number; contentPadding?: string }) {
  return (
    <div className="overflow-x-auto">
      <GlassTabRow className={cn("w-max", className)} {...props} />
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
  indicatorColor = GlassSegmentedTabRowDefaults.indicatorColor(),
  selectedContentColor = "var(--miuix-on-surface)",
  contentColor = "var(--miuix-on-surface)",
  className,
  style,
}: GlassTabRowProps & {
  indicatorColor?: string;
  selectedContentColor?: string;
  contentColor?: string;
}) {
  const activeIndex = selectedIndex ?? selectedTabIndex ?? 0;
  const handleSelect = onSelect ?? onTabSelected;

  return (
    <div
      role="tablist"
      style={{
        minHeight: height,
        padding: GlassSegmentedTabRowDefaults.TrackPadding,
        gap: GlassSegmentedTabRowDefaults.TabGap,
        ...style,
      }}
      className={cn("miuix-glass inline-flex items-center rounded-full", className)}
    >
      {tabs.map((tab, index) => {
        const selected = index === activeIndex;
        return (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => handleSelect?.(index)}
            style={{
              backgroundColor: selected ? indicatorColor : "transparent",
              color: selected ? selectedContentColor : contentColor,
              paddingLeft: GlassSegmentedTabRowDefaults.TabPaddingHorizontal,
              paddingRight: GlassSegmentedTabRowDefaults.TabPaddingHorizontal,
            }}
            className="miuix-sink flex-1 rounded-full py-1.5 text-[13.5px] font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}
